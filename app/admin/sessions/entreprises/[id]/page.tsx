import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LINKS } from '@/lib/internal-links';
import { getTrainingCompany } from '@/lib/training-ops/companies';
import { createAdminClient } from '@/lib/supabase/admin';
import { SESSION_STATUS_LABELS } from '@/lib/training-ops/constants';
import type { TrainingSessionStatus } from '@/lib/training-ops/types';
import { updateCompanyAction } from '../../actions';

export default async function EntrepriseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let company: Awaited<ReturnType<typeof getTrainingCompany>> = null;
  try {
    company = await getTrainingCompany(id);
  } catch {
    company = null;
  }
  if (!company) notFound();

  const supabase = createAdminClient();
  const [{ data: people }, { data: sessions }] = await Promise.all([
    supabase
      .from('training_people')
      .select('id, first_name, last_name, email, job_title')
      .eq('company_id', id)
      .order('last_name'),
    supabase
      .from('training_sessions')
      .select('id, name, reference, starts_on, status')
      .eq('company_id', id)
      .order('starts_on', { ascending: false }),
  ]);

  const today = new Date().toISOString().slice(0, 10);
  const upcoming = (sessions ?? []).filter(
    (s) => s.status !== 'annulee' && s.status !== 'cloturee' && (!s.starts_on || s.starts_on >= today)
  );
  const past = (sessions ?? []).filter((s) => !upcoming.includes(s));

  return (
    <div className="p-4 md:p-8">
      <Link href={LINKS.adminSessionsEntreprises} className="text-sm font-medium text-[#377CF3]">
        ← Entreprises clientes
      </Link>
      <h1 className="mt-4 font-display text-2xl font-bold text-slate-900">{company.name}</h1>
      <p className="mt-1 text-sm text-slate-600">
        Fiche client formation — les données d’une entreprise ne sont pas exposées aux autres clients.
      </p>

      <form action={updateCompanyAction} className="mt-6 grid max-w-2xl gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-2">
        <input type="hidden" name="companyId" value={company.id} />
        <label className="block text-sm sm:col-span-2">
          Raison sociale
          <input name="name" required defaultValue={company.name} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
        </label>
        <label className="block text-sm">
          SIRET
          <input name="siret" defaultValue={company.siret ?? ''} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
        </label>
        <label className="block text-sm">
          Ville
          <input name="city" defaultValue={company.city ?? ''} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
        </label>
        <label className="block text-sm">
          Contact
          <input name="contactName" defaultValue={company.contact_name ?? ''} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
        </label>
        <label className="block text-sm">
          E-mail
          <input name="contactEmail" type="email" defaultValue={company.contact_email ?? ''} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
        </label>
        <label className="block text-sm sm:col-span-2">
          Téléphone
          <input name="contactPhone" defaultValue={company.contact_phone ?? ''} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
        </label>
        <label className="block text-sm sm:col-span-2">
          Notes
          <textarea name="notes" rows={3} defaultValue={company.notes ?? ''} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
        </label>
        <button type="submit" className="rounded-xl bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white sm:col-span-2">
          Enregistrer
        </button>
      </form>

      <section className="mt-8">
        <h2 className="font-display text-lg font-semibold text-slate-900">Participants</h2>
        <ul className="mt-3 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
          {(people ?? []).map((p) => (
            <li key={p.id} className="px-4 py-3 text-sm">
              <p className="font-medium text-slate-900">
                {p.first_name} {p.last_name}
              </p>
              <p className="text-slate-500">
                {[p.email, p.job_title].filter(Boolean).join(' · ')}
              </p>
            </li>
          ))}
          {(people ?? []).length === 0 ? (
            <li className="px-4 py-6 text-center text-sm text-slate-500">Aucun participant rattaché</li>
          ) : null}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-lg font-semibold text-slate-900">Sessions programmées</h2>
        <SessionList rows={upcoming} />
      </section>
      <section className="mt-8">
        <h2 className="font-display text-lg font-semibold text-slate-900">Sessions passées</h2>
        <SessionList rows={past} />
      </section>
    </div>
  );
}

function SessionList({
  rows,
}: {
  rows: { id: string; name: string; reference: string; starts_on: string | null; status: string }[];
}) {
  if (rows.length === 0) {
    return <p className="mt-3 text-sm text-slate-500">Aucune session.</p>;
  }
  return (
    <ul className="mt-3 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
      {rows.map((s) => (
        <li key={s.id} className="px-4 py-3 text-sm">
          <Link href={`${LINKS.adminSessions}/${s.id}`} className="font-medium text-[#377CF3] hover:underline">
            {s.name}
          </Link>
          <p className="text-slate-500">
            {s.reference} · {s.starts_on ?? 'date à fixer'} ·{' '}
            {SESSION_STATUS_LABELS[s.status as TrainingSessionStatus] ?? s.status}
          </p>
        </li>
      ))}
    </ul>
  );
}
