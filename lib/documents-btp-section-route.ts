import { shouldShowPublicSiteChrome } from '@/lib/public-site-chrome';

const EXCLUDED_EXACT = new Set([
  '/',
  '/cgv',
  '/mentions-legales',
  '/politique-confidentialite',
  '/accessibilite-handicap',
  '/reclamations',
  '/conditions-utilisation-plugin',
  '/livret-accueil-stagiaire',
  '/merci-rdv',
  '/prendre-rdv',
  '/bework',
]);

const EXCLUDED_PREFIXES = ['/bework/', '/rdv/', '/invitation/', '/satisfaction/'] as const;

function normalizePath(pathname: string): string {
  return pathname.replace(/\/$/, '') || '/';
}

/**
 * Section « De la demande au document relu » :
 * pages vitrine OFC, hors accueil (déjà placée), LMS, admin, BeWork et pages légales / tunnel.
 */
export function shouldShowDocumentsBtpSection(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  const path = normalizePath(pathname);
  if (!shouldShowPublicSiteChrome(path)) return false;
  if (EXCLUDED_EXACT.has(path)) return false;
  return !EXCLUDED_PREFIXES.some((prefix) => path.startsWith(prefix));
}
