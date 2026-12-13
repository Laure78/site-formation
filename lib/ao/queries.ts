import { createClient } from '@supabase/supabase-js';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import type { AoFamille, AoSource, AoStatut } from '@/lib/ao/constants';
import { AO_IDF_DEPARTEMENTS } from '@/lib/ao/constants';
import { displayAvisTitre } from '@/lib/ao/localized';
import type { AoAvisNormalized } from '@/lib/ao/types';
import { avisPublicId } from '@/lib/ao/routes';

export type AoAvisRow = AoAvisNormalized & {
  id?: string;
  maj_le?: string | null;
};

export type AoListFilters = {
  q?: string;
  famille?: AoFamille | null;
  departement?: string | null;
  statut?: AoStatut | null;
  indexableOnly?: boolean;
  limit?: number;
  orderByLimite?: boolean;
};

type VeilleClient = ReturnType<typeof createClient>;

let memoryCache: { loadedAt: number; rows: AoAvisRow[] } | null = null;
const MEMORY_TTL_MS = 5 * 60 * 1000;

function createVeilleClient(): VeilleClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  // Schéma custom veille_ao — cast nécessaire (types générés = public uniquement)
  return createClient(
    url,
    key,
    {
      auth: { autoRefreshToken: false, persistSession: false },
      db: { schema: 'veille_ao' },
    } as unknown as Parameters<typeof createClient>[2]
  );
}

async function loadFallbackJson(): Promise<AoAvisRow[]> {
  try {
    const dir = path.resolve(process.cwd(), 'tmp/veille-ao');
    const files = (await readdir(dir))
      .filter((f) => f.startsWith('import-7j-') && f.endsWith('.json'))
      .sort()
      .reverse();
    if (!files[0]) return [];
    const raw = JSON.parse(await readFile(path.join(dir, files[0]), 'utf8')) as {
      avis?: AoAvisRow[];
    };
    return raw.avis ?? [];
  } catch {
    return [];
  }
}

function sanitizeRow(row: AoAvisRow): AoAvisRow {
  const titre = displayAvisTitre(row);
  if (titre === row.titre) return row;
  return { ...row, titre };
}

async function loadAllRows(): Promise<AoAvisRow[]> {
  if (memoryCache && Date.now() - memoryCache.loadedAt < MEMORY_TTL_MS) {
    return memoryCache.rows;
  }

  const client = createVeilleClient();
  if (client) {
    try {
      const { data, error } = await client
        .from('avis')
        .select('*')
        .order('date_limite', { ascending: true, nullsFirst: false })
        .limit(5000);
      if (!error && data) {
        const rows = (data as AoAvisRow[]).map(sanitizeRow);
        memoryCache = { loadedAt: Date.now(), rows };
        return rows;
      }
    } catch {
      // fallback JSON
    }
  }

  const rows = (await loadFallbackJson()).map(sanitizeRow);
  memoryCache = { loadedAt: Date.now(), rows };
  return rows;
}

function matchesFilters(row: AoAvisRow, filters: AoListFilters): boolean {
  if (filters.famille && row.famille !== filters.famille) return false;
  if (filters.departement && row.departement !== filters.departement) return false;
  if (filters.statut && row.statut !== filters.statut) return false;
  if (filters.indexableOnly && !row.indexable) return false;
  if (filters.q) {
    const q = filters.q.toLowerCase().trim();
    const blob = `${row.titre} ${row.acheteur ?? ''} ${row.resume ?? ''}`.toLowerCase();
    if (!blob.includes(q)) return false;
  }
  return true;
}

export async function listAvis(filters: AoListFilters = {}): Promise<AoAvisRow[]> {
  const rows = await loadAllRows();
  let out = rows.filter((r) => matchesFilters(r, filters));
  if (filters.orderByLimite) {
    out = [...out].sort((a, b) => {
      const ta = a.date_limite ? Date.parse(a.date_limite) : Number.POSITIVE_INFINITY;
      const tb = b.date_limite ? Date.parse(b.date_limite) : Number.POSITIVE_INFINITY;
      return ta - tb;
    });
  }
  if (filters.limit != null) out = out.slice(0, filters.limit);
  return out;
}

export async function getAvisByPublicId(id: string): Promise<AoAvisRow | null> {
  const rows = await loadAllRows();
  const decoded = decodeURIComponent(id);
  const byUuid = rows.find((r) => r.id === decoded);
  if (byUuid) return byUuid;
  const found = rows.find((r) => avisPublicId(r) === id || avisPublicId(r) === decoded);
  if (found) return found;
  const sep = decoded.indexOf('--');
  if (sep > 0) {
    const source = decoded.slice(0, sep) as AoSource;
    const id_source = decodeURIComponent(decoded.slice(sep + 2));
    return rows.find((r) => r.source === source && r.id_source === id_source) ?? null;
  }
  return null;
}

export async function countAvis(filters: AoListFilters = {}): Promise<number> {
  return (await listAvis({ ...filters, limit: undefined })).length;
}

export async function getLastMajLe(): Promise<string | null> {
  const rows = await loadAllRows();
  let max: string | null = null;
  for (const r of rows) {
    const m = r.maj_le || r.date_publication;
    if (m && (!max || m > max)) max = m;
  }
  return max;
}

export async function statsDepartement(departement: string): Promise<{
  enCours: number;
  attribues12m: number;
  acheteurs: { nom: string; count: number }[];
  montantTotalHt: number | null;
}> {
  const rows = await loadAllRows();
  const deptRows = rows.filter((r) => r.departement === departement);
  const enCours = deptRows.filter((r) => r.statut === 'en_cours').length;
  const since = new Date();
  since.setFullYear(since.getFullYear() - 1);
  const sinceStr = since.toISOString().slice(0, 10);
  const attribues = deptRows.filter(
    (r) =>
      r.statut === 'attribue' &&
      r.date_publication &&
      r.date_publication >= sinceStr
  );
  const acheteurMap = new Map<string, number>();
  let montant = 0;
  let hasMontant = false;
  for (const a of attribues) {
    if (a.acheteur) acheteurMap.set(a.acheteur, (acheteurMap.get(a.acheteur) ?? 0) + 1);
    if (a.montant_ht != null && Number.isFinite(a.montant_ht)) {
      montant += a.montant_ht;
      hasMontant = true;
    }
  }
  const acheteurs = [...acheteurMap.entries()]
    .map(([nom, count]) => ({ nom, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);
  return {
    enCours,
    attribues12m: attribues.length,
    acheteurs,
    montantTotalHt: hasMontant ? montant : null,
  };
}

export async function hubSnapshot(): Promise<{
  enCours: number;
  travaux: number;
  archi: number;
  idfEnCours: number;
  maj: string | null;
}> {
  const rows = await loadAllRows();
  const enCours = rows.filter((r) => r.statut === 'en_cours');
  const idf = new Set(AO_IDF_DEPARTEMENTS as readonly string[]);
  return {
    enCours: enCours.length,
    travaux: enCours.filter((r) => r.famille === 'travaux').length,
    archi: enCours.filter((r) => r.famille === 'archi_inge').length,
    idfEnCours: enCours.filter((r) => r.departement && idf.has(r.departement)).length,
    maj: await getLastMajLe(),
  };
}

export function formatDateFr(iso: string | null | undefined): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso.slice(0, 10);
  return d.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
