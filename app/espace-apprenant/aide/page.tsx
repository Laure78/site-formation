import { ApprenantShell } from '@/components/espace-apprenant/ApprenantShell';
import { requireLearnerContext } from '@/lib/espace-apprenant-context';
import { CONTACT } from '@/lib/constants';

export default async function ApprenantAidePage() {
  const ctx = await requireLearnerContext('/espace-apprenant/aide');
  return (
    <ApprenantShell
      firstName={ctx.firstName}
      email={ctx.user.email}
      courses={ctx.formations.map((f) => ({ slug: f.slug, title: f.title })).filter((c) => c.slug)}
    >
      <div className="mx-auto max-w-3xl space-y-4">
        <h1 className="font-display text-xl font-bold text-slate-900">Aide</h1>
        <p className="text-sm text-slate-600">
          Pour un accès, un document ou une question sur votre formation, contactez l’organisme.
        </p>
        <ul className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-700">
          <li>E-mail : {CONTACT.email}</li>
          <li className="mt-2">Téléphone : {CONTACT.phoneDisplay}</li>
        </ul>
      </div>
    </ApprenantShell>
  );
}
