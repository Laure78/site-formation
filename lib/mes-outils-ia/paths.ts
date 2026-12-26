/**
 * Chemins de la page de présentation des outils IA BTP.
 * Module sans dépendance serveur — utilisable côté client.
 */

export const MES_OUTILS_IA_PATH = '/mes-outils-ia-btp' as const;
export const MES_OUTILS_IA_DIAGNOSTIC_PATH = '/mes-outils-ia-btp/diagnostic' as const;
export const MES_OUTILS_IA_LEGACY_PATH = '/mes-outils-ia' as const;
export const MES_OUTILS_IA_ADMIN_PATH = '/admin/mes-outils-ia' as const;
export const MES_OUTILS_IA_PUBLIC_URL = 'https://www.laureolivie.fr/mes-outils-ia-btp' as const;
export const MES_OUTILS_IA_DIAGNOSTIC_PUBLIC_URL =
  'https://www.laureolivie.fr/diagnostic-ia-btp' as const;

export function isMesOutilsIaDiagnosticTool(outil: { id: string; url: string }): boolean {
  return (
    outil.id === 'diagnostic-ia-btp' ||
    outil.url.includes('/diagnostic-ia-btp') ||
    outil.url === MES_OUTILS_IA_DIAGNOSTIC_PATH
  );
}

export function normalizePathname(pathname: string): string {
  const path = pathname.split('?')[0]?.split('#')[0] ?? pathname;
  if (path.length > 1 && path.endsWith('/')) return path.slice(0, -1);
  return path || '/';
}

function matchesPathOrChild(path: string, base: string): boolean {
  return path === base || path.startsWith(`${base}/`);
}

export function isMesOutilsIaPath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  const path = normalizePathname(pathname);
  return matchesPathOrChild(path, MES_OUTILS_IA_PATH) || matchesPathOrChild(path, MES_OUTILS_IA_LEGACY_PATH);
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
