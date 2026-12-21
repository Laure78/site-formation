/**
 * Import TED (Office des publications UE) — mode ITERATION obligatoire.
 * Filtre : buyer-country = FRA + CPV 45* / 71* (hiérarchie classification-cpv).
 */
import { AO_TED_API, isCpvTravauxOrArchi } from '../../lib/ao/constants';
import {
  combineDateAndTime,
  normalizeAoDeadlineForStorage,
  pickApplicableDeadline,
} from '../../lib/ao/deadline';
import { pickPrincipalCpv } from '../../lib/ao/cpv';
import { pickLocalized } from '../../lib/ao/localized';
import { natureFromTedNoticeType } from '../../lib/ao/nature-avis';
import {
  computeStatut,
  flattenPostalFields,
  resolveTedGeo,
  withDerivedFields,
} from '../../lib/ao/normalize';
import { procedureTypeLabelFr } from '../../lib/ao/procedure-labels';
import type { AoAvisNormalized, AoImportStats } from '../../lib/ao/types';

type TedNotice = {
  'publication-number'?: string;
  'notice-title'?: Record<string, string | string[]> | string;
  'buyer-name'?: Record<string, string | string[]> | string;
  'classification-cpv'?: string[];
  'publication-date'?: string;
  'deadline-date-lot'?: string[] | string;
  'deadline-receipt-tender-date-lot'?: string[] | string;
  'BT-1311(t)-Lot'?: string[] | string;
  'notice-type'?: string;
  'procedure-type'?: string | string[];
  'identifier-lot'?: string[];
  'estimated-value-glo'?: number | number[];
  'estimated-value-proc'?: number | number[];
  'estimated-value-lot'?: number[];
  'place-of-performance'?: string[];
  'place-of-performance-post-code-lot'?: string[];
  'place-of-performance-post-code-part'?: string[];
  'place-of-performance-post-code-proc'?: string[];
  'place-of-performance-city-lot'?: string[];
  'place-of-performance-city-part'?: string[];
  'place-of-performance-city-proc'?: string[];
  'buyer-post-code'?: string | string[];
  links?: { html?: Record<string, string> };
};

const PAGE_LIMIT = 250;

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

async function tedPost(
  body: Record<string, unknown>,
  retries = 6
): Promise<Response> {
  let last: Response | null = null;
  for (let attempt = 0; attempt <= retries; attempt++) {
    const res = await fetch(AO_TED_API, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
    });
    if (res.status !== 429 && res.status !== 503) return res;
    last = res;
    const backoff = Math.min(60_000, 2_000 * 2 ** attempt);
    await sleep(backoff);
  }
  return last!;
}

export async function fetchTedSince(
  sinceYyyymmdd: string,
  opts?: { maxIterations?: number; onPage?: (n: number, total: number | null) => void }
): Promise<{ avis: AoAvisNormalized[]; stats: AoImportStats }> {
  const avis: AoAvisNormalized[] = [];
  const stats: AoImportStats = {
    source: 'ted',
    fetched: 0,
    kept: 0,
    skippedNoCpv: 0,
    errors: 0,
    byFamille: {},
    byDepartement: {},
  };

  let token: string | undefined;
  let iteration = 0;
  const maxIterations = opts?.maxIterations ?? 200;

  while (iteration < maxIterations) {
    iteration += 1;
    const body: Record<string, unknown> = {
      query: `buyer-country = FRA AND publication-date >= ${sinceYyyymmdd} AND (classification-cpv = 45000000 OR classification-cpv = 71000000)`,
      fields: [
        'publication-number',
        'notice-title',
        'buyer-name',
        'classification-cpv',
        'publication-date',
        'deadline-date-lot',
        'deadline-receipt-tender-date-lot',
        'BT-1311(t)-Lot',
        'notice-type',
        'place-of-performance',
        'place-of-performance-post-code-lot',
        'place-of-performance-post-code-part',
        'place-of-performance-post-code-proc',
        'place-of-performance-city-lot',
        'place-of-performance-city-part',
        'place-of-performance-city-proc',
        'buyer-post-code',
        'procedure-type',
        'identifier-lot',
        'estimated-value-glo',
        'estimated-value-proc',
        'estimated-value-lot',
      ],
      limit: PAGE_LIMIT,
      paginationMode: 'ITERATION',
      scope: 'ACTIVE',
    };
    if (token) body.iterationNextToken = token;

    // Pause entre pages pour respecter le rate-limit TED
    if (iteration > 1) await sleep(1200);

    const res = await tedPost(body);
    if (!res.ok) {
      stats.errors += 1;
      throw new Error(`TED HTTP ${res.status} : ${await res.text().then((t) => t.slice(0, 200))}`);
    }

    const data = (await res.json()) as {
      notices?: TedNotice[];
      totalNoticeCount?: number;
      iterationNextToken?: string;
      timedOut?: boolean;
    };
    opts?.onPage?.(iteration, data.totalNoticeCount ?? null);

    const notices = data.notices ?? [];
    for (const notice of notices) {
      stats.fetched += 1;
      try {
        const mapped = mapTedNotice(notice);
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

    token = data.iterationNextToken;
    if (!token || notices.length === 0) break;
  }

  return { avis, stats };
}

function mapTedNotice(notice: TedNotice): AoAvisNormalized | null {
  const idSource = String(notice['publication-number'] || '').trim();
  if (!idSource) return null;

  const cpv = pickPrincipalCpv(notice['classification-cpv'] ?? []);
  if (!isCpvTravauxOrArchi(cpv)) return null;

  const titre = pickLocalized(notice['notice-title']) || `Avis TED ${idSource}`;
  const acheteur = pickLocalized(notice['buyer-name']);
  const pubRaw = notice['publication-date'] || null;
  const datePublication = pubRaw ? pubRaw.slice(0, 10) : null;
  const dateLimite = normalizeAoDeadlineForStorage(pickTedDeadline(notice));
  const natureAvis = natureFromTedNoticeType(notice['notice-type']);
  const performancePostalCodes = flattenPostalFields(
    notice['place-of-performance-post-code-lot'],
    notice['place-of-performance-post-code-part'],
    notice['place-of-performance-post-code-proc']
  );
  const buyerPostalCodes = flattenPostalFields(notice['buyer-post-code']);
  const geo = resolveTedGeo({
    nutsCodes: notice['place-of-performance'],
    performancePostalCodes,
    buyerPostalCodes,
  });
  const cities = flattenPostalFields(
    notice['place-of-performance-city-lot'],
    notice['place-of-performance-city-part'],
    notice['place-of-performance-city-proc']
  );
  const lots = notice['identifier-lot'];
  const nombreLots =
    Array.isArray(lots) && lots.length > 0
      ? new Set(lots.map((l) => String(l).trim()).filter(Boolean)).size
      : null;
  const montantRaw =
    firstNumber(notice['estimated-value-glo']) ??
    firstNumber(notice['estimated-value-proc']) ??
    firstNumber(notice['estimated-value-lot']);
  const lien =
    notice.links?.html?.FRA ||
    notice.links?.html?.fra ||
    notice.links?.html?.ENG ||
    notice.links?.html?.eng ||
    `https://ted.europa.eu/fr/notice/-/detail/${idSource}`;

  return withDerivedFields({
    source: 'ted',
    id_source: idSource,
    titre,
    acheteur,
    cpv_principal: cpv,
    departement: geo.departement,
    departement_acheteur: geo.departement_acheteur,
    region: geo.region,
    date_publication: datePublication,
    date_limite: dateLimite,
    statut: computeStatut({
      source: 'ted',
      dateLimite,
      datePublication,
      natureAvis,
      forceAttribue: natureAvis === 'attribution',
      forceCloture: natureAvis === 'annulation' || natureAvis === 'preinformation',
    }),
    nature_avis: natureAvis,
    titulaire: null,
    montant_ht: montantRaw,
    duree_mois: null,
    type_procedure: procedureTypeLabelFr(notice['procedure-type']),
    nombre_lots: nombreLots && nombreLots > 0 ? nombreLots : null,
    lieu_execution: cities[0] || null,
    lien_officiel: lien,
  });
}

function asStringList(raw: string[] | string | null | undefined): string[] {
  if (raw == null) return [];
  if (Array.isArray(raw)) return raw.map((v) => String(v).trim()).filter(Boolean);
  const t = String(raw).trim();
  return t ? [t] : [];
}

/**
 * Échéance TED : remise des offres d’abord, puis deadline-date-lot.
 * Ne retient pas arbitrairement la date la plus tardive entre lots encore ouverts.
 */
function pickTedDeadline(notice: TedNotice): string | null {
  const times = asStringList(notice['BT-1311(t)-Lot']);
  const receipt = asStringList(notice['deadline-receipt-tender-date-lot']).map(
    (d, i) => combineDateAndTime(d, times[i] || times[0] || null) || d
  );
  const fallback = asStringList(notice['deadline-date-lot']).map(
    (d, i) => combineDateAndTime(d, times[i] || times[0] || null) || d
  );
  return pickApplicableDeadline(receipt.length ? receipt : fallback);
}

function firstNumber(raw: number | number[] | null | undefined): number | null {
  const v = Array.isArray(raw) ? raw[0] : raw;
  if (v == null) return null;
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : null;
}
