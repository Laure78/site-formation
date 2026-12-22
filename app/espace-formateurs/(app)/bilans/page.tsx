import Link from 'next/link';
import { requireExtranetTrainerAccess } from '@/lib/extranet-formateurs/access';
import { fetchMissionsForTrainer } from '@/lib/extranet-formateurs/queries-phase2';
import { LINKS } from '@/lib/internal-links';

export default async function EspaceFormateursBilansPage() {
  const access = await requireExtranetTrainerAccess();
  if (!access.ok) return null;
  const missions = await fetchMissionsForTrainer(access.trainer.id);
  const pending = missions.filter(
    (m) => ['completed', 'in_progress'].includes(m.status) && !m.trainer_report
  );
  const done = missions.filter((m) => Boolean(m.trainer_report));

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-2xl font-bold text-slate-900">Mes bilans</h1>
        <p className="mt-1 text-sm text-slate-600">
          Un bilan transmis est consultable dans la fiche session. Un brouillon reste modifiable.
        </p>
      </header>
      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="font-display text-lg font-semibold">En attente</h2>
        {pending.length === 0 ? (
          <p className="mt-2 text-sm text-slate-500">Aucun bilan en attente.</p>
        ) : (
          <ul className="mt-3 space-y-2 text-sm">
            {pending.map((m) => (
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
      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="font-display text-lg font-semibold">Transmis ou enregistrés</h2>
        {done.length === 0 ? (
          <p className="mt-2 text-sm text-slate-500">Aucun bilan enregistré.</p>
        ) : (
          <ul className="mt-3 space-y-2 text-sm">
            {done.map((m) => (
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
      <p className="text-sm">
        <Link href={LINKS.espaceFormateursQualite} className="font-medium text-[#377CF3] hover:underline">
          Retours qualité et évaluations de compétences
        </Link>
      </p>
    </div>
  );
}
