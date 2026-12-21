import type { AoSource } from '@/lib/ao/constants';

/** URL de l’avis officiel (BOAMP / TED / DECP) — jamais une pièce jointe. */
export function resolveLienOfficiel(avis: {
  source: AoSource | string;
  id_source: string;
  lien_officiel: string | null;
}): string | null {
  const stored = avis.lien_officiel?.trim();
  if (stored && isAllowedOfficialUrl(stored)) return stored;

  const id = avis.id_source?.trim();
  if (!id) return stored || null;

  if (avis.source === 'boamp') {
    return `https://www.boamp.fr/pages/avis/?q=idweb:${id.replace(/_/g, '-')}`;
  }
  if (avis.source === 'ted') {
    return `https://ted.europa.eu/fr/notice/-/detail/${id}`;
  }
  return stored && isAllowedOfficialUrl(stored) ? stored : null;
}

const ALLOWED_OFFICIAL_HOSTS = [
  'www.boamp.fr',
  'boamp.fr',
  'ted.europa.eu',
  'www.ted.europa.eu',
  'www.data.gouv.fr',
  'data.gouv.fr',
];

/** N’autorise que les hôtes officiels des sources (anti-XSS / open redirect). */
export function isAllowedOfficialUrl(raw: string): boolean {
  try {
    const u = new URL(raw);
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return false;
    return ALLOWED_OFFICIAL_HOSTS.includes(u.hostname.toLowerCase());
  } catch {
    return false;
  }
}
