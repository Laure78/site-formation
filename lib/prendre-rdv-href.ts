import { LINKS } from '@/lib/internal-links';

/** URL `/prendre-rdv` avec paramètre de suivi `src`. */
export function buildPrendreRdvHref(src: string): string {
  const trimmed = src.trim();
  if (!trimmed || trimmed === 'unspecified') return LINKS.prendreRdv;
  return `${LINKS.prendreRdv}?src=${encodeURIComponent(trimmed)}`;
}

/** Page de prise de RDV (y compris l’ancienne URL encore reconnue côté chrome). */
export function isPrendreRdvPath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  const p = pathname.endsWith('/') && pathname.length > 1 ? pathname.slice(0, -1) : pathname;
  return p === LINKS.prendreRdv || p === '/prendre-rendez-vous';
}
