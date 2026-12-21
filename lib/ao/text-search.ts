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

/** Blob searchable d’un avis (titre + acheteur + résumé + lieu + CPV). */
export function aoAvisSearchBlob(row: {
  titre?: string | null;
  acheteur?: string | null;
  resume?: string | null;
  lieu_execution?: string | null;
  cpv_principal?: string | null;
}): string {
  return [row.titre, row.acheteur, row.resume, row.lieu_execution, row.cpv_principal]
    .filter(Boolean)
    .join(' ');
}

/** Score de pertinence : titre > lieu > résumé. 0 = aucun match. */
export function aoSearchRelevance(
  row: {
    titre?: string | null;
    acheteur?: string | null;
    resume?: string | null;
    lieu_execution?: string | null;
    cpv_principal?: string | null;
  },
  needle: string
): number {
  const q = needle.trim();
  if (!q) return 0;
  let score = 0;
  if (aoTextMatches(row.titre || '', q)) score += 8;
  if (aoTextMatches(row.lieu_execution || '', q)) score += 4;
  if (aoTextMatches(row.cpv_principal || '', q)) score += 3;
  if (aoTextMatches(row.acheteur || '', q)) score += 2;
  if (aoTextMatches(row.resume || '', q)) score += 1;
  return score;
}
