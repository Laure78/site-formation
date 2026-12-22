import Link from 'next/link';
import { requireExtranetTrainerAccess } from '@/lib/extranet-formateurs/access';
import { fetchMissionsListForTrainer } from '@/lib/extranet-formateurs/queries-phase2';
import { LINKS } from '@/lib/internal-links';

export default async function EspaceFormateursAccueilPage() {
  const access = await requireExtranetTrainerAccess();
  if (!access.ok) return null;

  const firstName = access.trainer.first_name?.trim() || 'formateur';
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(new Date());
  const missions = await fetchMissionsListForTrainer(access.trainer.id).catch(() => []);
  const todayMissions = missions.filter((m) => {
    const end = m.ends_on ?? m.starts_on;
    return m.starts_on <= today && end >= today && !['cancelled', 'draft'].includes(m.status);
  });
  const upcoming = missions
    .filter((m) => (m.ends_on ?? m.starts_on) >= today && !['completed', 'cancelled', 'draft'].includes(m.status))
    .sort((a, b) => a.starts_on.localeCompare(b.starts_on));
  const next = upcoming[0] ?? null;
  const pendingReports = missions.filter(
    (m) => ['completed', 'in_progress'].includes(m.status) && !m.trainer_report
  );

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-2xl font-bold text-slate-900">Bonjour {firstName}</h1>
        <p className="mt-1 text-sm text-slate-600">Vos interventions, documents et bilans.</p>
      </header>

      <div className="flex flex-wrap gap-2">
        {next ? (
          <Link
            href={`${LINKS.espaceFormateursInterventions}/${next.id}`}
            className="rounded-xl bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white"
          >
            Préparer ma formation
          </Link>
        ) : null}
        {todayMissions[0] ? (
          <Link
            href={`${LINKS.espaceFormateursInterventions}/${todayMissions[0].id}/animation`}
            className="rounded-xl bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white"
          >
            Ouvrir ma session
          </Link>
        ) : null}
        {todayMissions[0] ? (
          <Link
            href={`${LINKS.espaceFormateursInterventions}/${todayMissions[0].id}/animation`}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium"
          >
            Gérer les présences
          </Link>
        ) : null}
        <Link
          href={LINKS.espaceFormateursSupports}
          className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium"
        >
          Accéder aux supports
        </Link>
        <Link
          href="/espace-formateurs/bilans"
          className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium"
        >
          Compléter mon bilan
        </Link>
        <Link
          href={LINKS.espaceFormateursDocuments}
          className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium"
        >
          Mes documents
        </Link>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="font-display text-lg font-semibold text-slate-900">Ma prochaine intervention</h2>
        {next ? (
          <p className="mt-2 text-sm">
            <Link
              href={`${LINKS.espaceFormateursInterventions}/${next.id}`}
              className="font-medium text-[#377CF3] hover:underline"
            >
              {next.title}
            </Link>
            <span className="text-slate-500">
              {' '}
              · {next.starts_on}
              {next.location_city ? ` · ${next.location_city}` : ''}
            </span>
          </p>
        ) : (
          <p className="mt-2 text-sm text-slate-500">Aucune intervention à venir.</p>
        )}
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="font-display text-lg font-semibold text-slate-900">Mes sessions du jour</h2>
        {todayMissions.length === 0 ? (
          <p className="mt-2 text-sm text-slate-500">Aucune session aujourd’hui.</p>
        ) : (
          <ul className="mt-2 space-y-2 text-sm">
            {todayMissions.map((m) => (
              <li key={m.id}>
                <Link
                  href={`${LINKS.espaceFormateursInterventions}/${m.id}`}
                  className="font-medium text-[#377CF3] hover:underline"
                >
                  {m.title}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="font-display text-lg font-semibold text-slate-900">Bilans en attente</h2>
        {pendingReports.length === 0 ? (
          <p className="mt-2 text-sm text-slate-500">Aucun bilan en attente.</p>
        ) : (
          <ul className="mt-2 space-y-2 text-sm">
            {pendingReports.map((m) => (
              <li key={m.id}>
                <Link
                  href={`${LINKS.espaceFormateursInterventions}/${m.id}`}
                  className="font-medium text-[#377CF3] hover:underline"
                >
                  Compléter le bilan — {m.title}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
