import { GSC_EXCLUDED_SITEMAP_PATHS } from '@/lib/gsc-redirects-2026';

const DENY_PREFIXES = [
  '/admin',
  '/mon-espace',
  '/espace-apprenant',
  '/espace-formateurs',
  '/auth',
  '/cours',
  '/api',
  '/demo',
  '/outils/demo',
  '/mes-outils-ia-btp',
  '/mes-outils-ia',
] as const;

const DENY_EXACT = new Set([
  '/formations/plateforme',
  '/site-search-index',
  '/site-search-index.json',
  '/ressources/guide-conducteur-de-travaux/merci',
  '/nous-rejoindre/merci',
]);

const PRIVATE_FILE_EXT = /\.(pdf|zip|docx?|xlsx?|skill|txt)$/i;

/** Anciennes URL encore présentes dans certaines sources, redirigées en 301/308. */
const CANONICAL_REDIRECTS: Record<string, string> = {
  '/formation-ia-charpentier-menuisier-btp': '/formation-ia-charpentier-btp',
  '/formation-ia-assistante-btp': '/formation-ia-assistante-administrative-btp',
};

/** Chemin interne canonique, sans query ni hash. */
export function canonicalizePublicHref(href: string): string | null {
  const raw = href.trim();
  if (!raw.startsWith('/') || raw.startsWith('//')) return null;
  if (raw.includes('\\') || raw.includes('://')) return null;

  const path = raw.split('#')[0]?.split('?')[0] ?? '';
  if (!path.startsWith('/')) return null;
  if (PRIVATE_FILE_EXT.test(path)) return null;

  const trimmed = path !== '/' && path.endsWith('/') ? path.slice(0, -1) : path;
  const normalized = CANONICAL_REDIRECTS[trimmed] ?? trimmed;
  if (DENY_EXACT.has(normalized)) return null;
  if (GSC_EXCLUDED_SITEMAP_PATHS.has(normalized)) return null;
  if (DENY_PREFIXES.some((prefix) => normalized === prefix || normalized.startsWith(`${prefix}/`))) {
    return null;
  }
  if (normalized.includes('/merci')) return null;
  return normalized || '/';
}

export function isPublicSearchHref(href: string): boolean {
  return canonicalizePublicHref(href) !== null;
}
