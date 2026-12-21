/**
 * Upsert vers veille_ao.avis (schéma dédié) via service role.
 */
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { normalizeAoDeadlineForStorage } from '../../lib/ao/deadline';
import { refreshAvisDerived } from '../../lib/ao/normalize';
import type { AoAvisNormalized } from '../../lib/ao/types';

export function createVeilleAoClient(): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error('NEXT_PUBLIC_SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY requis');
  }
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
    db: { schema: 'veille_ao' },
  });
}

export async function upsertAvis(
  client: SupabaseClient,
  rows: AoAvisNormalized[],
  batchSize = 100
): Promise<{ upserted: number; errors: string[] }> {
  let upserted = 0;
  const errors: string[] = [];
  const now = new Date().toISOString();

  for (let i = 0; i < rows.length; i += batchSize) {
    const batch = rows.slice(i, i + batchSize).map((r) => ({
      ...r,
      date_limite: normalizeAoDeadlineForStorage(r.date_limite),
      maj_le: now,
    }));
    let { error, count } = await client.from('avis').upsert(batch, {
      onConflict: 'source,id_source',
      count: 'exact',
    });
    // Migrations 082/083 absentes : retenter sans les colonnes optionnelles.
    if (
      error &&
      /type_procedure|nombre_lots|lieu_execution/i.test(error.message)
    ) {
      const stripped = batch.map((row) => {
        const {
          type_procedure: _omitTp,
          nombre_lots: _omitNl,
          lieu_execution: _omitLe,
          ...rest
        } = row;
        void _omitTp;
        void _omitNl;
        void _omitLe;
        return rest;
      });
      ({ error, count } = await client.from('avis').upsert(stripped, {
        onConflict: 'source,id_source',
        count: 'exact',
      }));
    }
    if (error) {
      errors.push(error.message);
    } else {
      upserted += count ?? batch.length;
    }
  }
  return { upserted, errors };
}

export async function recalculerStatuts(client: SupabaseClient): Promise<number | null> {
  const { data, error } = await client.rpc('recalculer_statuts');
  if (error) {
    console.warn('recalculer_statuts:', error.message);
    return null;
  }
  const n = typeof data === 'number' ? data : Number(data);
  return Number.isFinite(n) ? n : null;
}

/**
 * Recalcule statut/indexable en JS (source de vérité alignée sur `refreshAvisDerived`).
 * À appeler après `recalculer_statuts()` tant que la migration 081 n’est pas appliquée :
 * l’ancienne fonction SQL écrase les attributions BOAMP/TED.
 */
export async function repairStatutsFromSignals(
  client: SupabaseClient,
  opts?: { limit?: number }
): Promise<{ scanned: number; updated: number; errors: string[] }> {
  const rows: Record<string, unknown>[] = [];
  const pageSize = 1000;
  const hardCap = opts?.limit ?? 50_000;
  for (let from = 0; from < hardCap; from += pageSize) {
    const { data, error } = await client
      .from('avis')
      .select('*')
      .range(from, from + pageSize - 1);
    if (error) {
      return { scanned: 0, updated: 0, errors: [error.message] };
    }
    if (!data?.length) break;
    rows.push(...(data as Record<string, unknown>[]));
    if (data.length < pageSize) break;
  }
  const errors: string[] = [];
  let updated = 0;
  const batchSize = 50;

  const pending: { id: string; statut: string; indexable: boolean }[] = [];
  for (const row of rows) {
    const id = (row as { id?: string }).id;
    if (!id) continue;
    const refreshed = refreshAvisDerived(
      row as Parameters<typeof refreshAvisDerived>[0]
    );
    if (
      refreshed.statut !== (row as { statut: string }).statut ||
      refreshed.indexable !== (row as { indexable: boolean }).indexable
    ) {
      pending.push({
        id,
        statut: refreshed.statut,
        indexable: refreshed.indexable,
      });
    }
  }

  for (let i = 0; i < pending.length; i += batchSize) {
    const batch = pending.slice(i, i + batchSize);
    await Promise.all(
      batch.map(async (u) => {
        const { error: upErr } = await client
          .from('avis')
          .update({
            statut: u.statut,
            indexable: u.indexable,
            maj_le: new Date().toISOString(),
          })
          .eq('id', u.id);
        if (upErr) errors.push(`${u.id}: ${upErr.message}`);
        else updated += 1;
      })
    );
  }

  return { scanned: rows.length, updated, errors };
}

/**
 * Filet SEO Option A : force `indexable=false` sur clôturés/attribués encore indexables.
 * Utile si la migration 084 n’est pas encore appliquée, ou après un import partiel.
 */
export async function forceIndexableFalseForClosed(
  client: SupabaseClient
): Promise<{ updated: number; error: string | null }> {
  const { data, error } = await client
    .from('avis')
    .update({ indexable: false, maj_le: new Date().toISOString() })
    .eq('indexable', true)
    .in('statut', ['cloture', 'attribue'])
    .select('id');
  if (error) return { updated: 0, error: error.message };
  return { updated: data?.length ?? 0, error: null };
}

/** SQL recalcul + filet JS (préserve attributions) + forçage indexable sur clôturés. */
export async function recalculerEtRepareStatuts(
  client: SupabaseClient
): Promise<{ sql: number | null; repaired: number; forcedClosed: number }> {
  const sql = await recalculerStatuts(client);
  const { updated, errors } = await repairStatutsFromSignals(client);
  if (errors.length) {
    console.warn('repairStatutsFromSignals:', errors.slice(0, 5).join(' · '));
  }
  const forced = await forceIndexableFalseForClosed(client);
  if (forced.error) {
    console.warn('forceIndexableFalseForClosed:', forced.error);
  }
  return { sql, repaired: updated, forcedClosed: forced.updated };
}
