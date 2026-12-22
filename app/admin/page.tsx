import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { LINKS } from '@/lib/internal-links';
import { listTrainingSessions } from '@/lib/training-ops/sessions';
import { listTrainingCompanies } from '@/lib/training-ops/companies';
import { requireAdminAccess } from '@/lib/admin-access';
import { loadPilotageSessions } from '@/lib/admin/dashboard-pilotage';
import { loadAdminActionsQueue } from '@/lib/training-ops/admin-actions-queue';

function unavailable(error: unknown): boolean {
  return Boolean(error);
}

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ organisation?: string }>;
}) {
  const params = await searchParams;
  const organisationDenied = params.organisation === 'denied';
  const access = await requireAdminAccess();
  const firstName =
    access.ok
      ? access.profile.full_name?.trim().split(/\s+/)[0] || 'Laure'
      : 'Laure';
  const supabase = await createClient();
  const adminDb = createAdminClient();
  const pilotage = await loadPilotageSessions();
  const actionsQueue = await loadAdminActionsQueue();

  const [
    publishedRes,
    draftsRes,
    learnersRes,
    enrollmentsRes,
    trainersRes,
    pendingInvitesRes,
    neverConnectedProfiles,
    sessionLogs,
    satisfactionRows,
  ] = await Promise.all([
    supabase.from('courses').select('id', { count: 'exact', head: true }).eq('published', true),
    supabase.from('courses').select('id', { count: 'exact', head: true }).eq('published', false),
    supabase.from('profiles').select('id', { count: 'exact', head: true }).eq('role', 'apprenant'),
    supabase.from('enrollments').select('id', { count: 'exact', head: true }),
    supabase.from('profiles').select('id', { count: 'exact', head: true }).eq('role', 'formateur'),
    adminDb.from('invitations').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.from('profiles').select('id').eq('role', 'apprenant'),
    supabase.from('session_logs').select('user_id'),
    adminDb
      .from('training_participant_satisfaction')
      .select('questionnaire_status, questionnaire_score'),
  ]);

  const connected = new Set((sessionLogs.data ?? []).map((s) => s.user_id));
  const neverConnected = (neverConnectedProfiles.data ?? []).filter((p) => !connected.has(p.id)).length;
  const satisfactionCompleted = (satisfactionRows.data ?? []).filter(
    (r) => r.questionnaire_status === 'complete'
  );
  const satisfactionSent = (satisfactionRows.data ?? []).filter((r) =>
    ['envoye', 'a_relancer', 'relance_1_envoyee', 'relance_2_envoyee', 'complete', 'sans_reponse'].includes(
      r.questionnaire_status
    )
  ).length;
  const satisfactionScores = satisfactionCompleted
    .map((r) => Number(r.questionnaire_score))
    .filter((n) => Number.isFinite(n));
  const satisfactionAvg =
    satisfactionScores.length > 0
      ? (satisfactionScores.reduce((a, b) => a + b, 0) / satisfactionScores.length).toFixed(2)
      : '—';

  let sessionsUpcoming: number | string = '—';
  let sessionsRunning: number | string = '—';
  let sessionsDone: number | string = '—';
  let companiesCount: number | string = '—';
  let upcomingRows: { id: string; name: string | null; starts_on: string | null; status: string }[] = [];
  try {
    const upcoming = await listTrainingSessions({ status: 'planifiee', page: 1, pageSize: 8 });
    const confirmed = await listTrainingSessions({ status: 'confirmee', page: 1, pageSize: 8 });
    const running = await listTrainingSessions({ status: 'en_cours', page: 1, pageSize: 1 });
    const done = await listTrainingSessions({ status: 'terminee', page: 1, pageSize: 1 });
    sessionsUpcoming = upcoming.total + confirmed.total;
    sessionsRunning = running.total;
    sessionsDone = done.total;
    upcomingRows = [...upcoming.rows, ...confirmed.rows].slice(0, 6).map((s) => ({
      id: s.id,
      name: s.name ?? s.reference ?? 'Session',
      starts_on: s.starts_on ?? null,
      status: s.status,
    }));
    companiesCount = (await listTrainingCompanies()).length;
  } catch {
    /* tables 063 absentes */
  }

  const stats: { label: string; value: number | string; href: string }[] = [
    {
      label: 'Formations publiées',
      value: unavailable(publishedRes.error) ? '—' : (publishedRes.count ?? 0),
      href: '/admin/formations',
    },
    {
      label: 'Brouillons',
      value: unavailable(draftsRes.error) ? '—' : (draftsRes.count ?? 0),
      href: '/admin/formations',
    },
    { label: 'Sessions à venir', value: sessionsUpcoming, href: `${LINKS.adminSessions}?status=planifiee` },
    { label: 'Sessions en cours', value: sessionsRunning, href: `${LINKS.adminSessions}?status=en_cours` },
    { label: 'Sessions à clôturer', value: sessionsDone, href: `${LINKS.adminSessions}?status=terminee` },
    {
      label: 'Apprenants distincts',
      value: unavailable(learnersRes.error) ? '—' : (learnersRes.count ?? 0),
      href: '/admin/apprenants',
    },
    {
      label: 'Inscriptions',
      value: unavailable(enrollmentsRes.error) ? '—' : (enrollmentsRes.count ?? 0),
      href: '/admin/progression',
    },
    {
      label: 'Formateurs (profils)',
      value: unavailable(trainersRes.error) ? '—' : (trainersRes.count ?? 0),
      href: LINKS.adminFormateurs,
    },
    { label: 'Entreprises clientes', value: companiesCount, href: LINKS.adminSessionsEntreprises },
    {
      label: 'Questionnaires envoyés',
      value: satisfactionRows.error ? '—' : satisfactionSent,
      href: LINKS.adminSatisfaction,
    },
    {
      label: 'Questionnaires complétés',
      value: satisfactionRows.error ? '—' : satisfactionCompleted.length,
      href: LINKS.adminSatisfaction,
    },
    {
      label: `Satisfaction moyenne (${satisfactionScores.length} réponse${satisfactionScores.length > 1 ? 's' : ''})`,
      value: satisfactionRows.error ? '—' : satisfactionAvg,
      href: LINKS.adminSatisfaction,
    },
    {
      label: 'Invitations en attente',
      value: unavailable(pendingInvitesRes.error) ? '—' : (pendingInvitesRes.count ?? 0),
      href: LINKS.adminInvitations,
    },
    {
      label: 'Jamais connectés',
      value: neverConnectedProfiles.error || sessionLogs.error ? '—' : neverConnected,
      href: '/admin/apprenants?statut=jamais',
    },
  ];

  const today = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Paris',
  });

  return (
    <div className="p-4 md:p-8">
      {organisationDenied ? (
        <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900" role="status">
          Accès à <strong>Organisation</strong> réservé aux administrateurs.
        </div>
      ) : null}
      <h1 className="font-display text-2xl font-bold text-slate-900">Bonjour {firstName}</h1>
      <p className="mt-1 capitalize text-slate-600">{today}</p>
      <p className="mt-1 text-sm text-slate-500">
        Pilotage du {pilotage.today} — indicateurs cliquables, période affichée sur chaque bloc.
      </p>
      <form action="/admin/recherche" method="get" className="mt-4 flex max-w-xl gap-2">
        <label htmlFor="dash-search" className="sr-only">
          Recherche globale
        </label>
        <input
          id="dash-search"
          name="q"
          placeholder="Rechercher un apprenant, un formateur, une session…"
          className="min-h-11 flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm"
        />
        <button type="submit" className="rounded-xl bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white">
          Rechercher
        </button>
      </form>

      <div className="mt-6 flex flex-wrap gap-2">
        <Link href="/admin/formations/nouveau" className="rounded-lg bg-[#377CF3] px-3 py-2 text-sm font-semibold text-white">
          Créer une formation
        </Link>
        <Link href={LINKS.adminSessionsNouvelle} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium">
          Créer une session
        </Link>
        <Link href="/admin/apprenants" className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium">
          Inviter un apprenant
        </Link>
        <Link href={LINKS.adminFormateurs} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium">
          Inviter un formateur
        </Link>
        <Link href={LINKS.adminSessionsEntreprises} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium">
          Ajouter une entreprise
        </Link>
        <Link href="/admin/prompts" className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium">
          Bibliothèque de prompts
        </Link>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-display text-lg font-semibold text-slate-900">Aujourd’hui</h2>
          <p className="mt-1 text-xs text-slate-500">Période : {pilotage.today} (Europe/Paris)</p>
          {!pilotage.available ? (
            <p className="mt-3 text-sm text-slate-500">Sessions indisponibles (tables opérationnelles non accessibles).</p>
          ) : pilotage.todaySessions.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500">Aucune session aujourd’hui.</p>
          ) : (
            <ul className="mt-3 space-y-2 text-sm">
              {pilotage.todaySessions.map((s) => (
                <li key={s.id}>
                  <Link href={`/admin/sessions/${s.id}`} className="font-medium text-[#377CF3] hover:underline">
                    {s.name}
                  </Link>
                  <span className="text-slate-500"> · {s.schedule_text ?? s.status}</span>
                </li>
              ))}
            </ul>
          )}
          <ul className="mt-4 space-y-1 text-sm">
            <li>
              <Link href={`${LINKS.adminSessions}?status=a_preparer`} className="text-[#377CF3] hover:underline">
                Formations à préparer ({pilotage.toPrepare.length})
              </Link>
            </li>
            <li>
              <Link href={LINKS.adminInvitations} className="text-[#377CF3] hover:underline">
                Invitations en attente
              </Link>
            </li>
            <li>
              <Link href="/admin/actions" className="text-[#377CF3] hover:underline">
                Actions urgentes ({actionsQueue.available ? actionsQueue.items.filter((i) => i.priority === 'haute').length : '—'})
              </Link>
            </li>
          </ul>
        </section>
        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-display text-lg font-semibold text-slate-900">Cette semaine</h2>
          <p className="mt-1 text-xs text-slate-500">
            Période : {pilotage.today} → {pilotage.weekEnd}
          </p>
          <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
            <div>
              <dt className="text-slate-500">Sessions</dt>
              <dd className="font-semibold">{pilotage.available ? pilotage.weekSessions.length : '—'}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Formateurs mobilisés</dt>
              <dd className="font-semibold">{pilotage.available ? pilotage.trainersThisWeek : '—'}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Inscriptions (pas des personnes uniques)</dt>
              <dd className="font-semibold">{pilotage.available ? pilotage.participantsThisWeek : '—'}</dd>
            </div>
            <div>
              <dt className="text-slate-500">À confirmer</dt>
              <dd className="font-semibold">{pilotage.available ? pilotage.toConfirm.length : '—'}</dd>
            </div>
          </dl>
          <p className="mt-3 text-sm">
            <Link href={`${LINKS.adminSessions}?status=terminee`} className="text-[#377CF3] hover:underline">
              Bilans / clôtures attendus ({pilotage.toClose.length})
            </Link>
          </p>
        </section>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="rounded-xl border border-slate-200 bg-white p-4 hover:border-[#377CF3]"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{stat.label}</p>
            <p className="mt-2 font-display text-2xl font-bold text-slate-900">{stat.value}</p>
          </Link>
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-display text-lg font-semibold text-slate-900">Actions à réaliser</h2>
          <p className="mt-1 text-sm">
            <Link href="/admin/actions" className="font-medium text-[#377CF3] hover:underline">
              Voir la file complète
            </Link>
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href={LINKS.adminInvitations} className="text-[#377CF3] hover:underline">
                Invitations en attente
                {typeof pendingInvitesRes.count === 'number' ? ` (${pendingInvitesRes.count})` : ''}
              </Link>
            </li>
            <li>
              <Link href="/admin/apprenants?statut=jamais" className="text-[#377CF3] hover:underline">
                Apprenants jamais connectés ({neverConnectedProfiles.error ? '—' : neverConnected})
              </Link>
            </li>
            <li>
              <Link href="/admin/formations" className="text-[#377CF3] hover:underline">
                Formations en brouillon ({draftsRes.error ? '—' : (draftsRes.count ?? 0)})
              </Link>
            </li>
            <li>
              <Link href="/admin/satisfaction" className="text-[#377CF3] hover:underline">
                Satisfaction et évaluations
              </Link>
            </li>
          </ul>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-display text-lg font-semibold text-slate-900">Prochaines sessions</h2>
          {upcomingRows.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500">
              Aucune session listée. Si le module sessions n’est pas encore disponible, les tables correspondantes ne sont pas accessibles.
            </p>
          ) : (
            <ul className="mt-3 space-y-2">
              {upcomingRows.map((s) => (
                <li key={s.id}>
                  <Link href={`/admin/sessions/${s.id}`} className="flex justify-between text-sm hover:text-[#377CF3]">
                    <span>{s.name}</span>
                    <span className="text-slate-500">{s.starts_on ?? s.status}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
