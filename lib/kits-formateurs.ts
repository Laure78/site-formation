import { readFile } from 'node:fs/promises';
import path from 'node:path';
import catalogJson from '@/lib/data/kits-formateurs-catalog.json';
import { createClient } from '@/lib/supabase/server';
import { getProfile, isAccountActive } from '@/lib/auth';
import { canAccessAdmin } from '@/lib/admin-access';
import { userHasExtranetTrainer } from '@/lib/extranet-formateurs/access';
import { trainerHasEntrustedMission } from '@/lib/trainer-course-access';
import type {
  KitFormateur,
  KitFormateurItem,
  KitsFormateursCatalog,
} from '@/lib/kits-formateurs-display';

export type { KitFormateur, KitFormateurItem, KitsFormateursCatalog } from '@/lib/kits-formateurs-display';
export { formatSupportSize, supportKindLabel } from '@/lib/kits-formateurs-display';

const CATALOG = catalogJson as KitsFormateursCatalog;
const ITEM_ID_RE = /^[a-f0-9]{16,20}$/;
const KIT_ID_RE = /^[a-z0-9-]{2,64}$/;
const KITS_DIR = path.join(process.cwd(), 'content', 'kits-formateurs');

export function getKitsFormateursCatalog(): KitsFormateursCatalog {
  return {
    kits: [...CATALOG.kits].sort((a, b) => a.order - b.order),
    items: CATALOG.items,
  };
}

export function getKitFormateurById(id: string): KitFormateur | null {
  if (!KIT_ID_RE.test(id)) return null;
  return CATALOG.kits.find((kit) => kit.id === id) ?? null;
}

export function getKitFormateurItemById(id: string): KitFormateurItem | null {
  if (!ITEM_ID_RE.test(id)) return null;
  return CATALOG.items.find((item) => item.id === id) ?? null;
}

export function getKitFormateurItems(kitId: string): KitFormateurItem[] {
  const kit = getKitFormateurById(kitId);
  if (!kit) return [];
  const byId = new Map(CATALOG.items.map((item) => [item.id, item]));
  return kit.itemIds.map((id) => byId.get(id)).filter((item): item is KitFormateurItem => Boolean(item));
}

export async function readKitFormateurFile(item: KitFormateurItem): Promise<Buffer> {
  const filePath = path.join(KITS_DIR, item.fileName);
  const resolved = path.resolve(filePath);
  if (!resolved.startsWith(path.resolve(KITS_DIR) + path.sep)) {
    throw new Error('Chemin kit invalide');
  }
  return readFile(resolved);
}

/**
 * Accès kits : administrateur habilité, ou formateur extranet avec au moins
 * une session confiée. Sans session, aucun kit.
 */
export async function requireKitsFormateursAccess(): Promise<
  { ok: true; userId: string } | { ok: false; status: 401 | 403 }
> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user?.email) return { ok: false, status: 401 };

  const profile = await getProfile(user.id);
  if (!profile || !isAccountActive(profile.account_status)) {
    return { ok: false, status: 403 };
  }
  if (canAccessAdmin(profile, user.email)) {
    return { ok: true, userId: user.id };
  }
  if (await userHasExtranetTrainer(user.email, user.id)) {
    if (await trainerHasEntrustedMission(user.id)) {
      return { ok: true, userId: user.id };
    }
  }
  return { ok: false, status: 403 };
}
