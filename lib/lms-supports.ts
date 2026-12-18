import { readFile } from 'node:fs/promises';
import path from 'node:path';
import catalogJson from '@/lib/data/lms-supports-catalog.json';
import { createClient } from '@/lib/supabase/server';
import { getProfile, isAdmin } from '@/lib/auth';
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

/** Accès : staff, ou apprenant authentifié avec au moins une inscription. */
export async function requireLmsSupportsAccess(): Promise<
  | { ok: true; userId: string; staff: boolean }
  | { ok: false; status: 401 | 403 }
> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, status: 401 };

  const profile = await getProfile(user.id);
  if (profile?.account_status === 'disabled') return { ok: false, status: 403 };
  if (profile && isAdmin(profile.role)) {
    return { ok: true, userId: user.id, staff: true };
  }

  const { count } = await supabase
    .from('enrollments')
    .select('id', { count: 'exact', head: true })
    .eq('user_id', user.id);

  if (!count) return { ok: false, status: 403 };
  return { ok: true, userId: user.id, staff: false };
}
