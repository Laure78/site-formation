/**
 * Import BOAMP (DILA / OpenDataSoft) — CPV 45* et 71* uniquement.
 * Le CPV n'est PAS un champ de premier niveau : extraction depuis `donnees` (eForms).
 * API : Explore v2.1 — https://boamp-datadila.opendatasoft.com/api/explore/v2.1/
 */
import { AO_BOAMP_API, isCpvTravauxOrArchi } from '../../lib/ao/constants';
import { extractBoampEforms } from '../../lib/ao/boamp-eforms';
import { extractCpvFromBoampDonnees, normalizeCpvCode } from '../../lib/ao/cpv';
import { normalizeAoDeadlineForStorage } from '../../lib/ao/deadline';
import { natureFromBoampFields } from '../../lib/ao/nature-avis';
import {
  computeStatut,
  resolveDepartementsBoamp,
  withDerivedFields,
} from '../../lib/ao/normalize';
import { titulairesListeAffichable } from '../../lib/ao/privacy';
import type { AoAvisNormalized, AoImportStats } from '../../lib/ao/types';

type BoampRecord = {
  idweb?: string;
  id?: string;
  objet?: string;
  nomacheteur?: string;
  code_departement?: string[] | string | null;
  code_departement_prestation?: string[] | string | null;
  dateparution?: string | null;
  datelimitereponse?: string | null;
  nature?: unknown;
  etat?: unknown;
  type_avis?: unknown;
  type_procedure?: string | null;
  url_avis?: string | null;
  titulaire?: string[] | string | null;
  donnees?: unknown;
};

const PAGE_SIZE = 100;
const FETCH_TIMEOUT_MS = 45_000;

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

async function boampGet(url: string, retries = 5): Promise<Response> {
  let last: Response | null = null;
  for (let attempt = 0; attempt <= retries; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
    try {
      const res = await fetch(url, {
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      });
      if (res.status !== 429 && res.status < 500) return res;
      last = res;
    } catch (err) {
      if (attempt >= retries) throw err;
    } finally {
      clearTimeout(timer);
    }
    const backoff = Math.min(60_000, 1_500 * 2 ** attempt);
    await sleep(backoff);
  }
  return last!;
}

export async function fetchBoampSince(
  sinceDate: string,
  opts?: { untilDate?: string; maxPages?: number; onPage?: (n: number, total: number) => void }
): Promise<{ avis: AoAvisNormalized[]; stats: AoImportStats }> {
  const avis: AoAvisNormalized[] = [];
  const stats: AoImportStats = {
    source: 'boamp',
    fetched: 0,
    kept: 0,
    skippedNoCpv: 0,
    errors: 0,
    byFamille: {},
    byDepartement: {},
  };

  const maxPages = opts?.maxPages ?? 2500;
  const until = opts?.untilDate ?? new Date().toISOString().slice(0, 10);
  // ODS : offset+limit souvent plafonné à 10 000. Découpage par jour de parution.
  const days = enumerateDays(sinceDate, until);
  let page = 0;

  for (const day of days) {
    let offset = 0;
    let total = Infinity;
    while (offset < total && page < maxPages) {
      page += 1;
      const where = `dateparution = date'${day}'`;
      const url = new URL(AO_BOAMP_API);
      url.searchParams.set('limit', String(PAGE_SIZE));
      url.searchParams.set('offset', String(offset));
      url.searchParams.set('order_by', 'dateparution desc');
      url.searchParams.set('where', where);

      const res = await boampGet(url.toString());
      if (!res.ok) {
        stats.errors += 1;
        throw new Error(
          `BOAMP HTTP ${res.status} : ${await res.text().then((t) => t.slice(0, 200))}`
        );
      }
      const data = (await res.json()) as {
        total_count?: number;
        results?: BoampRecord[];
      };
      total = data.total_count ?? 0;
      opts?.onPage?.(page, total);

      const results = data.results ?? [];
      if (results.length === 0) break;

      ingestBoampResults(results, avis, stats);

      offset += results.length;
      if (results.length < PAGE_SIZE) break;
      // Garde-fou ODS : ne pas dépasser 10k d’offset sur une même requête.
      if (offset >= 9900) break;
    }
  }

  return { avis, stats };
}

function enumerateDays(sinceDate: string, untilDate: string): string[] {
  const out: string[] = [];
  const cur = new Date(`${sinceDate}T00:00:00Z`);
  const end = new Date(`${untilDate}T00:00:00Z`);
  if (Number.isNaN(cur.getTime()) || Number.isNaN(end.getTime())) return [sinceDate];
  while (cur.getTime() <= end.getTime()) {
    out.push(cur.toISOString().slice(0, 10));
    cur.setUTCDate(cur.getUTCDate() + 1);
  }
  return out;
}

function ingestBoampResults(
  results: BoampRecord[],
  avis: AoAvisNormalized[],
  stats: AoImportStats
) {
  for (const row of results) {
    stats.fetched += 1;
    try {
      const mapped = mapBoampRow(row);
      if (!mapped) {
        stats.skippedNoCpv += 1;
        continue;
      }
      avis.push(mapped);
      stats.kept += 1;
      const f = mapped.famille ?? 'inconnu';
      stats.byFamille[f] = (stats.byFamille[f] ?? 0) + 1;
      const d = mapped.departement ?? 'inconnu';
      stats.byDepartement[d] = (stats.byDepartement[d] ?? 0) + 1;
    } catch (err) {
      stats.errors += 1;
      if (stats.errors <= 3) {
        console.error(
          `BOAMP mapping ${row.idweb || row.id || '?'}: ${
            err instanceof Error ? err.message : String(err)
          }`
        );
      }
    }
  }
}

/** Consultations encore ouvertes selon l’échéance BOAMP (rattrapage hors fenêtre de parution). */
export async function fetchBoampOpenDeadlines(opts?: {
  lookbackDays?: number;
  maxPages?: number;
  onPage?: (n: number, total: number) => void;
}): Promise<{ avis: AoAvisNormalized[]; stats: AoImportStats }> {
  const avis: AoAvisNormalized[] = [];
  const stats: AoImportStats = {
    source: 'boamp',
    fetched: 0,
    kept: 0,
    skippedNoCpv: 0,
    errors: 0,
    byFamille: {},
    byDepartement: {},
  };
  const today = new Date().toISOString().slice(0, 10);
  const lookback = opts?.lookbackDays ?? 120;
  const since = new Date();
  since.setUTCDate(since.getUTCDate() - lookback);
  const sinceDate = since.toISOString().slice(0, 10);
  const maxPages = opts?.maxPages ?? 500;
  let page = 0;
  let offset = 0;
  let total = Infinity;

  while (offset < total && page < maxPages) {
    page += 1;
    const where = `datelimitereponse >= date'${today}' AND dateparution >= date'${sinceDate}'`;
    const url = new URL(AO_BOAMP_API);
    url.searchParams.set('limit', String(PAGE_SIZE));
    url.searchParams.set('offset', String(offset));
    url.searchParams.set('order_by', 'dateparution desc');
    url.searchParams.set('where', where);
    const res = await boampGet(url.toString());
    if (!res.ok) {
      stats.errors += 1;
      throw new Error(
        `BOAMP HTTP ${res.status} : ${await res.text().then((t) => t.slice(0, 200))}`
      );
    }
    const data = (await res.json()) as {
      total_count?: number;
      results?: BoampRecord[];
    };
    total = data.total_count ?? 0;
    opts?.onPage?.(page, total);
    const results = data.results ?? [];
    if (results.length === 0) break;
    ingestBoampResults(results, avis, stats);
    offset += results.length;
    if (results.length < PAGE_SIZE) break;
    if (offset >= 9900) break;
  }

  return { avis, stats };
}

function mapBoampRow(row: BoampRecord): AoAvisNormalized | null {
  const idSource = String(row.idweb || row.id || '').trim();
  if (!idSource) return null;

  const { principal, all } = extractCpvFromBoampDonnees(row.donnees);
  const cpvCandidates = [principal, ...all]
    .map((c) => normalizeCpvCode(c))
    .filter((c): c is string => Boolean(c));
  const cpv =
    cpvCandidates.find((c) => isCpvTravauxOrArchi(c)) ??
    normalizeCpvCode(principal);
  if (!isCpvTravauxOrArchi(cpv)) return null;

  const titre = (row.objet || '').trim() || `Avis BOAMP ${idSource}`;
  const natureAvis = natureFromBoampFields({
    nature: row.nature,
    etat: row.etat,
    typeAvis: row.type_avis,
  });
  const datePublication = row.dateparution ? row.dateparution.slice(0, 10) : null;
  const eforms = extractBoampEforms(row.donnees);
  const dateLimite = normalizeAoDeadlineForStorage(
    row.datelimitereponse || eforms.dateLimite || null
  );
  const statut = computeStatut({
    source: 'boamp',
    dateLimite,
    datePublication,
    natureAvis,
    forceAttribue: natureAvis === 'attribution',
    forceCloture: natureAvis === 'annulation' || natureAvis === 'preinformation',
  });
  const geo = resolveDepartementsBoamp({
    prestation: row.code_departement_prestation,
    acheteur: row.code_departement,
  });
  // Lieu d’exécution : eForms RealizedLocation, puis code prestation. Jamais le siège.
  const departement = eforms.departement || geo.departement;

  return withDerivedFields({
    source: 'boamp',
    id_source: idSource,
    titre,
    acheteur: row.nomacheteur?.trim() || null,
    cpv_principal: cpv,
    departement,
    departement_acheteur: geo.departement_acheteur,
    region: null,
    date_publication: datePublication,
    date_limite: dateLimite,
    statut,
    nature_avis: natureAvis,
    titulaire: titulairesListeAffichable(row.titulaire),
    montant_ht: null,
    duree_mois: null,
    type_procedure: row.type_procedure?.trim() || null,
    nombre_lots: null,
    lieu_execution: eforms.lieuExecution,
    lien_officiel:
      row.url_avis ||
      `https://www.boamp.fr/pages/avis/?q=idweb:${idSource.replace(/_/g, '-')}`,
  });
}
