import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { getProfile, isAccountActive } from '@/lib/auth';
import { getApprenantFormations } from '@/lib/espace-apprenant-formations';

export async function requireLearnerContext(nextPath: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect(`/auth/connexion?next=${encodeURIComponent(nextPath)}`);
  const profile = await getProfile(user.id);
  if (!isAccountActive(profile?.account_status)) {
    redirect('/auth/connexion?error=compte-inactif');
  }
  const formations = await getApprenantFormations(user.id);
  const firstName =
    profile?.full_name?.trim().split(/\s+/)[0] || user.email?.split('@')[0] || 'apprenant';
  return { user, profile, formations, firstName };
}
