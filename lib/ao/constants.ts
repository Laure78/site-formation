/** Constantes veille appels d'offres — source unique côté app. */

export const AO_SOURCES = ['boamp', 'ted', 'decp'] as const;
export type AoSource = (typeof AO_SOURCES)[number];

export const AO_FAMILLES = ['travaux', 'archi_inge'] as const;
export type AoFamille = (typeof AO_FAMILLES)[number];

export const AO_STATUTS = ['en_cours', 'cloture', 'attribue'] as const;
export type AoStatut = (typeof AO_STATUTS)[number];

/** Départements IDF — effort SEO + règle indexable. */
export const AO_IDF_DEPARTEMENTS = [
  '75',
  '77',
  '78',
  '91',
  '92',
  '93',
  '94',
  '95',
] as const;

export type AoIdfDepartement = (typeof AO_IDF_DEPARTEMENTS)[number];

export const AO_IDF_SLUGS = {
  '75': 'paris',
  '77': 'seine-et-marne',
  '78': 'yvelines',
  '91': 'essonne',
  '92': 'hauts-de-seine',
  '93': 'seine-saint-denis',
  '94': 'val-de-marne',
  '95': 'val-d-oise',
} as const satisfies Record<AoIdfDepartement, string>;

export const AO_IDF_LABELS: Record<AoIdfDepartement, string> = {
  '75': 'Paris',
  '77': 'Seine-et-Marne',
  '78': 'Yvelines',
  '91': 'Essonne',
  '92': 'Hauts-de-Seine',
  '93': 'Seine-Saint-Denis',
  '94': 'Val-de-Marne',
  '95': "Val-d'Oise",
};

export const AO_BOAMP_API =
  'https://boamp-datadila.opendatasoft.com/api/explore/v2.1/catalog/datasets/boamp/records';

export const AO_TED_API = 'https://api.ted.europa.eu/v3/notices/search';

/** CPV travaux (division 45) et architecture / ingénierie (division 71). */
export function familleFromCpv(cpv: string | null | undefined): AoFamille | null {
  if (!cpv) return null;
  const digits = cpv.replace(/\D/g, '').slice(0, 2);
  if (digits === '45') return 'travaux';
  if (digits === '71') return 'archi_inge';
  return null;
}

export function isCpvTravauxOrArchi(cpv: string | null | undefined): boolean {
  return familleFromCpv(cpv) !== null;
}

export function isIdfDepartement(code: string | null | undefined): boolean {
  return Boolean(code && (AO_IDF_DEPARTEMENTS as readonly string[]).includes(code));
}
