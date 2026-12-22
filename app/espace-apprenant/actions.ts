'use server';

import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export async function signOutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/');
}

export async function updateLearnerProfileAction(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect('/auth/connexion?next=/espace-apprenant/profil');
  const fullName = String(formData.get('fullName') ?? '').trim();
  await supabase
    .from('profiles')
    .update({ full_name: fullName || null, updated_at: new Date().toISOString() })
    .eq('id', user.id);
  redirect('/espace-apprenant/profil');
}
