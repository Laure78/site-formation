import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireAdminAccess } from '@/lib/admin-access';
import { FormateursAdminSubnav } from '@/components/admin/formateurs/FormateursAdminSubnav';
import { TrainerAdminPanel } from '@/components/admin/formateurs/TrainerAdminPanel';
import { TrainerGrantsPanel } from '@/components/admin/formateurs/TrainerGrantsPanel';
import { CompetencyEvaluationForm } from '@/components/admin/formateurs/CompetencyEvaluationForm';
import { SubcontractorControlForm } from '@/components/admin/formateurs/SubcontractorControlForm';
import {
  fetchCompetencyEvaluationsForTrainer,
  fetchLatestSubcontractorControl,
} from '@/lib/extranet-formateurs/queries-phase3';
import { fetchTrainerById, fetchTrainerDocuments } from '@/lib/extranet-formateurs/queries';
import {
  fetchMissionsForTrainer,
  fetchProgramsForAdmin,
  fetchResourcesForAdmin,
} from '@/lib/extranet-formateurs/queries-phase2';
import { createAdminClient } from '@/lib/supabase/admin';
import { LINKS } from '@/lib/internal-links';

const TRAINER_TABS = [
  { id: 'infos', label: 'Informations' },
  { id: 'coordonnees', label: 'Coordonnées' },
  { id: 'competences', label: 'Compétences' },
  { id: 'formations', label: 'Formations autorisées' },
  { id: 'planning', label: 'Planning' },
  { id: 'disponibilites', label: 'Disponibilités' },
  { id: 'interventions', label: 'Interventions' },
  { id: 'documents', label: 'Documents' },
  { id: 'acces', label: 'Accès' },
  { id: 'historique', label: 'Historique' },
] as const;

export default async function AdminFormateurDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ tab?: string }>;
}) {
  const access = await requireAdminAccess();
  if (!access.ok) return null;

  const { id } = await params;
  const { tab: tabRaw } = await searchParams;
  const tab = TRAINER_TABS.some((t) => t.id === tabRaw) ? tabRaw : 'infos';
  const trainer = await fetchTrainerById(id);
  if (!trainer) notFound();

  const docs = await fetchTrainerDocuments(trainer.id);
  const [programs, resources, compEvals, subcontractControl] = await Promise.all([
    fetchProgramsForAdmin(),
    fetchResourcesForAdmin(),
    fetchCompetencyEvaluationsForTrainer(trainer.id),
    fetchLatestSubcontractorControl(trainer.id),
  ]);
  const admin = createAdminClient();
  const { data: programGrants } = await admin
    .from('extranet_trainer_program_grants')
    .select('program_id')
    .eq('trainer_id', trainer.id);
  const { data: resourceGrants } = await admin
    .from('extranet_trainer_resource_grants')
    .select('resource_id')
    .eq('trainer_id', trainer.id);
  const missions = tab === 'planning' || tab === 'interventions' || tab === 'historique'
    ? await fetchMissionsForTrainer(trainer.id)
    : [];
  const { data: availabilities } =
    tab === 'disponibilites'
      ? await admin
          .from('extranet_trainer_availabilities')
          .select('id, weekday, start_time, end_time, notes')
          .eq('trainer_id', trainer.id)
          .order('weekday')
      : { data: [] as { id: string; weekday: number; start_time: string; end_time: string; notes: string | null }[] };

  return (
    <div className="space-y-6 p-6 lg:p-8">
      <FormateursAdminSubnav activePath={LINKS.adminFormateurs} />
      <Link href={LINKS.adminFormateurs} className="text-sm font-medium text-[#377CF3] hover:underline">
        ← Retour à la liste
      </Link>
      <header>
        <h1 className="font-display text-2xl font-bold text-slate-900">
          {[trainer.first_name, trainer.last_name].filter(Boolean).join(' ') || trainer.email}
        </h1>
        <p className="mt-1 text-sm text-slate-600">{trainer.email}</p>
        <div className="mt-3 flex flex-wrap gap-3">
          <a
            href={`/api/admin/formateurs/export/${trainer.id}?format=json`}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-[#377CF3] hover:bg-slate-50"
          >
            Export audit JSON
          </a>
          <a
            href={`/api/admin/formateurs/export/${trainer.id}?format=zip`}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-[#377CF3] hover:bg-slate-50"
          >
            Export audit ZIP
          </a>
        </div>
      </header>
      <nav className="flex flex-wrap gap-1 border-b border-slate-200 pb-px" aria-label="Onglets fiche formateur">
        {TRAINER_TABS.map((t) => (
          <Link
            key={t.id}
            href={`?tab=${t.id}`}
            className={`rounded-t-lg px-3 py-2 text-sm font-medium ${
              tab === t.id
                ? 'border border-b-white border-slate-200 bg-white text-[#377CF3]'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.label}
          </Link>
        ))}
      </nav>
      {tab === 'infos' || tab === 'coordonnees' || tab === 'documents' || tab === 'acces' ? (
        <TrainerAdminPanel trainer={trainer} documents={docs} />
      ) : null}
      {tab === 'planning' || tab === 'interventions' ? (
        <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
          {missions.length === 0 ? (
            <li className="px-4 py-8 text-center text-sm text-slate-500">Aucune intervention.</li>
          ) : (
            missions.map((m) => (
              <li key={m.id} className="px-4 py-3 text-sm">
                <p className="font-medium text-slate-900">{m.title}</p>
                <p className="text-slate-500">
                  {m.starts_on}
                  {m.schedule_text ? ` · ${m.schedule_text}` : ''} · {m.status}
                </p>
              </li>
            ))
          )}
        </ul>
      ) : null}
      {tab === 'disponibilites' ? (
        <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
          {(availabilities ?? []).length === 0 ? (
            <li className="px-4 py-8 text-center text-sm text-slate-500">Aucune disponibilité saisie.</li>
          ) : (
            (availabilities ?? []).map((row) => (
              <li key={row.id} className="px-4 py-3 text-sm">
                Jour {row.weekday} · {String(row.start_time).slice(0, 5)} – {String(row.end_time).slice(0, 5)}
                {row.notes ? ` · ${row.notes}` : ''}
              </li>
            ))
          )}
        </ul>
      ) : null}
      {tab === 'historique' ? (
        <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
          {missions.map((m) => (
            <li key={m.id} className="px-4 py-3 text-sm">
              {m.title} · {m.status} · {m.starts_on}
            </li>
          ))}
        </ul>
      ) : null}
      {tab === 'competences' ? (
        <>
          <CompetencyEvaluationForm trainerId={trainer.id} history={compEvals} />
          <SubcontractorControlForm trainerId={trainer.id} latest={subcontractControl} />
        </>
      ) : null}
      {tab === 'formations' ? (
        <TrainerGrantsPanel
          trainerId={trainer.id}
          programs={programs}
          resources={resources}
          grantedProgramIds={(programGrants ?? []).map((g) => g.program_id)}
          grantedResourceIds={(resourceGrants ?? []).map((g) => g.resource_id)}
        />
      ) : null}
    </div>
  );
}
