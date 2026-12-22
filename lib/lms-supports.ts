import { readFile } from 'node:fs/promises';
import path from 'node:path';
import catalogJson from '@/lib/data/lms-supports-catalog.json';
import { createClient } from '@/lib/supabase/server';
import { getProfile, isAccountActive, isAdmin } from '@/lib/auth';
import { canAccessAdmin } from '@/lib/admin-access';
import { listTrainerAssignedCourseSlugs } from '@/lib/trainer-course-access';
import {
  filterCatalogByPackIds,
  itemAllowedForPacks,
  packIdsForCourseSlugs,
} from '@/lib/lms-supports-authorization';

import type { LmsSupportItem, LmsSupportsCatalog } from '@/lib/lms-supports-display';

export type { LmsSupportItem, LmsSupportPack, LmsSupportsCatalog } from '@/lib/lms-supports-display';
export { formatSupportSize, supportKindLabel } from '@/lib/lms-supports-display';

const CATALOG = catalogJson as LmsSupportsCatalog;
const SUPPORT_ID_RE = /^[a-f0-9]{16,20}$/;
const SUPPORTS_DIR = path.join(process.cwd(), 'content', 'lms-supports');

export function getLmsSupportsCatalog(): LmsSupportsCatalog {
  return CATALOG;
}

export function getLmsSupportById(id: string): LmsSupportItem | null {
  if (!SUPPORT_ID_RE.test(id)) return null;
  return CATALOG.items.find((item) => item.id === id) ?? null;
}

export async function readLmsSupportFile(item: LmsSupportItem): Promise<Buffer> {
  const filePath = path.join(SUPPORTS_DIR, item.fileName);
  const resolved = path.resolve(filePath);
  if (!resolved.startsWith(path.resolve(SUPPORTS_DIR) + path.sep)) {
    throw new Error('Chemin support invalide');
  }
  return readFile(resolved);
}

export type LmsSupportsAccess =
  | { ok: true; userId: string; staff: boolean; allowedPackIds: Set<string> | 'all' }
  | { ok: false; status: 401 | 403 };

function unwrapSlug(raw: unknown): string | null {
  if (!raw) return null;
  if (Array.isArray(raw)) {
    const first = raw[0] as { slug?: string } | undefined;
    return first?.slug ?? null;
  }
  return (raw as { slug?: string }).slug ?? null;
}

/**
 * Accès : admin habilité (catalogue entier), apprenant sur les packs de ses
 * inscriptions, ou formateur sur les packs des cours de ses sessions confiées.
 */
export async function requireLmsSupportsAccess(): Promise<LmsSupportsAccess> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, status: 401 };

  const profile = await getProfile(user.id);
  if (!profile || !isAccountActive(profile.account_status)) {
    return { ok: false, status: 403 };
  }
  if (isAdmin(profile.role) && canAccessAdmin(profile, user.email)) {
    return { ok: true, userId: user.id, staff: true, allowedPackIds: 'all' };
  }

  const { data: enrollments } = await supabase
    .from('enrollments')
    .select('courses(slug)')
    .eq('user_id', user.id);

  const slugs = (enrollments ?? [])
    .map((row) => unwrapSlug((row as { courses?: unknown }).courses))
    .filter((slug): slug is string => Boolean(slug));

  if (profile.role === 'formateur') {
    slugs.push(...(await listTrainerAssignedCourseSlugs(user.id)));
  }

  if (slugs.length === 0) return { ok: false, status: 403 };

  return {
    ok: true,
    userId: user.id,
    staff: false,
    allowedPackIds: packIdsForCourseSlugs(slugs),
  };
}

export async function getAuthorizedLmsSupportsCatalog(): Promise<LmsSupportsCatalog | null> {
  const access = await requireLmsSupportsAccess();
  if (!access.ok) return null;
  return filterCatalogByPackIds(CATALOG, access.allowedPackIds);
}

export function supportItemAllowed(
  item: LmsSupportItem,
  access: Extract<LmsSupportsAccess, { ok: true }>
): boolean {
  return itemAllowedForPacks(item, access.allowedPackIds);
}
