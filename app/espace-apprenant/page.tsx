import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { getProfile } from '@/lib/auth';
import { SessionLogger } from '@/components/SessionLogger';
import { ApprenantShell } from '@/components/espace-apprenant/ApprenantShell';
import { ApprenantFormationsBoard } from '@/components/espace-apprenant/ApprenantFormationsBoard';
import { getApprenantFormations } from '@/lib/espace-apprenant-formations';
import { getLmsSupportsCatalog } from '@/lib/lms-supports';
import Link from 'next/link';
import { lmsSupportsLibraryHref } from '@/lib/lms-supports-display';

export default async function EspaceApprenantPage({
  searchParams,
}: {
  searchParams: Promise<{ admin?: string; outils?: string }>;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/auth/connexion?next=/espace-apprenant');

  const params = await searchParams;
  const adminDenied = params.admin === 'denied';
  const outilsDenied = params.outils === 'denied';

  const profile = await getProfile(user.id);
  const formations = await getApprenantFormations(user.id);
  const supportsCount = getLmsSupportsCatalog().items.length;

  const firstName =
    profile?.full_name?.trim().split(/\s+/)[0] ||
    user.email?.split('@')[0] ||
    'apprenant';

  return (
    <ApprenantShell
      firstName={firstName}
      email={user.email}
      courses={formations.map((f) => ({ slug: f.slug, title: f.title })).filter((c) => c.slug)}
    >
      <SessionLogger />
      {adminDenied ? (
        <div
          className="mx-auto mb-6 max-w-4xl rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
          role="status"
        >
          Accès administrateur refusé pour ce compte. Vous êtes sur l’espace apprenant.
        </div>
      ) : null}
      {outilsDenied ? (
        <div
          className="mx-auto mb-6 max-w-4xl rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
          role="status"
        >
          Cette plateforme privée est réservée au compte propriétaire.
        </div>
      ) : null}
      <div className="mx-auto mb-5 flex max-w-4xl flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
        <div>
          <p className="text-sm font-semibold text-slate-900">Supports de formation</p>
          <p className="text-xs text-slate-500">
            {supportsCount} fichiers uniques · visionneuse et téléchargement
          </p>
        </div>
        <Link
          href={lmsSupportsLibraryHref()}
          className="inline-flex rounded-lg bg-[#377CF3] px-3 py-2 text-sm font-semibold text-white hover:bg-[#2A6BD9]"
        >
          Ouvrir les supports
        </Link>
      </div>
      <ApprenantFormationsBoard firstName={firstName} formations={formations} />
    </ApprenantShell>
  );
}
