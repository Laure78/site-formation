import { normalizeSearchText } from '@/lib/site-search/normalize';

export type SearchGeoPlace = {
  id: string;
  labels: readonly string[];
  hrefNeedles: readonly string[];
  exclusive: boolean;
};

/** Lieux réellement couverts par des pages publiques. */
export const SEARCH_GEO_PLACES: readonly SearchGeoPlace[] = [
  {
    id: 'lyon',
    labels: ['lyon'],
    hrefNeedles: ['lyon'],
    exclusive: true,
  },
  {
    id: 'rennes',
    labels: ['rennes'],
    hrefNeedles: ['rennes'],
    exclusive: true,
  },
  {
    id: 'nantes',
    labels: ['nantes'],
    hrefNeedles: ['nantes'],
    exclusive: true,
  },
  {
    id: 'bordeaux',
    labels: ['bordeaux'],
    hrefNeedles: ['bordeaux'],
    exclusive: true,
  },
  {
    id: 'paris',
    labels: ['paris'],
    hrefNeedles: ['paris', 'formation-ia-paris'],
    exclusive: false,
  },
  {
    id: 'ile-de-france',
    labels: ['ile de france', 'ile-de-france', 'idf'],
    hrefNeedles: ['ile-de-france'],
    exclusive: false,
  },
] as const;

export function detectSearchGeoPlace(query: string): SearchGeoPlace | null {
  const normalized = ` ${normalizeSearchText(query)} `;
  for (const place of SEARCH_GEO_PLACES) {
    if (place.labels.some((label) => normalized.includes(` ${label} `))) {
      return place;
    }
  }
  return null;
}

export function documentMatchesGeoPlace(
  href: string,
  geo: string,
  place: SearchGeoPlace,
): boolean {
  const haystack = normalizeSearchText(`${href} ${geo}`);
  return place.hrefNeedles.some((needle) => haystack.includes(normalizeSearchText(needle)))
    || place.labels.some((label) => haystack.includes(label));
}

export function documentIsOtherExclusivePlace(
  href: string,
  geo: string,
  place: SearchGeoPlace,
): boolean {
  return SEARCH_GEO_PLACES.some(
    (other) =>
      other.exclusive &&
      other.id !== place.id &&
      documentMatchesGeoPlace(href, geo, other),
  );
}
