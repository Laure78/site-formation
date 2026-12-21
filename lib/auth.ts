import { createClient } from '@/lib/supabase/server';

export type UserRole = 'apprenant' | 'formateur' | 'admin';

export interface Profile {
  id: string;
  email: string | null;
  full_name: string | null;
  role: UserRole;
  account_status?: 'invited' | 'active' | 'disabled' | string | null;
  created_at: string;
  updated_at: string;
}

export async function getProfile(userId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle();
  if (error || !data) return null;
  return data as Profile;
}

export async function getRole(userId: string): Promise<UserRole> {
  const profile = await getProfile(userId);
  return profile?.role ?? 'apprenant';
}

/** Rôle pédagogique staff (admin ou formateur) — pas un droit d’administration. */
export function isStaffRole(role: UserRole): boolean {
  return role === 'admin' || role === 'formateur';
}

/** Droit d’administration de l’organisme. Le rôle `formateur` n’est pas administrateur. */
export function isAdmin(role: UserRole): boolean {
  return role === 'admin';
}

/**
 * Compte utilisable : `active` ou statut absent (profils historiques).
 * `invited` et `disabled` n’ouvrent aucun espace authentifié.
 */
export function isAccountActive(
  status: Profile['account_status'] | string | null | undefined
): boolean {
  return status == null || status === '' || status === 'active';
}
