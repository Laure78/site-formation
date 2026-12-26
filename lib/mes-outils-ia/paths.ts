/**
 * Chemins de la page de présentation des outils IA BTP.
 * Module sans dépendance serveur — utilisable côté client.
 */

export const MES_OUTILS_IA_PATH = '/mes-outils-ia' as const;
export const MES_OUTILS_IA_ADMIN_PATH = '/admin/mes-outils-ia' as const;
export const MES_OUTILS_IA_PUBLIC_URL = 'https://www.laureolivie.fr/mes-outils-ia' as const;

export function normalizePathname(pathname: string): string {
  const path = pathname.split('?')[0]?.split('#')[0] ?? pathname;
  if (path.length > 1 && path.endsWith('/')) return path.slice(0, -1);
  return path || '/';
}

export function isMesOutilsIaPath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  const path = normalizePathname(pathname);
  return path === MES_OUTILS_IA_PATH || path.startsWith(`${MES_OUTILS_IA_PATH}/`);
}

export function isMesOutilsIaAdminPath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  const path = normalizePathname(pathname);
  return path === MES_OUTILS_IA_ADMIN_PATH || path.startsWith(`${MES_OUTILS_IA_ADMIN_PATH}/`);
}

export const MES_OUTILS_IA_PRIVACY_HEADERS = {
  'X-Robots-Tag': 'noindex, nofollow, nosnippet',
  'Cache-Control': 'private, no-store, no-cache, must-revalidate',
  Pragma: 'no-cache',
} as const;
