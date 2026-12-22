import Link from 'next/link';
import { ApprenantShell } from '@/components/espace-apprenant/ApprenantShell';
import { requireLearnerContext } from '@/lib/espace-apprenant-context';

export default async function ApprenantExercicesPage() {
  const ctx = await requireLearnerContext('/espace-apprenant/exercices');
  return (
    <ApprenantShell
      firstName={ctx.firstName}
      email={ctx.user.email}
      courses={ctx.formations.map((f) => ({ slug: f.slug, title: f.title })).filter((c) => c.slug)}
    >
      <div className="mx-auto max-w-3xl space-y-4">
        <h1 className="font-display text-xl font-bold text-slate-900">Mes exercices</h1>
        <p className="text-sm text-slate-600">
          Les exercices se trouvent dans le parcours de chaque formation. La consultation seule ne
          vaut pas validation.
        </p>
        <ul className="space-y-2 rounded-xl border border-slate-200 bg-white p-5 text-sm">
          {ctx.formations.length === 0 ? (
            <li className="text-slate-500">Aucune formation inscrite.</li>
          ) : (
            ctx.formations.map((f) => (
              <li key={f.courseId}>
                <Link href={`/espace-apprenant/cours/${f.slug}`} className="font-medium text-[#377CF3] hover:underline">
                  Ouvrir les exercices — {f.title}
                </Link>
              </li>
            ))
          )}
        </ul>
      </div>
    </ApprenantShell>
  );
}
