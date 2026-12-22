import Link from 'next/link';
import { notFound } from 'next/navigation';
import { adminSessionAttestationPath, LINKS } from '@/lib/internal-links';
import { listSessionActivity } from '@/lib/training-ops/activity';
import {
  ATTENDANCE_STATUS_LABELS,
  CHECKLIST_STATUS_LABELS,
  DOCUMENT_CATEGORY_LABELS,
  MODALITY_LABELS,
  SESSION_STATUS_LABELS,
  SESSION_STATUS_TONES,
  SESSION_TABS,
} from '@/lib/training-ops/constants';
import { allowedSessionStatusTargets } from '@/lib/training-ops/status-transitions';
import type { TrainingSessionStatus } from '@/lib/training-ops/types';
import {
  buildSessionProgress,
  refreshSessionChecklist,
} from '@/lib/training-ops/checklist';
import { listSessionParticipants } from '@/lib/training-ops/participants';
import { getTrainingSession } from '@/lib/training-ops/sessions';
import { listTrainingCompanies } from '@/lib/training-ops/companies';
import { createAdminClient } from '@/lib/supabase/admin';
import type { SessionTabId } from '@/lib/training-ops/types';
import {
  addAttendanceAction,
  addParticipantAction,
  closeSessionAction,
  duplicateSessionAction,
  generateCertificatesAction,
  generateConvocationsAction,
  removeParticipantAction,
  restoreSupportAction,
  saveTrainerReportAction,
  setAttendanceStatusAction,
  setEvaluationStatusAction,
  updateSessionFieldsAction,
  updateSessionStatusAction,
  updateSessionTrainerAction,
  updateSupportAction,
  uploadSessionDocumentAction,
  downloadSessionDocumentAction,
  importSessionParticipantsAction,
} from '../actions';
import { SessionSatisfactionPanel } from '@/components/admin/satisfaction/SessionSatisfactionPanel';
import {
  InviteAllParticipantsButton,
  ParticipantInviteButton,
} from '@/components/admin/sessions/ParticipantInviteControls';

const TONE: Record<string, string> = {
  slate: 'bg-slate-100 text-slate-700',
  amber: 'bg-amber-100 text-amber-800',
  blue: 'bg-blue-100 text-blue-800',
  emerald: 'bg-emerald-100 text-emerald-800',
  violet: 'bg-violet-100 text-violet-800',
  red: 'bg-red-100 text-red-800',
};

const PROGRESS_TONE: Record<string, string> = {
  a_faire: 'border-slate-200 bg-slate-50 text-slate-700',
  en_attente: 'border-amber-200 bg-amber-50 text-amber-900',
  incomplet: 'border-orange-200 bg-orange-50 text-orange-900',
  complet: 'border-emerald-200 bg-emerald-50 text-emerald-900',
  non_applicable: 'border-slate-100 bg-white text-slate-400',
};

export default async function SessionDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { id } = await params;
  const sp = await searchParams;
  const tabRaw = typeof sp.tab === 'string' ? sp.tab : 'overview';
  const tabAliases: Record<string, SessionTabId> = {
    pratique: 'planning',
    ressources: 'supports',
    presences: 'emargements',
  };
  const tab = (tabAliases[tabRaw] ?? tabRaw) as SessionTabId;

  let session: Awaited<ReturnType<typeof getTrainingSession>> = null;
  try {
    session = await getTrainingSession(id);
  } catch {
    session = null;
  }
  if (!session) notFound();

  const program = session.program as {
    title: string;
    catalogue_code: string | null;
    default_duration_hours: number | null;
  };
  const company = session.company as { name: string } | null;

  await refreshSessionChecklist(id).catch(() => null);
  const progress = await buildSessionProgress(id).catch(() => []);
  const participants = await listSessionParticipants(id).catch(() => []);
  const activity = await listSessionActivity(id).catch(() => []);
  const companies = await listTrainingCompanies().catch(() => []);

  const supabase = createAdminClient();
  const [
    { data: resources },
    { data: documents },
    { data: sheets },
    { data: certificates },
    { data: report },
    { data: checklist },
    { data: trainers },
    { data: evaluations },
  ] = await Promise.all([
    supabase
      .from('training_session_resources')
      .select('*')
      .eq('session_id', id)
      .order('sort_order'),
    supabase
      .from('training_session_documents')
      .select('*')
      .eq('session_id', id)
      .order('created_at', { ascending: false }),
    supabase
      .from('training_attendance_sheets')
      .select('*, rows:training_attendance_rows(id, participant_id, status)')
      .eq('session_id', id)
      .order('sheet_date'),
    supabase
      .from('training_session_certificates')
      .select('*, participant:training_session_participants(person:training_people(first_name, last_name))')
      .eq('session_id', id),
    supabase.from('training_trainer_reports').select('*').eq('session_id', id).maybeSingle(),
    supabase
      .from('training_session_checklist_items')
      .select('*, definition:training_checklist_definitions(label, phase, sort_order, item_key)')
      .eq('session_id', id),
    supabase
      .from('profiles')
      .select('id, full_name, email, role')
      .in('role', ['admin', 'formateur']),
    supabase
      .from('training_session_evaluations')
      .select(
        'id, eval_type, status, score, received_at, participant:training_session_participants(person:training_people(first_name, last_name, email))'
      )
      .eq('session_id', id)
      .order('eval_type'),
  ]);

  const checklistSorted = [...(checklist ?? [])].sort((a, b) => {
    const da = Array.isArray(a.definition) ? a.definition[0] : a.definition;
    const db = Array.isArray(b.definition) ? b.definition[0] : b.definition;
    return (da?.sort_order ?? 0) - (db?.sort_order ?? 0);
  });

  const primaryCta =
    session.status === 'brouillon' || session.status === 'a_preparer'
      ? { href: `?tab=participants`, label: 'Continuer la préparation' }
      : session.status === 'terminee'
        ? { href: `?tab=suivi`, label: 'Préparer la clôture' }
        : null;

  return (
    <div className="p-4 md:p-8">
      <Link href={LINKS.adminSessions} className="text-sm font-medium text-[#377CF3]">
        ← Sessions de formation
      </Link>

      <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-sm font-semibold text-[#377CF3]">{session.reference}</p>
          <h1 className="mt-1 font-display text-2xl font-bold text-slate-900">{session.name}</h1>
          <p className="mt-1 text-sm text-slate-600">
            {program?.catalogue_code} — {program?.title}
            {company ? ` · ${company.name}` : ''}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
              TONE[SESSION_STATUS_TONES[session.status as keyof typeof SESSION_STATUS_TONES]] ??
              TONE.slate
            }`}
          >
            {SESSION_STATUS_LABELS[session.status as keyof typeof SESSION_STATUS_LABELS]}
          </span>
          {primaryCta ? (
            <Link
              href={primaryCta.href}
              className="inline-flex min-h-10 items-center rounded-xl bg-[#377CF3] px-4 text-sm font-semibold text-white"
            >
              {primaryCta.label}
            </Link>
          ) : null}
        </div>
      </div>

      <dl className="mt-6 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <dt className="text-xs font-semibold uppercase text-slate-500">Dates</dt>
          <dd className="mt-1 text-sm font-medium text-slate-900">
            {session.starts_on ?? '—'}
            {session.ends_on && session.ends_on !== session.starts_on
              ? ` → ${session.ends_on}`
              : ''}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase text-slate-500">Horaires</dt>
          <dd className="mt-1 text-sm font-medium text-slate-900">
            {session.schedule_text ?? '—'}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase text-slate-500">Durée</dt>
          <dd className="mt-1 text-sm font-medium text-slate-900">
            {session.duration_hours ? `${session.duration_hours} h` : '—'}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase text-slate-500">Lieu</dt>
          <dd className="mt-1 text-sm font-medium text-slate-900">
            {[session.location_address, session.location_city].filter(Boolean).join(', ') || '—'}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase text-slate-500">Formateur</dt>
          <dd className="mt-1 text-sm font-medium text-slate-900">
            {(trainers ?? []).find((t) => t.id === session.primary_trainer_id)?.full_name ||
              (trainers ?? []).find((t) => t.id === session.primary_trainer_id)?.email ||
              'Non affecté'}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase text-slate-500">Modalité</dt>
          <dd className="mt-1 text-sm font-medium text-slate-900">
            {MODALITY_LABELS[session.modality as keyof typeof MODALITY_LABELS]}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase text-slate-500">Participants</dt>
          <dd className="mt-1 text-sm font-medium text-slate-900">{participants.length}</dd>
        </div>
      </dl>

      <nav className="mt-6 flex gap-1 overflow-x-auto border-b border-slate-200 pb-px">
        {SESSION_TABS.map((t) => {
          const active = tab === t.id;
          return (
            <Link
              key={t.id}
              href={`?tab=${t.id}`}
              className={`shrink-0 rounded-t-lg px-3 py-2 text-sm font-medium ${
                active
                  ? 'border border-b-white border-slate-200 bg-white text-[#377CF3]'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.label}
            </Link>
          );
        })}
      </nav>

      <div className="rounded-b-2xl rounded-tr-2xl border border-t-0 border-slate-200 bg-white p-4 md:p-6">
        {tab === 'overview' ? (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900">Progression</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {progress.map((b) => {
                  const hrefByKey: Record<string, string> = {
                    participants: '?tab=participants',
                    supports: '?tab=supports',
                    convocations: '?tab=documents',
                    emargements: '?tab=emargements',
                    evaluations: '?tab=evaluations',
                    bilan: '?tab=bilan',
                    attestations: '?tab=attestations',
                  };
                  return (
                    <Link
                      key={b.key}
                      href={hrefByKey[b.key] ?? '?tab=suivi'}
                      className={`rounded-xl border px-4 py-3 ${PROGRESS_TONE[b.status] ?? PROGRESS_TONE.a_faire}`}
                    >
                      <p className="text-xs font-semibold uppercase tracking-wide">
                        {CHECKLIST_STATUS_LABELS[b.status]}
                      </p>
                      <p className="mt-1 font-semibold">{b.label}</p>
                      <p className="text-sm opacity-80">{b.detail}</p>
                    </Link>
                  );
                })}
              </div>
            </div>
            <form action={updateSessionStatusAction} className="flex flex-wrap items-end gap-3">
              <input type="hidden" name="sessionId" value={id} />
              <label className="text-sm">
                <span className="font-medium text-slate-700">Changer le statut</span>
                <select
                  name="status"
                  defaultValue={session.status}
                  className="mt-1 block rounded-lg border border-slate-200 px-3 py-2"
                >
                  {allowedSessionStatusTargets(session.status as TrainingSessionStatus).map((k) => (
                    <option key={k} value={k}>
                      {SESSION_STATUS_LABELS[k]}
                    </option>
                  ))}
                </select>
              </label>
              <button type="submit" className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
                Mettre à jour
              </button>
            </form>
            <form action={duplicateSessionAction} className="flex flex-wrap gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4">
              <input type="hidden" name="sessionId" value={id} />
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" name="keepCompany" value="1" /> Client
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" name="keepTrainer" value="1" /> Formateur
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" name="keepSupports" value="1" /> Supports personnalisés
              </label>
              <button type="submit" className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold">
                Dupliquer cette session
              </button>
            </form>
          </div>
        ) : null}

        {tab === 'participants' ? (
          <div className="space-y-6">
            <form action={addParticipantAction} className="grid gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 sm:grid-cols-3">
              <input type="hidden" name="sessionId" value={id} />
              <input type="hidden" name="companyId" value={session.company_id ?? ''} />
              <input name="firstName" required placeholder="Prénom *" className="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              <input name="lastName" required placeholder="Nom *" className="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              <input name="email" required type="email" placeholder="Email *" className="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              <input name="phone" placeholder="Téléphone" className="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              <input name="jobTitle" placeholder="Fonction" className="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              <input name="department" placeholder="Service" className="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              <button type="submit" className="rounded-xl bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white sm:col-span-3">
                Ajouter un participant
              </button>
            </form>
            <form action={importSessionParticipantsAction} className="space-y-2 rounded-xl border border-slate-100 bg-slate-50 p-4">
              <input type="hidden" name="sessionId" value={id} />
              <input type="hidden" name="companyId" value={session.company_id ?? ''} />
              <label className="block text-sm font-medium text-slate-700">
                Import CSV (prénom, nom, e-mail)
                <textarea
                  name="csv"
                  rows={4}
                  required
                  placeholder={'prenom,nom,email\nAlpha,01,alpha01@example.test'}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                />
              </label>
              <p className="text-xs text-slate-500">
                Un e-mail déjà connu réutilise la personne existante. Les lignes invalides sont journalisées.
              </p>
              <button type="submit" className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold">
                Importer les participants
              </button>
            </form>
            <div className="flex flex-wrap gap-2">
              <form action={generateConvocationsAction}>
                <input type="hidden" name="sessionId" value={id} />
                <button type="submit" className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold">
                  Générer les convocations
                </button>
              </form>
              <form action={generateCertificatesAction}>
                <input type="hidden" name="sessionId" value={id} />
                <button type="submit" className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold">
                  Générer toutes les attestations
                </button>
              </form>
            </div>
            <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200">
              {participants.map((p) => {
                const person = p.person as {
                  id: string;
                  first_name: string;
                  last_name: string;
                  email: string;
                };
                return (
                  <li key={p.id} className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="font-medium text-slate-900">
                        {person.first_name} {person.last_name}
                      </p>
                      <p className="text-sm text-slate-500">{person.email}</p>
                    </div>
                    <div className="flex flex-col items-stretch gap-2 sm:items-end">
                      <form action={removeParticipantAction}>
                        <input type="hidden" name="sessionId" value={id} />
                        <input type="hidden" name="participantId" value={p.id} />
                        <button type="submit" className="text-sm font-medium text-red-600">
                          Retirer
                        </button>
                      </form>
                    </div>
                  </li>
                );
              })}
              {participants.length === 0 ? (
                <li className="px-4 py-8 text-center text-sm text-slate-500">Aucun participant</li>
              ) : null}
            </ul>
          </div>
        ) : null}

        {tab === 'planning' ? (
          <form action={updateSessionFieldsAction} className="grid max-w-2xl gap-3 sm:grid-cols-2">
            <input type="hidden" name="sessionId" value={id} />
            <label className="block text-sm sm:col-span-2">
              Nom
              <input name="name" defaultValue={session.name} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
            </label>
            <label className="block text-sm">
              Début
              <input name="startsOn" type="date" defaultValue={session.starts_on ?? ''} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
            </label>
            <label className="block text-sm">
              Fin
              <input name="endsOn" type="date" defaultValue={session.ends_on ?? ''} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
            </label>
            <label className="block text-sm sm:col-span-2">
              Horaires
              <input name="scheduleText" defaultValue={session.schedule_text ?? ''} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
            </label>
            <label className="block text-sm">
              Durée (h)
              <input name="durationHours" type="number" step="0.5" defaultValue={session.duration_hours ?? ''} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
            </label>
            <label className="block text-sm">
              Jours
              <input name="daysCount" type="number" step="0.5" defaultValue={session.days_count ?? ''} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
            </label>
            <label className="block text-sm">
              Modalité
              <input type="hidden" name="modality" value="presentiel" />
              <p className="mt-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
                Présentiel
                {session.modality !== 'presentiel'
                  ? ` (valeur historique : ${MODALITY_LABELS[session.modality as keyof typeof MODALITY_LABELS]})`
                  : ''}
              </p>
            </label>
            <label className="block text-sm">
              Client
              <select name="companyId" defaultValue={session.company_id ?? ''} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2">
                <option value="">—</option>
                {companies.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </label>
            <label className="block text-sm sm:col-span-2">
              Formateur
              <select name="primaryTrainerId" defaultValue={session.primary_trainer_id ?? ''} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2">
                <option value="">—</option>
                {(trainers ?? []).map((t) => (
                  <option key={t.id} value={t.id}>{t.full_name || t.email}</option>
                ))}
              </select>
            </label>
            <label className="block text-sm sm:col-span-2">
              Adresse
              <input name="locationAddress" defaultValue={session.location_address ?? ''} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
            </label>
            <label className="block text-sm">
              Ville
              <input name="locationCity" defaultValue={session.location_city ?? ''} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
            </label>
            <label className="block text-sm">
              Visio
              <input name="meetingUrl" defaultValue={session.meeting_url ?? ''} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
            </label>
            <label className="block text-sm">
              Max participants
              <input name="maxParticipants" type="number" defaultValue={session.max_participants ?? ''} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
            </label>
            <label className="block text-sm">
              Département (IDF)
              <select
                name="departmentCode"
                defaultValue={
                  (session as { department_code?: string | null }).department_code ?? ''
                }
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
              >
                <option value="">—</option>
                {['75', '77', '78', '91', '92', '93', '94', '95'].map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-2 text-sm sm:col-span-2">
              <input
                type="checkbox"
                name="listedOnCatalogue"
                value="1"
                defaultChecked={Boolean(
                  (session as { listed_on_catalogue?: boolean }).listed_on_catalogue,
                )}
              />
              <span className="font-medium text-slate-700">
                Publier sur /dates-et-lieux (session collective, statut « Confirmée »)
              </span>
            </label>
            <input type="hidden" name="companyContactName" value={session.company_contact_name ?? ''} />
            <input type="hidden" name="companyContactEmail" value={session.company_contact_email ?? ''} />
            <input type="hidden" name="companyContactPhone" value={session.company_contact_phone ?? ''} />
            <label className="block text-sm sm:col-span-2">
              Notes internes
              <textarea name="internalNotes" defaultValue={session.internal_notes ?? ''} rows={3} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
            </label>
            <button type="submit" className="rounded-xl bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white sm:col-span-2">
              Enregistrer
            </button>
          </form>
        ) : null}

        {tab === 'formateur' ? (
          <form action={updateSessionTrainerAction} className="grid max-w-xl gap-3">
            <input type="hidden" name="sessionId" value={id} />
            <p className="text-sm text-slate-600">
              Le formateur affecté voit la session dans son espace. Un remplacement retire l’accès de
              l’intervenant précédent, sous réserve des règles serveur.
            </p>
            <label className="block text-sm">
              Formateur principal
              <select
                name="primaryTrainerId"
                defaultValue={session.primary_trainer_id ?? ''}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
              >
                <option value="">Non affecté</option>
                {(trainers ?? []).map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.full_name || t.email}
                  </option>
                ))}
              </select>
            </label>
            <button type="submit" className="rounded-xl bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white">
              Enregistrer l’affectation
            </button>
          </form>
        ) : null}

        {tab === 'invitations' ? (
          <div className="space-y-4">
            <p className="text-sm text-slate-600">
              Un e-mail simulé n’est pas une preuve de livraison. Le statut réel apparaît dans le centre
              d’invitations.
            </p>
            <InviteAllParticipantsButton sessionId={id} />
            <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200">
              {participants.map((p) => {
                const person = p.person as {
                  id: string;
                  first_name: string;
                  last_name: string;
                  email: string;
                };
                return (
                  <li key={p.id} className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-medium text-slate-900">
                        {person.first_name} {person.last_name}
                      </p>
                      <p className="text-sm text-slate-500">{person.email}</p>
                    </div>
                    <ParticipantInviteButton sessionId={id} personId={person.id} email={person.email} />
                  </li>
                );
              })}
              {participants.length === 0 ? (
                <li className="px-4 py-8 text-center text-sm text-slate-500">Aucun participant à inviter</li>
              ) : null}
            </ul>
            <Link href={LINKS.adminInvitations} className="text-sm font-medium text-[#377CF3] hover:underline">
              Ouvrir le centre d’invitations
            </Link>
          </div>
        ) : null}

        {tab === 'programme' ? (
          <div className="space-y-3 text-sm">
            <p>
              <span className="font-medium text-slate-900">{program?.catalogue_code}</span>
              {' — '}
              {program?.title}
            </p>
            <p className="text-slate-600">
              Durée catalogue : {program?.default_duration_hours ?? session.duration_hours ?? '—'} h
            </p>
            <p className="text-slate-600">
              Le programme pédagogique détaillé se gère dans le catalogue LMS. Cette session conserve la
              version des ressources listée dans l’onglet Ressources.
            </p>
            <Link href="/admin/formations" className="font-medium text-[#377CF3] hover:underline">
              Ouvrir le catalogue des formations
            </Link>
          </div>
        ) : null}

        {tab === 'satisfaction' ? <SessionSatisfactionPanel sessionId={id} /> : null}

        {tab === 'supports' ? (
          <ul className="space-y-4">
            {(resources ?? []).map((r) => (
              <li key={r.id} className="rounded-xl border border-slate-200 p-4">
                <form action={updateSupportAction} className="grid gap-2 sm:grid-cols-2">
                  <input type="hidden" name="sessionId" value={id} />
                  <input type="hidden" name="resourceId" value={r.id} />
                  <input name="title" defaultValue={r.title} className="rounded-lg border border-slate-200 px-3 py-2 text-sm sm:col-span-2" />
                  <input name="externalUrl" defaultValue={r.external_url ?? ''} placeholder="URL" className="rounded-lg border border-slate-200 px-3 py-2 text-sm sm:col-span-2" />
                  <textarea name="description" defaultValue={r.description ?? ''} rows={2} className="rounded-lg border border-slate-200 px-3 py-2 text-sm sm:col-span-2" />
                  <p className="text-xs text-slate-500 sm:col-span-2">
                    Version {r.version_label}
                    {r.customized ? ' · personnalisé session' : ' · modèle'}
                  </p>
                  <button type="submit" className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white">
                    Enregistrer
                  </button>
                </form>
                {r.source_program_resource_id ? (
                  <form action={restoreSupportAction} className="mt-2">
                    <input type="hidden" name="sessionId" value={id} />
                    <input type="hidden" name="resourceId" value={r.id} />
                    <button type="submit" className="text-sm font-medium text-[#377CF3]">
                      Restaurer la version originale
                    </button>
                  </form>
                ) : null}
              </li>
            ))}
            {(resources ?? []).length === 0 ? (
              <p className="text-sm text-slate-500">
                Aucun support. Ajoutez des supports modèle sur le programme, ou créez-en ici plus tard.
              </p>
            ) : null}
          </ul>
        ) : null}

        {tab === 'documents' ? (
          <div className="space-y-4">
            <p className="text-sm text-slate-600">
              Dossier de session. Les fichiers sont stockés dans un espace privé. Une présence n’est
              pas une signature.
            </p>
            <a
              href={`/api/admin/sessions/${id}/export`}
              className="inline-flex rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold"
            >
              Exporter le dossier
            </a>
            <form action={uploadSessionDocumentAction} className="grid gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 sm:grid-cols-2">
              <input type="hidden" name="sessionId" value={id} />
              <input name="title" required placeholder="Intitulé" className="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              <select name="category" className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
                {Object.entries(DOCUMENT_CATEGORY_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              <input type="file" name="file" required className="text-sm sm:col-span-2" />
              <button type="submit" className="rounded-xl bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white sm:col-span-2 sm:w-fit">
                Déposer le document
              </button>
            </form>
            <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200">
              {(documents ?? []).map((d) => (
                <li key={d.id} className="flex justify-between gap-3 px-4 py-3 text-sm">
                  <div>
                    <p className="font-medium text-slate-900">{d.title}</p>
                    <p className="text-slate-500">
                      {DOCUMENT_CATEGORY_LABELS[d.category as keyof typeof DOCUMENT_CATEGORY_LABELS] ??
                        d.category}{' '}
                      · {d.status}
                      {d.version_label ? ` · version ${d.version_label}` : ''}
                      {d.created_at ? ` · déposé le ${new Date(d.created_at).toLocaleDateString('fr-FR')}` : ''}
                    </p>
                  </div>
                  {d.storage_path || d.external_url ? (
                    <form action={downloadSessionDocumentAction}>
                      <input type="hidden" name="sessionId" value={id} />
                      <input type="hidden" name="documentId" value={d.id} />
                      <button type="submit" className="text-sm font-medium text-[#377CF3]">
                        Télécharger
                      </button>
                    </form>
                  ) : null}
                </li>
              ))}
              {(documents ?? []).length === 0 ? (
                <li className="px-4 py-8 text-center text-sm text-slate-500">Aucun document</li>
              ) : null}
            </ul>
          </div>
        ) : null}

        {tab === 'emargements' ? (
          <div className="space-y-4">
            <form action={addAttendanceAction} className="flex flex-wrap gap-2 rounded-xl border border-slate-100 bg-slate-50 p-4">
              <input type="hidden" name="sessionId" value={id} />
              <input name="sheetDate" type="date" required defaultValue={session.starts_on ?? ''} className="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              <input name="label" required placeholder="Ex. Jour 1 matin" className="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              <button type="submit" className="rounded-xl bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white">
                Ajouter une feuille
              </button>
            </form>
            <p className="text-sm text-slate-600">
              Une présence n’est pas une signature. Les lignes sont créées « non renseigné » jusqu’à
              saisie humaine.
            </p>
            <ul className="space-y-4">
              {(sheets ?? []).map((s) => {
                const rows = Array.isArray(s.rows) ? s.rows : [];
                return (
                  <li key={s.id} className="rounded-xl border border-slate-200 p-4 text-sm">
                    <p className="font-semibold text-slate-900">
                      {s.label} — {s.sheet_date}
                    </p>
                    <ul className="mt-3 divide-y divide-slate-100">
                      {participants
                        .filter((p) => p.status !== 'annule')
                        .map((p) => {
                          const person = p.person as { first_name: string; last_name: string };
                          const row = rows.find(
                            (r: { participant_id: string; status: string }) => r.participant_id === p.id
                          );
                          const current = (row?.status ?? 'a_renseigner') as keyof typeof ATTENDANCE_STATUS_LABELS;
                          return (
                            <li key={p.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                              <span>
                                {person.first_name} {person.last_name}
                                <span className="ml-2 text-slate-500">
                                  {ATTENDANCE_STATUS_LABELS[current] ?? current}
                                </span>
                              </span>
                              <form action={setAttendanceStatusAction} className="flex flex-wrap gap-1">
                                <input type="hidden" name="sessionId" value={id} />
                                <input type="hidden" name="sheetId" value={s.id} />
                                <input type="hidden" name="participantId" value={p.id} />
                                <button name="status" value="present" className="rounded-lg border border-slate-200 px-2 py-1 text-xs font-medium">
                                  Présent
                                </button>
                                <button name="status" value="absent" className="rounded-lg border border-slate-200 px-2 py-1 text-xs font-medium">
                                  Absent
                                </button>
                                <button name="status" value="partiel" className="rounded-lg border border-slate-200 px-2 py-1 text-xs font-medium">
                                  Partiel
                                </button>
                              </form>
                            </li>
                          );
                        })}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}

        {tab === 'evaluations' ? (
          <div className="space-y-3">
            <p className="text-sm text-slate-600">
              Suivi avant / à chaud / à froid. Aucun score n’est inventé : seul le statut de réception
              est mis à jour ici.
            </p>
            <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200">
              {(evaluations ?? []).map((ev) => {
                const participant = Array.isArray(ev.participant) ? ev.participant[0] : ev.participant;
                const personRaw = participant?.person;
                const person = Array.isArray(personRaw) ? personRaw[0] : personRaw;
                return (
                  <li key={ev.id} className="flex flex-col gap-2 px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-medium text-slate-900">
                        {person?.first_name} {person?.last_name} · {ev.eval_type}
                      </p>
                      <p className="text-slate-500">
                        Statut : {ev.status}
                        {ev.score != null ? ` · score saisi : ${ev.score}` : ''}
                      </p>
                    </div>
                    <form action={setEvaluationStatusAction} className="flex flex-wrap gap-1">
                      <input type="hidden" name="sessionId" value={id} />
                      <input type="hidden" name="evaluationId" value={ev.id} />
                      <button name="status" value="manquante" className="rounded-lg border px-2 py-1 text-xs">
                        Manquante
                      </button>
                      <button name="status" value="recue" className="rounded-lg border px-2 py-1 text-xs">
                        Reçue
                      </button>
                      <button name="status" value="non_applicable" className="rounded-lg border px-2 py-1 text-xs">
                        Non applicable
                      </button>
                    </form>
                  </li>
                );
              })}
              {(evaluations ?? []).length === 0 ? (
                <li className="px-4 py-8 text-center text-sm text-slate-500">
                  Aucune évaluation enregistrée pour cette session.
                </li>
              ) : null}
            </ul>
          </div>
        ) : null}

        {tab === 'bilan' ? (
          <form action={saveTrainerReportAction} className="grid max-w-2xl gap-3">
            <input type="hidden" name="sessionId" value={id} />
            {(
              [
                ['deroulement', 'Déroulement'],
                ['participation_groupe', 'Participation du groupe'],
                ['objectifs_atteints', 'Objectifs atteints'],
                ['difficultes', 'Difficultés'],
                ['adaptations', 'Adaptations'],
                ['points_ameliorer', 'Points à améliorer'],
                ['observations', 'Observations'],
                ['recommandations', 'Recommandations'],
                ['commentaires', 'Commentaires'],
              ] as const
            ).map(([name, label]) => (
              <label key={name} className="block text-sm">
                {label}
                <textarea
                  name={name}
                  rows={2}
                  defaultValue={(report as Record<string, string | null> | null)?.[name] ?? ''}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
                />
              </label>
            ))}
            <div className="flex flex-wrap gap-2">
              <button type="submit" name="validate" value="0" className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold">
                Enregistrer brouillon
              </button>
              <button type="submit" name="validate" value="1" className="rounded-xl bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white">
                Valider le bilan
              </button>
            </div>
            {report?.validated_at ? (
              <p className="text-sm text-emerald-700">Validé le {report.validated_at}</p>
            ) : null}
          </form>
        ) : null}

        {tab === 'attestations' ? (
          <div className="space-y-4">
            <form action={generateCertificatesAction}>
              <input type="hidden" name="sessionId" value={id} />
              <button type="submit" className="rounded-xl bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white">
                Générer toutes les attestations
              </button>
            </form>
            <p className="text-sm text-slate-600">
              La génération crée un document de suivi imprimable. Une présence n’est pas une signature.
            </p>
            <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200">
              {(certificates ?? []).map((c) => {
                const part = c.participant as {
                  person: { first_name: string; last_name: string } | { first_name: string; last_name: string }[];
                } | null;
                const person = Array.isArray(part?.person) ? part?.person[0] : part?.person;
                const canPrint = c.status && c.status !== 'a_generer';
                return (
                  <li key={c.id} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                    <span>
                      {person ? `${person.first_name} ${person.last_name}` : 'Participant'}
                    </span>
                    <span className="flex items-center gap-3">
                      <span className="font-medium">{c.status}</span>
                      {canPrint ? (
                        <Link
                          href={adminSessionAttestationPath(id, c.participant_id)}
                          className="font-medium text-[#377CF3] hover:underline"
                        >
                          Ouvrir / imprimer
                        </Link>
                      ) : null}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}

        {tab === 'suivi' ? (
          <div className="space-y-6">
            <ul className="space-y-2">
              {checklistSorted.map((item) => {
                const def = Array.isArray(item.definition) ? item.definition[0] : item.definition;
                return (
                  <li
                    key={item.id}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm ${
                      PROGRESS_TONE[item.status] ?? PROGRESS_TONE.a_faire
                    }`}
                  >
                    <span>
                      <span className="text-xs uppercase opacity-70">{def?.phase}</span>
                      <br />
                      {def?.label}
                    </span>
                    <span className="font-semibold">
                      {CHECKLIST_STATUS_LABELS[item.status as keyof typeof CHECKLIST_STATUS_LABELS]}
                    </span>
                  </li>
                );
              })}
            </ul>
            <form action={closeSessionAction} className="space-y-3 rounded-xl border border-slate-200 p-4">
              <input type="hidden" name="sessionId" value={id} />
              <button type="submit" className="rounded-xl bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white">
                Clôturer la session
              </button>
              <div className="border-t border-slate-100 pt-3">
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" name="force" value="1" /> Forcer la clôture
                </label>
                <input
                  name="forceReason"
                  placeholder="Justification si forçage"
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
            </form>
          </div>
        ) : null}

        {tab === 'historique' ? (
          <ul className="space-y-2">
            {activity.map((a) => (
              <li key={a.id} className="rounded-xl border border-slate-100 px-4 py-3 text-sm">
                <span className="text-slate-500">
                  {new Date(a.created_at).toLocaleString('fr-FR')}
                </span>
                {' — '}
                <span className="font-medium text-slate-900">{a.action}</span>
              </li>
            ))}
            {activity.length === 0 ? (
              <li className="text-sm text-slate-500">Aucune activité</li>
            ) : null}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
