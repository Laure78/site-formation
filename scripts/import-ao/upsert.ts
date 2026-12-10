/**
 * Upsert vers veille_ao.avis (schéma dédié) via service role.
 */
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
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
      maj_le: now,
    }));
    const { error, count } = await client.from('avis').upsert(batch, {
      onConflict: 'source,id_source',
      count: 'exact',
    });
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
    // RPC peut être dans le schéma veille_ao — tentative SQL via rest non dispo
    console.warn('recalculer_statuts:', error.message);
    return null;
  }
  return typeof data === 'number' ? data : null;
}
