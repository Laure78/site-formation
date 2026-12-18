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

export function isAdmin(role: UserRole): boolean {
  return role === 'admin' || role === 'formateur';
}
