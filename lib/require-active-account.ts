import { createClient } from '@/lib/supabase/server';
import { getProfileForAccessCheck } from '@/lib/admin-access';
import { isAccountActive, type Profile } from '@/lib/auth';

export type ActiveAccountResult =
  | { ok: true; userId: string; email: string | undefined; profile: Profile }
  | { ok: false; status: 401 | 403 };

/** Session + compte actif. À appeler au plus près de l’accès aux données. */
export async function requireActiveAccount(): Promise<ActiveAccountResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, status: 401 };

  const profile = await getProfileForAccessCheck(user.id);
  if (!profile || !isAccountActive(profile.account_status)) {
    return { ok: false, status: 403 };
  }
  return { ok: true, userId: user.id, email: user.email, profile };
}
