/**
 * Bandeau « Ils nous font confiance » : sous le hero des pages publiques,
 * plus dans le header sticky.
 */

import { shouldShowPublicSiteChrome } from '@/lib/public-site-chrome';

export function normalizeTrustLogosPath(pathname: string | null | undefined): string {
  if (!pathname) return '/';
  return pathname.replace(/\/$/, '') || '/';
}

/** Pages publiques : le bandeau suit le hero. Veille AO : outil, filtres d’abord. */
export function isTrustLogosAfterHeroRoute(pathname: string | null | undefined): boolean {
  if (!shouldShowPublicSiteChrome(pathname)) return false;
  const path = normalizeTrustLogosPath(pathname);
  if (path === '/appels-offres' || path.startsWith('/appels-offres/')) return false;
  return true;
}

/** Header sticky : plus de bandeau logos. */
export function shouldShowHeaderTrustLogos(_pathname: string | null | undefined): boolean {
  return false;
}
