'use server';

import { revalidatePath } from 'next/cache';
import { requireOrganisationAdminAccess } from '@/lib/admin-access';
import { MES_OUTILS_IA_DEFAULTS } from '@/lib/mes-outils-ia/catalog';
import { MES_OUTILS_IA_ADMIN_PATH, MES_OUTILS_IA_PATH } from '@/lib/mes-outils-ia/paths';
import {
  listAllMesOutilsIa,
  reorderMesOutilsIa,
  seedMesOutilsIaDefaultsIfEmpty,
  setMesOutilIaActive,
  upsertMesOutilIa,
} from '@/lib/mes-outils-ia/store';
import { validateOutilInput, type MesOutilIaInput } from '@/lib/mes-outils-ia/validate';

async function requireOwner() {
  const access = await requireOrganisationAdminAccess();
  if (!access.ok) {
    throw new Error('Accès réservé au compte propriétaire.');
  }
  return access;
}

function refresh() {
  revalidatePath(MES_OUTILS_IA_PATH);
  revalidatePath(MES_OUTILS_IA_ADMIN_PATH);
}

export async function saveMesOutilIaAction(
  input: MesOutilIaInput
): Promise<{ ok: true } | { ok: false; error: string }> {
  await requireOwner();
  await seedMesOutilsIaDefaultsIfEmpty();

  const parsed = validateOutilInput(input);
  if (!parsed.ok) return parsed;

  const { outils } = await listAllMesOutilsIa();
  const existing = outils.find((item) => item.id === parsed.value.id);
  const fallback = MES_OUTILS_IA_DEFAULTS.find((item) => item.id === parsed.value.id);

  const result = await upsertMesOutilIa({
    ...parsed.value,
    secondaryLinks: existing?.secondaryLinks ?? fallback?.secondaryLinks ?? [],
  });
  if (!result.ok) return result;
  refresh();
  return { ok: true };
}

export async function setMesOutilIaActiveAction(
  id: string,
  isActive: boolean
): Promise<{ ok: true } | { ok: false; error: string }> {
  await requireOwner();
  await seedMesOutilsIaDefaultsIfEmpty();
  const result = await setMesOutilIaActive(id, isActive);
  if (!result.ok) return result;
  refresh();
  return { ok: true };
}

export async function moveMesOutilIaAction(
  id: string,
  direction: 'up' | 'down'
): Promise<{ ok: true } | { ok: false; error: string }> {
  await requireOwner();
  await seedMesOutilsIaDefaultsIfEmpty();
  const { outils } = await listAllMesOutilsIa();
  const ids = outils.map((item) => item.id);
  const index = ids.indexOf(id);
  if (index < 0) return { ok: false, error: 'Outil introuvable.' };
  const swapWith = direction === 'up' ? index - 1 : index + 1;
  if (swapWith < 0 || swapWith >= ids.length) return { ok: true };
  const next = [...ids];
  const current = next[index];
  const other = next[swapWith];
  if (!current || !other) return { ok: true };
  next[index] = other;
  next[swapWith] = current;
  const result = await reorderMesOutilsIa(next);
  if (!result.ok) return result;
  refresh();
  return { ok: true };
}
