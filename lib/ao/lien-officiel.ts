import type { AoSource } from '@/lib/ao/constants';

/** URL de l’avis officiel (BOAMP / TED / DECP) — jamais une pièce jointe. */
export function resolveLienOfficiel(avis: {
  source: AoSource | string;
  id_source: string;
  lien_officiel: string | null;
}): string | null {
  const stored = avis.lien_officiel?.trim();
  if (stored && /^https?:\/\//i.test(stored)) return stored;

  const id = avis.id_source?.trim();
  if (!id) return stored || null;

  if (avis.source === 'boamp') {
    return `https://www.boamp.fr/pages/avis/?q=idweb:${id.replace(/_/g, '-')}`;
  }
  if (avis.source === 'ted') {
    return `https://ted.europa.eu/fr/notice/-/detail/${id}`;
  }
  return stored || null;
}
