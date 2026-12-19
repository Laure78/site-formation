/**
 * Pages où le bandeau « Ils nous font confiance » suit le hero,
 * comme sur l’accueil — plus dans le header sticky.
 */

const TRUST_LOGOS_AFTER_HERO_HUBS = new Set([
  '/cas-clients',
  '/financement-formation',
  '/formations',
  '/formateurs',
  '/ressources',
  '/contact',
]);

export function normalizeTrustLogosPath(pathname: string | null | undefined): string {
  if (!pathname) return '/';
  return pathname.replace(/\/$/, '') || '/';
}

/** Hub listé, ou sous-page `/ressources/*`. */
export function isTrustLogosAfterHeroRoute(pathname: string | null | undefined): boolean {
  const path = normalizeTrustLogosPath(pathname);
  if (TRUST_LOGOS_AFTER_HERO_HUBS.has(path)) return true;
  return path.startsWith('/ressources/');
}

/** Header sticky : bandeau seulement hors accueil et hors pages déplacées. */
export function shouldShowHeaderTrustLogos(pathname: string | null | undefined): boolean {
  const path = normalizeTrustLogosPath(pathname);
  if (path === '/') return false;
  return !isTrustLogosAfterHeroRoute(path);
}
