import { ApprenantShell } from '@/components/espace-apprenant/ApprenantShell';
import { requireLearnerContext } from '@/lib/espace-apprenant-context';
import { updateLearnerProfileAction } from '@/app/espace-apprenant/actions';

export default async function ApprenantProfilPage() {
  const ctx = await requireLearnerContext('/espace-apprenant/profil');
  return (
    <ApprenantShell
      firstName={ctx.firstName}
      email={ctx.user.email}
      courses={ctx.formations.map((f) => ({ slug: f.slug, title: f.title })).filter((c) => c.slug)}
    >
      <div className="mx-auto max-w-xl">
        <h1 className="font-display text-xl font-bold text-slate-900">Mon profil</h1>
        <form action={updateLearnerProfileAction} className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-white p-5">
          <label className="block text-sm">
            Nom affiché
            <input
              name="fullName"
              defaultValue={ctx.profile?.full_name ?? ''}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
            />
          </label>
          <p className="text-sm text-slate-500">E-mail : {ctx.user.email}</p>
          <button type="submit" className="rounded-xl bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white">
            Enregistrer
          </button>
        </form>
      </div>
    </ApprenantShell>
  );
}
