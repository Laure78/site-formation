import Link from 'next/link';
import { requireExtranetTrainerAccess } from '@/lib/extranet-formateurs/access';
import { fetchMissionsListForTrainer } from '@/lib/extranet-formateurs/queries-phase2';
import { LINKS } from '@/lib/internal-links';
import { MISSION_STATUS_LABELS } from '@/lib/extranet-formateurs/phase2-types';

export default async function EspaceFormateursAgendaPage() {
  const access = await requireExtranetTrainerAccess();
  if (!access.ok) return null;
  const missions = await fetchMissionsListForTrainer(access.trainer.id).catch(() => []);
  const grouped = new Map<string, typeof missions>();
  for (const mission of missions) {
    const key = mission.starts_on;
    const list = grouped.get(key) ?? [];
    list.push(mission);
    grouped.set(key, list);
  }
  const days = [...grouped.entries()].sort(([a], [b]) => a.localeCompare(b));

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-2xl font-bold text-slate-900">Planning</h1>
        <p className="mt-1 text-sm text-slate-600">Vos interventions classées par date.</p>
      </header>
      {days.length === 0 ? (
        <p className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
          Aucune intervention planifiée.
        </p>
      ) : (
        days.map(([day, rows]) => (
          <section key={day} className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-display text-lg font-semibold text-slate-900">
              {new Date(day).toLocaleDateString('fr-FR', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {rows.map((m) => (
                <li key={m.id}>
                  <Link
                    href={`${LINKS.espaceFormateursInterventions}/${m.id}`}
                    className="font-medium text-[#377CF3] hover:underline"
                  >
                    {m.title}
                  </Link>
                  <span className="text-slate-500">
                    {' '}
                    · {m.schedule_text ?? 'Horaires à confirmer'} · {MISSION_STATUS_LABELS[m.status]}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
