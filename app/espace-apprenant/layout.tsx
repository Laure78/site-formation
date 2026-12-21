import { redirect } from 'next/navigation';
import type { ReactNode } from 'react';
import { createClient } from '@/lib/supabase/server';
import { getProfileForAccessCheck } from '@/lib/admin-access';
import { isAccountActive } from '@/lib/auth';

export default async function EspaceApprenantLayout({ children }: { children: ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    const profile = await getProfileForAccessCheck(user.id);
    if (!isAccountActive(profile?.account_status)) {
      redirect('/auth/connexion?error=compte-inactif');
    }
  }

  return children;
}
