import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { getProfile, isAccountActive } from '@/lib/auth';
import { SessionLogger } from '@/components/SessionLogger';
import { ApprenantShell } from '@/components/espace-apprenant/ApprenantShell';
import { ApprenantFormationsBoard } from '@/components/espace-apprenant/ApprenantFormationsBoard';
import { getApprenantFormations } from '@/lib/espace-apprenant-formations';
import { getAuthorizedLmsSupportsCatalog } from '@/lib/lms-supports';
import Link from 'next/link';
import { lmsSupportsLibraryHref } from '@/lib/lms-supports-display';
import {
  getLearnerOperationalSessions,
  parisCalendarToday,
  pickLearnerHighlightedSession,
} from '@/lib/espace-apprenant-session';

export default async function EspaceApprenantPage({
  searchParams,
}: {
  searchParams: Promise<{ admin?: string }>;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/auth/connexion?next=/espace-apprenant');

  const params = await searchParams;
  const adminDenied = params.admin === 'denied';

  const profile = await getProfile(user.id);
  if (!isAccountActive(profile?.account_status)) {
    redirect('/auth/connexion?error=compte-inactif');
  }
  const formations = await getApprenantFormations(user.id);
  const authorizedSupports = await getAuthorizedLmsSupportsCatalog();
  const supportsCount = authorizedSupports?.items.length ?? 0;
  const operational = await getLearnerOperationalSessions(user.email);
  const today = parisCalendarToday();
  const nextSession = pickLearnerHighlightedSession(operational, today);
  const sessionIsToday = Boolean(
    nextSession &&
      (nextSession.status === 'en_cours' ||
        ((nextSession.startsOn ?? '') <= today && (nextSession.endsOn ?? nextSession.startsOn ?? '') >= today))
  );
  const incomplete = formations.find((f) => (f.progressPercent ?? 0) < 100);
  const primaryHref = nextSession
    ? '/espace-apprenant/mes-formations'
    : incomplete
      ? `/espace-apprenant/cours/${incomplete.slug}`
      : formations[0]
        ? `/espace-apprenant/attestation/${formations[0].courseId}`
        : '/espace-apprenant/aide';
  const primaryLabel = nextSession
    ? sessionIsToday
      ? 'Accéder à ma formation'
      : 'Préparer ma formation'
    : incomplete
      ? 'Continuer mon parcours'
      : formations[0]
        ? 'Télécharger mon attestation'
        : 'Consulter l’aide';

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
      {nextSession ? (
        <div className="mx-auto mb-5 max-w-4xl rounded-xl border border-slate-200 bg-white px-4 py-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {sessionIsToday ? 'Formation en cours' : 'Ma prochaine formation'}
          </p>
          <p className="mt-1 font-semibold text-slate-900">{nextSession.name}</p>
          <p className="mt-1 text-sm text-slate-600">
            {nextSession.startsOn ?? 'Date à confirmer'}
            {nextSession.scheduleText ? ` · ${nextSession.scheduleText}` : ''}
            {nextSession.location ? ` · ${nextSession.location}` : ''}
            {nextSession.trainerName ? ` · ${nextSession.trainerName}` : ''}
          </p>
          <Link
            href={primaryHref}
            className="mt-3 inline-flex rounded-lg bg-[#377CF3] px-3 py-2 text-sm font-semibold text-white"
          >
            {primaryLabel}
          </Link>
        </div>
      ) : (
        <div className="mx-auto mb-5 max-w-4xl">
          <Link
            href={primaryHref}
            className="inline-flex rounded-lg bg-[#377CF3] px-3 py-2 text-sm font-semibold text-white"
          >
            {primaryLabel}
          </Link>
        </div>
      )}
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
