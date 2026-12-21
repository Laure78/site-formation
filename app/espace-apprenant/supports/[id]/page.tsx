import { notFound, redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { createClient } from '@/lib/supabase/server';
import { getProfile } from '@/lib/auth';
import { ApprenantShell } from '@/components/espace-apprenant/ApprenantShell';
import { SupportViewer } from '@/components/espace-apprenant/SupportViewer';
import { getApprenantFormations } from '@/lib/espace-apprenant-formations';
import { getLmsSupportById, requireLmsSupportsAccess, supportItemAllowed } from '@/lib/lms-supports';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: 'Support de formation',
};

export default async function SupportDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect(`/auth/connexion?next=/espace-apprenant/supports/${id}`);

  const access = await requireLmsSupportsAccess();
  if (!access.ok) redirect('/espace-apprenant');

  const item = getLmsSupportById(id);
  if (!item) notFound();
  if (!supportItemAllowed(item, access)) notFound();

  const profile = await getProfile(user.id);
  const formations = await getApprenantFormations(user.id);
  const firstName =
    profile?.full_name?.trim().split(/\s+/)[0] || user.email?.split('@')[0] || 'apprenant';

  return (
    <ApprenantShell
      firstName={firstName}
      email={user.email}
      courses={formations.map((f) => ({ slug: f.slug, title: f.title })).filter((c) => c.slug)}
    >
      <div className="mx-auto max-w-5xl">
        <SupportViewer item={item} />
      </div>
    </ApprenantShell>
  );
}
