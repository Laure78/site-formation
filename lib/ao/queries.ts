import { unstable_cache } from 'next/cache';
import { createClient } from '@supabase/supabase-js';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import type { AoFamille, AoSource, AoStatut } from '@/lib/ao/constants';
import { AO_IDF_DEPARTEMENTS } from '@/lib/ao/constants';
import {
  decodeHtmlEntities,
  decodeHtmlEntitiesOrNull,
} from '@/lib/ao/decode-html-entities';
import { displayAvisTitre } from '@/lib/ao/localized';
import { avisMatchesAnyMetier } from '@/lib/ao/metiers';
import { refreshAvisDerived } from '@/lib/ao/normalize';
import {
  aoAvisSearchBlob,
  aoSearchRelevance,
  aoTextMatches,
} from '@/lib/ao/text-search';
import type { AoAvisNormalized } from '@/lib/ao/types';
import { avisPublicId } from '@/lib/ao/routes';
import { collapseAvisForListing } from '@/lib/ao/collapse-listing';

/** Tag Next.js Data Cache — invalidé en fin d’import via revalidateTag('avis'). */
export const AO_AVIS_CACHE_TAG = 'avis';
/** TTL cache corpus / hub (1 h), aligné sur la demande perf. */
export const AO_AVIS_CACHE_REVALIDATE = 3600;

export type AoAvisRow = AoAvisNormalized & {
  id?: string;
  maj_le?: string | null;
  /** Sources fusionnées à l’affichage (ex. boamp + ted). */
  sources_liees?: string[];
};

export type AoListFilters = {
  q?: string;
  /** null = toutes les familles BTP (45 + 71). */
  famille?: AoFamille | null;
  /** Un département (compat). */
  departement?: string | null;
  /** Plusieurs départements (OU). Prioritaire sur `departement` si non vide. */
  departements?: string[] | null;
  /** Raccourci géo : idf | france. */
  zone?: 'idf' | 'france' | null;
  statut?: AoStatut | null;
  /** IDs métier (OU entre eux). */
  metiers?: string[] | null;
  acheteur?: string | null;
  source?: AoSource | null;
  indexableOnly?: boolean;
  limit?: number;
  /** Décalage pour pagination (appliqué après filtre + tri). */
  offset?: number;
  /** Tri par date limite croissante (avis en cours). Ignoré pour attributions / clôtures. */
  orderByLimite?: boolean;
  /**
   * Fusionne BOAMP/TED et republications pour l’affichage liste.
   * Ne pas activer pour le sitemap ni le baromètre (comptages sources).
   */
  collapseListingDuplicates?: boolean;
};

/** Taille de page hub /appels-offres. */
export const AO_LIST_PAGE_SIZE = 20;

export type AoListPage = {
  items: AoAvisRow[];
  total: number;
  page: number;
  pageSize: number;
  pageCount: number;
};

type VeilleClient = ReturnType<typeof createClient>;

let memoryCache: { loadedAt: number; rows: AoAvisRow[] } | null = null;
const MEMORY_TTL_MS = 5 * 60 * 1000;
/** Taille de page PostgREST / Supabase (max-rows souvent 1000). */
const SUPABASE_PAGE_SIZE = 1000;
/** Garde-fou : ne jamais charger un volume non borné. */
const CORPUS_HARD_CAP = 50_000;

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
  const refreshed = refreshAvisDerived(row);
  // Avis déjà en base : décoder à la lecture (texte React, jamais dangerouslySetInnerHTML).
  const titreDecoded = decodeHtmlEntities(refreshed.titre);
  const acheteur = decodeHtmlEntitiesOrNull(refreshed.acheteur);
  const resume = decodeHtmlEntitiesOrNull(refreshed.resume);
  const titre = displayAvisTitre({
    ...refreshed,
    titre: titreDecoded,
    acheteur,
    resume,
  });
  if (
    titre === refreshed.titre &&
    acheteur === refreshed.acheteur &&
    resume === refreshed.resume
  ) {
    return refreshed;
  }
  return { ...refreshed, titre, acheteur, resume };
}

function avisStableKey(row: AoAvisRow): string {
  return row.id || `${row.source}::${row.id_source}`;
}

function compareStable(a: AoAvisRow, b: AoAvisRow): number {
  return avisStableKey(a).localeCompare(avisStableKey(b));
}

function sortAvis(rows: AoAvisRow[], filters: AoListFilters): AoAvisRow[] {
  const q = filters.q?.trim();
  if (q) {
    return [...rows].sort((a, b) => {
      const sa = aoSearchRelevance(a, q);
      const sb = aoSearchRelevance(b, q);
      if (sb !== sa) return sb - sa;
      return compareStable(a, b);
    });
  }
  const statut = filters.statut;
  if (statut === 'attribue') {
    return [...rows].sort((a, b) => {
      const ta = a.date_publication ? Date.parse(a.date_publication) : 0;
      const tb = b.date_publication ? Date.parse(b.date_publication) : 0;
      if (tb !== ta) return tb - ta;
      return compareStable(a, b);
    });
  }
  if (statut === 'cloture') {
    return [...rows].sort((a, b) => {
      const ta = a.date_limite
        ? Date.parse(a.date_limite)
        : a.date_publication
          ? Date.parse(a.date_publication)
          : 0;
      const tb = b.date_limite
        ? Date.parse(b.date_limite)
        : b.date_publication
          ? Date.parse(b.date_publication)
          : 0;
      if (tb !== ta) return tb - ta;
      return compareStable(a, b);
    });
  }
  if (filters.orderByLimite || statut === 'en_cours' || !statut) {
    return [...rows].sort((a, b) => {
      const ta = a.date_limite ? Date.parse(a.date_limite) : Number.POSITIVE_INFINITY;
      const tb = b.date_limite ? Date.parse(b.date_limite) : Number.POSITIVE_INFINITY;
      if (ta !== tb) return ta - tb;
      return compareStable(a, b);
    });
  }
  return [...rows].sort(compareStable);
}

function resolveDepartementFilter(filters: AoListFilters): string[] | null {
  if (filters.zone === 'france') return null;
  if (filters.departements && filters.departements.length > 0) {
    return filters.departements.filter(Boolean);
  }
  if (filters.departement) return [filters.departement];
  if (filters.zone === 'idf') return [...AO_IDF_DEPARTEMENTS];
  return null;
}

function matchesFilters(row: AoAvisRow, filters: AoListFilters): boolean {
  if (filters.famille && row.famille !== filters.famille) return false;
  const depts = resolveDepartementFilter(filters);
  if (depts && depts.length > 0) {
    // Lieu d'exécution uniquement — pas le siège acheteur.
    if (!row.departement || !depts.includes(row.departement)) return false;
  }
  if (filters.statut && row.statut !== filters.statut) return false;
  if (filters.indexableOnly && !row.indexable) return false;
  if (filters.source && row.source !== filters.source) return false;
  if (filters.metiers && filters.metiers.length > 0) {
    if (!avisMatchesAnyMetier(row, filters.metiers)) return false;
  }
  if (filters.acheteur?.trim()) {
    if (!aoTextMatches(row.acheteur || '', filters.acheteur)) return false;
  }
  if (filters.q?.trim()) {
    if (!aoTextMatches(aoAvisSearchBlob(row), filters.q)) return false;
  }
  return true;
}

/** Charge le corpus sans cache Next (Supabase / JSON fallback). */
async function loadAvisCorpusUncached(): Promise<AoAvisRow[]> {
  const client = createVeilleClient();
  if (client) {
    try {
      // PostgREST plafonne souvent à 1000 lignes même si limit > 1000.
      // Pagination obligatoire pour ne pas tronquer compteurs et listes.
      const collected: AoAvisRow[] = [];
      for (let from = 0; from < CORPUS_HARD_CAP; from += SUPABASE_PAGE_SIZE) {
        const { data, error } = await client
          .from('avis')
          .select('*')
          .order('id', { ascending: true })
          .range(from, from + SUPABASE_PAGE_SIZE - 1);
        if (error) {
          collected.length = 0;
          break;
        }
        if (!data?.length) break;
        collected.push(...(data as AoAvisRow[]));
        if (data.length < SUPABASE_PAGE_SIZE) break;
      }
      if (collected.length > 0) {
        return collected.map(sanitizeRow);
      }
    } catch {
      // fallback JSON
    }
  }
  return (await loadFallbackJson()).map(sanitizeRow);
}

/** Corpus avis — Data Cache Next (tag `avis`, 1 h). */
export const getCachedAvisCorpus = unstable_cache(
  async (): Promise<AoAvisRow[]> => loadAvisCorpusUncached(),
  ['ao-avis-corpus-v3-paginated'],
  { revalidate: AO_AVIS_CACHE_REVALIDATE, tags: [AO_AVIS_CACHE_TAG] }
);

async function loadAllRows(): Promise<AoAvisRow[]> {
  const now = new Date();
  if (memoryCache && Date.now() - memoryCache.loadedAt < MEMORY_TTL_MS) {
    // Recalculer le statut à chaque lecture : le cache ne fige pas une échéance.
    return memoryCache.rows.map((r) => refreshAvisDerived(r, now));
  }
  // Préférer le Data Cache Next ; repli mémoire pour la durée de la requête.
  try {
    const rows = await getCachedAvisCorpus();
    memoryCache = { loadedAt: Date.now(), rows };
    return rows.map((r) => refreshAvisDerived(r, now));
  } catch {
    const rows = await loadAvisCorpusUncached();
    memoryCache = { loadedAt: Date.now(), rows };
    return rows.map((r) => refreshAvisDerived(r, now));
  }
}

export async function listAvis(filters: AoListFilters = {}): Promise<AoAvisRow[]> {
  const limit = filters.limit;
  const offset = Math.max(0, filters.offset ?? 0);

  // Toujours partir du corpus paginé : le raccourci Supabase tronquait et
  // mélangeait statut stocké / échéance réelle.
  let out = await loadAllRows();
  out = out.filter((r) => matchesFilters(r, filters));
  out = sortAvis(out, filters);
  if (filters.collapseListingDuplicates) {
    out = collapseAvisForListing(out, {
      keepSourcesSplit: Boolean(filters.source),
    });
    // Le vainqueur peut avoir une échéance plus récente (rectificatif).
    out = sortAvis(out, filters);
  }
  if (limit != null) out = out.slice(offset, offset + limit);
  return out;
}

/**
 * Liste paginée (date limite croissante si `orderByLimite` / statut en_cours).
 * Une seule passe sur le corpus filtré pour total + tranche.
 */
export async function listAvisPaginated(
  filters: Omit<AoListFilters, 'limit' | 'offset'> & {
    page?: number;
    pageSize?: number;
  } = {}
): Promise<AoListPage> {
  const pageSize = Math.max(1, filters.pageSize ?? AO_LIST_PAGE_SIZE);
  const all = await listAvis({
    ...filters,
    collapseListingDuplicates: filters.collapseListingDuplicates ?? true,
    limit: undefined,
    offset: undefined,
  });
  const total = all.length;
  const pageCount = Math.max(1, Math.ceil(total / pageSize) || 1);
  const page = Math.min(Math.max(1, Math.floor(filters.page ?? 1)), pageCount);
  const start = (page - 1) * pageSize;
  return {
    items: all.slice(start, start + pageSize),
    total,
    page,
    pageSize,
    pageCount: total === 0 ? 1 : pageCount,
  };
}

export async function getAvisByPublicId(id: string): Promise<AoAvisRow | null> {
  const decoded = decodeURIComponent(id);
  const client = createVeilleClient();

  if (client) {
    try {
      const byUuid = await client.from('avis').select('*').eq('id', decoded).maybeSingle();
      if (!byUuid.error && byUuid.data) {
        return sanitizeRow(byUuid.data as AoAvisRow);
      }

      const sep = decoded.indexOf('--');
      if (sep > 0) {
        const source = decoded.slice(0, sep) as AoSource;
        const id_source = decodeURIComponent(decoded.slice(sep + 2));
        const bySource = await client
          .from('avis')
          .select('*')
          .eq('source', source)
          .eq('id_source', id_source)
          .maybeSingle();
        if (!bySource.error && bySource.data) {
          return sanitizeRow(bySource.data as AoAvisRow);
        }
      }
    } catch {
      // fallback mémoire
    }
  }

  const rows = await loadAllRows();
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
  const client = createVeilleClient();
  if (client) {
    try {
      const { data, error } = await client
        .from('avis')
        .select('maj_le,date_publication')
        .order('maj_le', { ascending: false, nullsFirst: false })
        .limit(1);
      if (!error && data?.[0]) {
        const row = data[0] as { maj_le?: string | null; date_publication?: string | null };
        return row.maj_le || row.date_publication || null;
      }
    } catch {
      // fallback
    }
  }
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
  const rows = (await loadAllRows()).filter((r) => r.departement === departement);
  const enCours = collapseAvisForListing(
    rows.filter((r) => r.statut === 'en_cours')
  ).length;
  const since = new Date();
  since.setFullYear(since.getFullYear() - 1);
  const sinceStr = since.toISOString().slice(0, 10);
  const attribues = rows.filter(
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

export type AoHubSnapshot = {
  enCours: number;
  travaux: number;
  archi: number;
  idfEnCours: number;
  maj: string | null;
};

function computeHubSnapshotFromRows(rows: AoAvisRow[]): AoHubSnapshot {
  const enCours = collapseAvisForListing(rows.filter((r) => r.statut === 'en_cours'));
  const idf = new Set(AO_IDF_DEPARTEMENTS as readonly string[]);
  let maj: string | null = null;
  for (const r of rows) {
    const m = r.maj_le || r.date_publication;
    if (m && (!maj || m > maj)) maj = m;
  }
  return {
    enCours: enCours.length,
    travaux: enCours.filter((r) => r.famille === 'travaux').length,
    archi: enCours.filter((r) => r.famille === 'archi_inge').length,
    idfEnCours: enCours.filter((r) => r.departement && idf.has(r.departement)).length,
    maj,
  };
}

export async function hubSnapshot(): Promise<AoHubSnapshot> {
  return computeHubSnapshotFromRows(await loadAllRows());
}

export type AoHubDefaultBundle = {
  snap: AoHubSnapshot;
  list: AoListPage;
};

/**
 * Bundle hub par défaut (compteurs + 1ʳᵉ page travaux en cours) — une seule
 * lecture corpus mise en cache (tag `avis`).
 */
/**
 * Bundle hub par défaut : consultations en cours, **zone IDF**, famille travaux.
 * Cache key bumpée (`v2`) après changement de périmètre géo.
 */
export const getCachedHubDefaultBundle = unstable_cache(
  async (): Promise<AoHubDefaultBundle> => {
    const rows = (await loadAvisCorpusUncached()).map((r) =>
      refreshAvisDerived(r)
    );
    const snap = computeHubSnapshotFromRows(rows);
    const filters: AoListFilters = {
      famille: 'travaux',
      statut: 'en_cours',
      zone: 'idf',
      orderByLimite: true,
    };
    const filtered = sortAvis(
      collapseAvisForListing(
        sortAvis(
          rows.filter((r) => matchesFilters(r, filters)),
          filters
        )
      ),
      filters
    );
    const pageSize = AO_LIST_PAGE_SIZE;
    const total = filtered.length;
    const pageCount = Math.max(1, Math.ceil(total / pageSize) || 1);
    return {
      snap,
      list: {
        items: filtered.slice(0, pageSize),
        total,
        page: 1,
        pageSize,
        pageCount: total === 0 ? 1 : pageCount,
      },
    };
  },
  ['ao-hub-default-bundle-v3-idf-collapsed'],
  { revalidate: AO_AVIS_CACHE_REVALIDATE, tags: [AO_AVIS_CACHE_TAG] }
);

export { formatDateFr } from '@/lib/ao/display';

/** Parse un statut AO depuis une query string (défaut fourni). */
export function parseAoStatut(
  raw: string | null | undefined,
  fallback: AoStatut = 'en_cours'
): AoStatut {
  if (raw === 'cloture' || raw === 'attribue' || raw === 'en_cours') return raw;
  return fallback;
}

/** Numéro de page (≥ 1) depuis `?page=`. */
export function parseAoPage(raw: string | null | undefined): number {
  const n = Number.parseInt(String(raw || ''), 10);
  if (!Number.isFinite(n) || n < 1) return 1;
  return Math.floor(n);
}

export function parseAoFamille(
  raw: string | null | undefined,
  fallback: AoFamille | null = 'travaux'
): AoFamille | null {
  if (raw === 'all' || raw === 'tous' || raw === '') return null;
  if (raw === 'travaux' || raw === 'archi_inge') return raw;
  return fallback;
}

/** Parse `departements=75,78` ou `zone=idf`. */
export function parseAoZone(
  raw: string | null | undefined
): 'idf' | 'france' | null {
  if (raw === 'idf' || raw === 'ile-de-france') return 'idf';
  if (raw === 'france' || raw === 'fr') return 'france';
  return null;
}

/** Un code département (`75`, `2A` non géré ici : chiffres 2–3). Invalide → null. */
export function parseAoDepartement(
  raw: string | null | undefined
): string | null {
  const s = String(raw || '').trim();
  return /^\d{2,3}$/.test(s) ? s : null;
}

export function parseAoDepartements(
  raw: string | null | undefined
): string[] {
  if (!raw?.trim()) return [];
  return [
    ...new Set(
      raw
        .split(',')
        .map((s) => s.trim())
        .filter((s) => /^\d{2,3}$/.test(s))
    ),
  ];
}
