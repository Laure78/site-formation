/** Longueur maximale d’une requête utilisateur. */
export const SITE_SEARCH_MAX_QUERY_LENGTH = 120;

/** En dessous, on n’interroge pas l’index (suggestions uniquement). */
export const SITE_SEARCH_MIN_QUERY_LENGTH = 2;

/**
 * Normalisation commune indexation / recherche :
 * casse, accents, apostrophes, tirets et espaces.
 */
export function normalizeSearchText(value: string): string {
  return value
    .toLowerCase()
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[''`´’]/g, ' ')
    .replace(/[-_/.,;:!?()[\]{}«»""]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokenizeSearchText(value: string): string[] {
  const normalized = normalizeSearchText(value);
  if (!normalized) return [];
  return normalized.split(/[^a-z0-9]+/).filter(Boolean);
}

export function clampSearchQuery(raw: string): { query: string; truncated: boolean } {
  const trimmed = stripHtmlToText(raw).replace(/\s+/g, ' ').trim();
  if (trimmed.length <= SITE_SEARCH_MAX_QUERY_LENGTH) {
    return { query: trimmed, truncated: false };
  }
  return {
    query: trimmed.slice(0, SITE_SEARCH_MAX_QUERY_LENGTH).trim(),
    truncated: true,
  };
}

export function stripHtmlToText(value: string): string {
  return value
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

export function truncateSearchText(value: string, max = 720): string {
  const text = stripHtmlToText(value);
  if (text.length <= max) return text;
  return text.slice(0, max).trim();
}
