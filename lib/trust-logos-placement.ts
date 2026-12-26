/**
 * Bandeau « Ils nous font confiance » : sous le hero des pages publiques,
 * plus dans le header sticky.
 */

import { shouldShowPublicSiteChrome } from '@/lib/public-site-chrome';

export function normalizeTrustLogosPath(pathname: string | null | undefined): string {
  if (!pathname) return '/';
  return pathname.replace(/\/$/, '') || '/';
}

/** Pages publiques : le bandeau suit le hero, sauf la veille d’appels d’offres. */
export function isTrustLogosAfterHeroRoute(pathname: string | null | undefined): boolean {
  if (!shouldShowPublicSiteChrome(pathname)) return false;
  const path = normalizeTrustLogosPath(pathname);
  return path !== '/appels-offres' && !path.startsWith('/appels-offres/');
}

/** Header sticky : plus de bandeau logos. */
export function shouldShowHeaderTrustLogos(_pathname: string | null | undefined): boolean {
  return false;
}
