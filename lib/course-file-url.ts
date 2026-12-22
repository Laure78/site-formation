import { isPublicCourseSiteFile } from '@/lib/course-files-public';

const SITE_PREFIX = '/formations/';
const STORAGE_MARKERS = [
  '/storage/v1/object/public/formations/',
  '/storage/v1/object/sign/formations/',
  '/storage/v1/object/authenticated/formations/',
];

function stripQuery(url: string): { path: string; suffix: string } {
  const hash = url.indexOf('#');
  const query = url.indexOf('?');
  const cut = [hash, query].filter((n) => n >= 0).sort((a, b) => a - b)[0];
  if (cut == null) return { path: url, suffix: '' };
  return { path: url.slice(0, cut), suffix: url.slice(cut) };
}

function sitePathFromUrl(raw: string): string | null {
  const value = raw.trim();
  if (!value) return null;
  if (value.startsWith(SITE_PREFIX)) return stripQuery(value).path;
  try {
    const parsed = new URL(value, 'https://www.laureolivie.fr');
    if (parsed.pathname.startsWith(SITE_PREFIX)) return parsed.pathname;
  } catch {
    return null;
  }
  return null;
}

function storagePathFromUrl(raw: string): string | null {
  const value = raw.trim();
  for (const marker of STORAGE_MARKERS) {
    const index = value.indexOf(marker);
    if (index >= 0) {
      const rest = value.slice(index + marker.length).split('?')[0]?.split('#')[0] ?? '';
      return rest ? decodeURIComponent(rest) : null;
    }
  }
  if (value.startsWith('/api/course-storage/')) {
    return decodeURIComponent(value.slice('/api/course-storage/'.length).split('?')[0] ?? '');
  }
  return null;
}

/** URL à ouvrir dans l’espace cours : fichier privé via API, lien public inchangé. */
export function toProtectedCourseFileHref(raw: string | null | undefined): string {
  const value = raw?.trim() ?? '';
  if (!value) return '';

  const storagePath = storagePathFromUrl(value);
  if (storagePath) {
    return `/api/course-storage/${storagePath.split('/').map(encodeURIComponent).join('/')}`;
  }

  const sitePath = sitePathFromUrl(value);
  if (!sitePath) return value;
  if (isPublicCourseSiteFile(sitePath)) return sitePath;
  const relative = sitePath.slice(SITE_PREFIX.length);
  if (!relative || relative.includes('..')) return value;
  return `/api/course-files/${relative.split('/').map(encodeURIComponent).join('/')}`;
}

export function courseSitePathFromRequestPath(relativePath: string): string | null {
  const cleaned = relativePath.replace(/^\/+/, '');
  if (!cleaned || cleaned.includes('..') || cleaned.includes('\\')) return null;
  return `${SITE_PREFIX}${cleaned}`;
}
