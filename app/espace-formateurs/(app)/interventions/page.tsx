import Link from 'next/link';
import { requireExtranetTrainerAccess } from '@/lib/extranet-formateurs/access';
import { computeCompleteness } from '@/lib/extranet-formateurs/completeness';
import {
  fetchCharterAcceptance,
  fetchCurrentCharter,
  fetchTrainerDocuments,
} from '@/lib/extranet-formateurs/queries';
import {
  fetchMissionsListForTrainer,
  type MissionListItem,
} from '@/lib/extranet-formateurs/queries-phase2';
import { DossierStatusBanner } from '@/components/espace-formateurs/DossierStatusBanner';
import { LINKS } from '@/lib/internal-links';

const focusRing =
  'outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#377CF3]';

function isUpcoming(m: MissionListItem, today: string): boolean {
  const end = m.ends_on ?? m.starts_on;
  return end >= today && !['completed', 'cancelled', 'draft'].includes(m.status);
}

function formatDateRange(m: MissionListItem): string {
  const start = new Date(m.starts_on).toLocaleDateString('fr-FR');
  if (m.ends_on && m.ends_on !== m.starts_on) {
    return `${start} → ${new Date(m.ends_on).toLocaleDateString('fr-FR')}`;
  }
  return start;
}

function locationLabel(m: MissionListItem): string {
  const parts = [m.location_name, m.location_city, m.location_address].filter(Boolean);
  return parts.length ? parts.join(' · ') : 'Lieu à confirmer';
}

function MissionCard({ m }: { m: MissionListItem }) {
  return (
    <li>
      <Link
        href={`${LINKS.espaceFormateursInterventions}/${m.id}`}
        className={`block rounded-[12px] border border-[#E5E5E5] bg-white p-5 shadow-sm transition-colors hover:border-[#377CF3]/50 ${focusRing}`}
      >
        <p className="font-semibold text-slate-900">{m.title}</p>
        <dl className="mt-3 grid gap-1.5 text-sm text-slate-600 sm:grid-cols-2">
          <div>
            <dt className="sr-only">Date</dt>
            <dd>{formatDateRange(m)}</dd>
          </div>
          <div>
            <dt className="sr-only">Client</dt>
            <dd>{m.client_company_name ?? 'Client OFC'}</dd>
          </div>
          <div>
            <dt className="sr-only">Lieu</dt>
            <dd>{locationLabel(m)}</dd>
          </div>
          <div>
            <dt className="sr-only">Horaires</dt>
            <dd>{m.schedule_text?.trim() || (m.duration_hours ? `${m.duration_hours} h` : 'Horaires à confirmer')}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="sr-only">Programme</dt>
            <dd>{m.program_title ?? 'Programme associé'}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="sr-only">Supports</dt>
            <dd>
              {m.linked_resources_count > 0
                ? `${m.linked_resources_count} support${m.linked_resources_count > 1 ? 's' : ''} lié${m.linked_resources_count > 1 ? 's' : ''}`
                : 'Aucun support lié pour le moment'}
            </dd>
          </div>
        </dl>
      </Link>
    </li>
  );
}

export default async function EspaceFormateursInterventionsPage() {
  const access = await requireExtranetTrainerAccess();
  if (!access.ok) return null;

  const { trainer } = access;
  const [missions, docs, charter] = await Promise.all([
    fetchMissionsListForTrainer(trainer.id),
    fetchTrainerDocuments(trainer.id),
    fetchCurrentCharter(),
  ]);

  const acceptance =
    charter != null ? await fetchCharterAcceptance(trainer.id, charter.id) : null;
  const completeness = computeCompleteness(trainer, docs, Boolean(acceptance));

  const today = new Date().toISOString().slice(0, 10);
  const upcoming = missions.filter((m) => isUpcoming(m, today));
  const past = missions.filter((m) => !isUpcoming(m, today)).reverse();

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">Mes interventions</h1>
        <p className="mt-2 text-sm text-slate-600">
          Sessions qui vous sont confiées par OFC — présentiel Île-de-France.
        </p>
      </header>

      <DossierStatusBanner completeness={completeness} charterAccepted={Boolean(acceptance)} />

      {missions.length === 0 ? (
        <p className="rounded-[12px] border border-dashed border-[#D0D0D0] bg-white p-8 text-center text-sm leading-relaxed text-slate-600 shadow-sm">
          Aucune intervention planifiée pour le moment. L&apos;équipe OFC vous contactera dès
          qu&apos;une session vous est confiée.
        </p>
      ) : (
        <>
          <section aria-labelledby="interventions-a-venir">
            <h2 id="interventions-a-venir" className="text-lg font-bold text-slate-900">
              À venir
            </h2>
            {upcoming.length === 0 ? (
              <p className="mt-3 text-sm text-slate-600">Aucune intervention à venir.</p>
            ) : (
              <ul className="mt-4 space-y-3">
                {upcoming.map((m) => (
                  <MissionCard key={m.id} m={m} />
                ))}
              </ul>
            )}
          </section>

          <section aria-labelledby="interventions-passees">
            <h2 id="interventions-passees" className="text-lg font-bold text-slate-900">
              Passées
            </h2>
            {past.length === 0 ? (
              <p className="mt-3 text-sm text-slate-600">Aucune intervention passée.</p>
            ) : (
              <ul className="mt-4 space-y-3">
                {past.map((m) => (
                  <MissionCard key={m.id} m={m} />
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </div>
  );
}
