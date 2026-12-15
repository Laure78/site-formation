/**
 * Recherche texte AO — insensible à la casse et aux accents.
 * « étanchéité », « ETANCHEITE » et « etancheite » doivent matcher les mêmes lignes.
 */

/** Normalise pour comparaison (NFD → suppression diacritiques → minuscules). */
export function foldAoSearchText(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

/** True si `haystack` contient tous les tokens de `needle` (ET entre tokens). */
export function aoTextMatches(haystack: string, needle: string): boolean {
  const q = foldAoSearchText(needle);
  if (!q) return true;
  const blob = foldAoSearchText(haystack);
  const tokens = q.split(' ').filter(Boolean);
  if (tokens.length === 0) return true;
  return tokens.every((t) => blob.includes(t));
}

/** Blob searchable d’un avis (titre + acheteur + résumé + lieu). */
export function aoAvisSearchBlob(row: {
  titre?: string | null;
  acheteur?: string | null;
  resume?: string | null;
  lieu_execution?: string | null;
}): string {
  return [row.titre, row.acheteur, row.resume, row.lieu_execution]
    .filter(Boolean)
    .join(' ');
}
