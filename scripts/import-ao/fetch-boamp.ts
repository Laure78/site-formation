/**
 * Import BOAMP (DILA / OpenDataSoft) — CPV 45* et 71* uniquement.
 * Le CPV n'est PAS un champ de premier niveau : extraction depuis `donnees` (eForms).
 * API : Explore v2.1 — https://boamp-datadila.opendatasoft.com/api/explore/v2.1/
 */
import { AO_BOAMP_API, isCpvTravauxOrArchi } from '../../lib/ao/constants';
import { extractCpvFromBoampDonnees, normalizeCpvCode } from '../../lib/ao/cpv';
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
  nature?: string | null;
  etat?: string | null;
  type_avis?: string | null;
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

  let offset = 0;
  let page = 0;
  let total = Infinity;
  const maxPages = opts?.maxPages ?? 500;

  while (offset < total && page < maxPages) {
    page += 1;
    const where = [
      `dateparution >= date'${sinceDate}'`,
      opts?.untilDate ? `dateparution <= date'${opts.untilDate}'` : null,
    ]
      .filter(Boolean)
      .join(' AND ');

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
      } catch {
        stats.errors += 1;
      }
    }

    offset += results.length;
    if (results.length < PAGE_SIZE) break;
  }

  return { avis, stats };
}

function mapBoampRow(row: BoampRecord): AoAvisNormalized | null {
  const idSource = String(row.idweb || row.id || '').trim();
  if (!idSource) return null;

  const { principal } = extractCpvFromBoampDonnees(row.donnees);
  const cpv = normalizeCpvCode(principal);
  if (!isCpvTravauxOrArchi(cpv)) return null;

  const titre = (row.objet || '').trim() || `Avis BOAMP ${idSource}`;
  const natureAvis = natureFromBoampFields({
    nature: row.nature,
    etat: row.etat,
    typeAvis: row.type_avis,
  });
  const datePublication = row.dateparution ? row.dateparution.slice(0, 10) : null;
  const dateLimite = row.datelimitereponse || null;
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

  return withDerivedFields({
    source: 'boamp',
    id_source: idSource,
    titre,
    acheteur: row.nomacheteur?.trim() || null,
    cpv_principal: cpv,
    departement: geo.departement,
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
    lieu_execution: null,
    lien_officiel:
      row.url_avis ||
      `https://www.boamp.fr/pages/avis/?q=idweb:${idSource.replace(/_/g, '-')}`,
  });
}
