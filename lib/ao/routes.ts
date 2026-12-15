import {
  AO_IDF_DEPARTEMENTS,
  AO_IDF_LABELS,
  AO_IDF_SLUGS,
  type AoFamille,
  type AoIdfDepartement,
} from '@/lib/ao/constants';

export const AO_BASE = '/appels-offres';
export const AO_CTA_SRC = 'veille-ao';
/** ISR hub AO par défaut (1 h) — pages département / fiche peuvent rester plus longues. */
export const AO_REVALIDATE_SECONDS = 3600;

export type AoFamilleSlug = 'travaux' | 'architecture-ingenierie';

export const AO_FAMILLE_SLUG: Record<AoFamille, AoFamilleSlug> = {
  travaux: 'travaux',
  archi_inge: 'architecture-ingenierie',
};

export const AO_FAMILLE_FROM_SLUG: Record<AoFamilleSlug, AoFamille> = {
  travaux: 'travaux',
  'architecture-ingenierie': 'archi_inge',
};

export const AO_FAMILLE_LABEL: Record<AoFamille, string> = {
  travaux: 'travaux BTP',
  archi_inge: 'architecture et ingénierie',
};

export const AO_FAMILLE_H1: Record<AoFamille, string> = {
  travaux: 'Appels d’offres travaux BTP en cours',
  archi_inge: 'Appels d’offres architecture et ingénierie en cours',
};

const SLUG_TO_DEPT: Record<string, string> = {
  ...Object.fromEntries(
    (Object.entries(AO_IDF_SLUGS) as [AoIdfDepartement, string][]).map(([code, slug]) => [
      slug,
      code,
    ])
  ),
  paris: '75',
  'seine-et-marne': '77',
  yvelines: '78',
  essonne: '91',
  'hauts-de-seine': '92',
  'seine-saint-denis': '93',
  'val-de-marne': '94',
  'val-d-oise': '95',
  'val-doise': '95',
};

/** Codes département « métropole » usuels (hors DOM 97x) pour pages dynamiques. */
export const AO_DEPARTEMENT_CODES_METROPOLE = [
  ...AO_IDF_DEPARTEMENTS,
  '01', '02', '03', '04', '05', '06', '07', '08', '09',
  '10', '11', '12', '13', '14', '15', '16', '17', '18', '19',
  '21', '22', '23', '24', '25', '26', '27', '28', '29',
  '30', '31', '32', '33', '34', '35', '36', '37', '38', '39',
  '40', '41', '42', '43', '44', '45', '46', '47', '48', '49',
  '50', '51', '52', '53', '54', '55', '56', '57', '58', '59',
  '60', '61', '62', '63', '64', '65', '66', '67', '68', '69',
  '70', '71', '72', '73', '74', '76', '79',
  '80', '81', '82', '83', '84', '85', '86', '87', '88', '89',
  '90',
] as const;

export function isIdfDepartementCode(code: string): boolean {
  return (AO_IDF_DEPARTEMENTS as readonly string[]).includes(code);
}

export function resolveDepartementParam(param: string): {
  code: string;
  slug: string;
  label: string;
  isIdf: boolean;
} | null {
  const raw = decodeURIComponent(param).trim().toLowerCase();
  if (/^\d{2,3}$/.test(raw)) {
    const code = raw.slice(0, 2);
    const slug =
      (AO_IDF_SLUGS as Record<string, string>)[code] || raw;
    const label =
      (AO_IDF_LABELS as Record<string, string>)[code] || `Département ${code}`;
    return { code, slug, label, isIdf: isIdfDepartementCode(code) };
  }
  const code = SLUG_TO_DEPT[raw];
  if (!code) return null;
  const slug = (AO_IDF_SLUGS as Record<string, string>)[code] || raw;
  const label = (AO_IDF_LABELS as Record<string, string>)[code] || `Département ${code}`;
  return { code, slug, label, isIdf: isIdfDepartementCode(code) };
}

export function aoPathHub(): string {
  return AO_BASE;
}

/** Lien hub avec filtres + pagination (`page` omis si ≤ 1). Canonical SEO = `aoPathHub()` seul. */
export function aoHubListHref(opts: {
  q?: string;
  famille?: string;
  departement?: string | null;
  departements?: string[] | null;
  zone?: string | null;
  metiers?: string[] | null;
  acheteur?: string | null;
  source?: string | null;
  statut?: string;
  page?: number;
}): string {
  const params = new URLSearchParams();
  if (opts.q?.trim()) params.set('q', opts.q.trim());
  if (opts.famille?.trim() && opts.famille !== 'travaux') {
    params.set('famille', opts.famille.trim());
  } else if (opts.famille === 'travaux') {
    params.set('famille', 'travaux');
  }
  if (opts.zone === 'idf' || opts.zone === 'france') {
    params.set('zone', opts.zone);
  }
  if (opts.departements && opts.departements.length > 0) {
    params.set('departements', opts.departements.join(','));
  } else if (opts.departement?.trim()) {
    params.set('departement', opts.departement.trim());
  }
  if (opts.metiers && opts.metiers.length > 0) {
    params.set('metiers', opts.metiers.join(','));
  }
  if (opts.acheteur?.trim()) params.set('acheteur', opts.acheteur.trim());
  if (opts.source?.trim()) params.set('source', opts.source.trim());
  if (opts.statut?.trim() && opts.statut !== 'en_cours') {
    params.set('statut', opts.statut.trim());
  }
  if (opts.page != null && opts.page > 1) params.set('page', String(opts.page));
  const qs = params.toString();
  return qs ? `${AO_BASE}?${qs}` : AO_BASE;
}

export function aoPathFamille(famille: AoFamille): string {
  return `${AO_BASE}/${AO_FAMILLE_SLUG[famille]}`;
}

export function aoPathDepartement(famille: AoFamille, deptSlugOrCode: string): string {
  const resolved = resolveDepartementParam(deptSlugOrCode);
  const slug = resolved?.slug || deptSlugOrCode;
  return `${aoPathFamille(famille)}/${slug}`;
}

export function aoPathAvis(id: string): string {
  return `${AO_BASE}/avis/${id}`;
}

export function aoPathArchives(): string {
  return `${AO_BASE}/archives`;
}

export function aoPathSources(): string {
  return `${AO_BASE}/sources`;
}

export function aoPathBarometre(): string {
  return `${AO_BASE}/barometre-ile-de-france`;
}

export function avisPublicId(row: {
  id?: string | null;
  source: string;
  id_source: string;
}): string {
  if (row.id) return row.id;
  return `${row.source}--${encodeURIComponent(row.id_source)}`;
}

export function parseAvisPublicId(id: string): { uuid?: string; source?: string; id_source?: string } {
  const decoded = decodeURIComponent(id);
  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(decoded)) {
    return { uuid: decoded };
  }
  const sep = decoded.indexOf('--');
  if (sep > 0) {
    return {
      source: decoded.slice(0, sep),
      id_source: decodeURIComponent(decoded.slice(sep + 2)),
    };
  }
  return {};
}

export function idfDepartementStaticParams(): { departement: string }[] {
  return AO_IDF_DEPARTEMENTS.map((code) => ({
    departement: AO_IDF_SLUGS[code],
  }));
}
