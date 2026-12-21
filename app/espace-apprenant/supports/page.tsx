import { redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { createClient } from '@/lib/supabase/server';
import { getProfile } from '@/lib/auth';
import { ApprenantShell } from '@/components/espace-apprenant/ApprenantShell';
import { SupportsLibrary } from '@/components/espace-apprenant/SupportsLibrary';
import { getApprenantFormations } from '@/lib/espace-apprenant-formations';
import { getAuthorizedLmsSupportsCatalog, requireLmsSupportsAccess } from '@/lib/lms-supports';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: 'Supports de formation',
};

export default async function SupportsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect('/auth/connexion?next=/espace-apprenant/supports');

  const access = await requireLmsSupportsAccess();
  if (!access.ok) redirect('/espace-apprenant');

  const profile = await getProfile(user.id);
  const formations = await getApprenantFormations(user.id);
  const catalog = (await getAuthorizedLmsSupportsCatalog()) ?? { packs: [], items: [] };
  const firstName =
    profile?.full_name?.trim().split(/\s+/)[0] || user.email?.split('@')[0] || 'apprenant';

  return (
    <ApprenantShell
      firstName={firstName}
      email={user.email}
      courses={formations.map((f) => ({ slug: f.slug, title: f.title })).filter((c) => c.slug)}
    >
      <div className="mx-auto max-w-5xl">
        <h1 className="font-display text-xl font-bold text-slate-900">Supports de formation</h1>
        <p className="mt-1 text-sm text-slate-500">
          Consultez chaque fichier dans la visionneuse ou téléchargez-le. {catalog.items.length}{' '}
          supports uniques, sans doublon.
        </p>
        <div className="mt-5">
          <SupportsLibrary packs={catalog.packs} items={catalog.items} />
        </div>
      </div>
    </ApprenantShell>
  );
}
