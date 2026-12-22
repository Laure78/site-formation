import Link from 'next/link';
import { ApprenantShell } from '@/components/espace-apprenant/ApprenantShell';
import { requireLearnerContext } from '@/lib/espace-apprenant-context';
import { getLearnerOperationalSessions } from '@/lib/espace-apprenant-session';
import { SESSION_STATUS_LABELS } from '@/lib/training-ops/constants';
import type { TrainingSessionStatus } from '@/lib/training-ops/types';

export default async function MesFormationsPage() {
  const ctx = await requireLearnerContext('/espace-apprenant/mes-formations');
  const sessions = await getLearnerOperationalSessions(ctx.user.email);

  return (
    <ApprenantShell
      firstName={ctx.firstName}
      email={ctx.user.email}
      courses={ctx.formations.map((f) => ({ slug: f.slug, title: f.title })).filter((c) => c.slug)}
    >
      <div className="mx-auto max-w-4xl space-y-6">
        <h1 className="font-display text-xl font-bold text-slate-900">Mes formations</h1>
        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-display text-lg font-semibold">Sessions</h2>
          {sessions.length === 0 ? (
            <p className="mt-2 text-sm text-slate-500">Aucune session opérationnelle associée à votre compte.</p>
          ) : (
            <ul className="mt-3 space-y-3 text-sm">
              {sessions.map((s) => (
                <li key={s.sessionId} className="rounded-lg border border-slate-100 p-3">
                  <p className="font-medium text-slate-900">{s.name}</p>
                  <p className="text-xs text-slate-500">
                    {SESSION_STATUS_LABELS[s.status as TrainingSessionStatus] ?? s.status}
                  </p>
                  <p className="text-slate-600">
                    {s.startsOn ?? 'Date à confirmer'}
                    {s.scheduleText ? ` · ${s.scheduleText}` : ''}
                    {s.location ? ` · ${s.location}` : ''}
                    {s.trainerName ? ` · ${s.trainerName}` : ''}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-display text-lg font-semibold">Parcours en ligne de consultation</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {ctx.formations.map((f) => (
              <li key={f.courseId}>
                <Link href={`/espace-apprenant/cours/${f.slug}`} className="font-medium text-[#377CF3] hover:underline">
                  {f.title}
                </Link>
                <span className="text-slate-500"> · {f.progressPercent ?? 0} %</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </ApprenantShell>
  );
}
