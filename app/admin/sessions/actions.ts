'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireAdminAccess } from '@/lib/admin-access';
import { LINKS } from '@/lib/internal-links';
import { createTrainingCompany, updateTrainingCompany } from '@/lib/training-ops/companies';
import {
  addParticipantToSession,
  generateCertificatesForSession,
  generateConvocationsForSession,
  removeParticipant,
  upsertPerson,
} from '@/lib/training-ops/participants';
import {
  addAttendanceSheet,
  closeTrainingSession,
  restoreSessionResourceFromTemplate,
  saveTrainerReport,
  setAttendanceStatus,
  setEvaluationStatus,
  updateSessionResource,
} from '@/lib/training-ops/ops';
import { syncExtranetMissionFromSession } from '@/lib/training-ops/sync-trainer-mission';
import {
  isDocumentCategory,
  signedSessionDocumentUrl,
  uploadSessionDocument,
} from '@/lib/training-ops/session-documents';
import { canTransitionSessionStatus } from '@/lib/training-ops/status-transitions';
import { syncAllCataloguePrograms } from '@/lib/training-ops/programs';
import {
  archiveTrainingSession,
  createTrainingSession,
  deleteTrainingSession,
  duplicateTrainingSession,
} from '@/lib/training-ops/sessions';
import type { TrainingModality, TrainingSessionStatus } from '@/lib/training-ops/types';
import { createAdminClient } from '@/lib/supabase/admin';

async function requireActor() {
  const access = await requireAdminAccess();
  if (!access.ok) {
    throw new Error('Accès refusé');
  }
  return access.userId;
}

function revalidateSession(sessionId: string) {
  revalidatePath(LINKS.adminSessions);
  revalidatePath(`${LINKS.adminSessions}/${sessionId}`);
  revalidatePath(LINKS.adminSessionsDashboard);
  revalidatePath(LINKS.datesEtLieux);
}

export async function syncProgramsAction() {
  await requireActor();
  await syncAllCataloguePrograms();
  revalidatePath(LINKS.adminSessions);
}

export async function createSessionAction(formData: FormData) {
  const actorId = await requireActor();
  const catalogueCode = String(formData.get('catalogueCode') ?? '').trim();
  if (!catalogueCode) throw new Error('Formation catalogue requise');

  const companyId = String(formData.get('companyId') ?? '').trim() || null;
  const primaryTrainerId = String(formData.get('primaryTrainerId') ?? '').trim() || null;
  const modalityRaw = String(formData.get('modality') ?? 'presentiel') || 'presentiel';
  const modality = (modalityRaw === 'presentiel' ? 'presentiel' : 'presentiel') as TrainingModality;

  const session = await createTrainingSession({
    catalogueCode,
    name: String(formData.get('name') ?? '').trim() || undefined,
    companyId,
    primaryTrainerId,
    modality,
    startsOn: String(formData.get('startsOn') ?? '').trim() || null,
    endsOn: String(formData.get('endsOn') ?? '').trim() || null,
    scheduleText: String(formData.get('scheduleText') ?? '').trim() || null,
    durationHours: Number(formData.get('durationHours') || 0) || null,
    daysCount: Number(formData.get('daysCount') || 0) || null,
    locationAddress: String(formData.get('locationAddress') ?? '').trim() || null,
    locationCity: String(formData.get('locationCity') ?? '').trim() || null,
    meetingUrl: String(formData.get('meetingUrl') ?? '').trim() || null,
    maxParticipants: Number(formData.get('maxParticipants') || 0) || null,
    companyContactName: String(formData.get('companyContactName') ?? '').trim() || null,
    companyContactEmail: String(formData.get('companyContactEmail') ?? '').trim() || null,
    companyContactPhone: String(formData.get('companyContactPhone') ?? '').trim() || null,
    internalNotes: String(formData.get('internalNotes') ?? '').trim() || null,
    actorId,
  });

  revalidateSession(session.id);
  redirect(`${LINKS.adminSessions}/${session.id}`);
}

export async function createCompanyAction(formData: FormData) {
  const actorId = await requireActor();
  const name = String(formData.get('name') ?? '').trim();
  if (!name) throw new Error('Nom d’entreprise requis');
  await createTrainingCompany({
    name,
    siret: String(formData.get('siret') ?? '').trim() || null,
    city: String(formData.get('city') ?? '').trim() || null,
    contactName: String(formData.get('contactName') ?? '').trim() || null,
    contactEmail: String(formData.get('contactEmail') ?? '').trim() || null,
    contactPhone: String(formData.get('contactPhone') ?? '').trim() || null,
    actorId,
  });
  revalidatePath(LINKS.adminSessions);
  revalidatePath(LINKS.adminSessionsEntreprises);
  revalidatePath(LINKS.adminSessionsNouvelle);
}

export async function updateCompanyAction(formData: FormData) {
  await requireActor();
  const id = String(formData.get('companyId') ?? '');
  const name = String(formData.get('name') ?? '').trim();
  if (!id || !name) throw new Error('Entreprise invalide');
  await updateTrainingCompany({
    id,
    name,
    siret: String(formData.get('siret') ?? '').trim() || null,
    city: String(formData.get('city') ?? '').trim() || null,
    contactName: String(formData.get('contactName') ?? '').trim() || null,
    contactEmail: String(formData.get('contactEmail') ?? '').trim() || null,
    contactPhone: String(formData.get('contactPhone') ?? '').trim() || null,
    notes: String(formData.get('notes') ?? '').trim() || null,
  });
  revalidatePath(LINKS.adminSessionsEntreprises);
  revalidatePath(`${LINKS.adminSessionsEntreprises}/${id}`);
}

export async function updateSessionStatusAction(formData: FormData) {
  const actorId = await requireActor();
  const sessionId = String(formData.get('sessionId') ?? '');
  const status = String(formData.get('status') ?? '') as TrainingSessionStatus;
  const supabase = createAdminClient();
  const { data: current } = await supabase
    .from('training_sessions')
    .select('status')
    .eq('id', sessionId)
    .maybeSingle();
  if (!current) throw new Error('Session introuvable');
  if (!canTransitionSessionStatus(current.status as TrainingSessionStatus, status)) {
    throw new Error('Transition de statut non autorisée.');
  }
  const { error } = await supabase
    .from('training_sessions')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', sessionId);
  if (error) throw new Error(error.message);
  const { logSessionActivity } = await import('@/lib/training-ops/activity');
  await logSessionActivity({
    sessionId,
    actorId,
    action: 'status_updated',
    details: { status },
  });
  if (status === 'terminee' || status === 'cloturee') {
    const { enrollSessionParticipantsForSatisfaction } = await import(
      '@/lib/training-ops/satisfaction/service'
    );
    await enrollSessionParticipantsForSatisfaction(sessionId).catch((e) => {
      console.error('[satisfaction] enroll on status', e);
    });
  }
  await syncExtranetMissionFromSession(sessionId, actorId).catch((e) => {
    console.error('[sync-mission] status', e);
  });
  revalidateSession(sessionId);
}

export async function addParticipantAction(formData: FormData) {
  const actorId = await requireActor();
  const sessionId = String(formData.get('sessionId') ?? '');
  const person = await upsertPerson({
    firstName: String(formData.get('firstName') ?? ''),
    lastName: String(formData.get('lastName') ?? ''),
    email: String(formData.get('email') ?? ''),
    phone: String(formData.get('phone') ?? '').trim() || null,
    jobTitle: String(formData.get('jobTitle') ?? '').trim() || null,
    department: String(formData.get('department') ?? '').trim() || null,
    companyId: String(formData.get('companyId') ?? '').trim() || null,
    actorId,
  });
  await addParticipantToSession({
    sessionId,
    personId: person.id,
    jobTitle: person.job_title,
    department: person.department,
    actorId,
  });

  const { inviteSessionPersonToLms } = await import(
    '@/lib/training-ops/invite-session-participant-lms'
  );
  const { logSessionActivity } = await import('@/lib/training-ops/activity');
  try {
    const inviteResult = await inviteSessionPersonToLms({
      sessionId,
      person: {
        id: person.id,
        email: person.email,
        first_name: person.first_name,
        last_name: person.last_name,
      },
      invitedBy: actorId,
    });
    await logSessionActivity({
      sessionId,
      actorId,
      action: 'lms_invitation',
      details: {
        person_id: person.id,
        email: person.email,
        ...(inviteResult.ok
          ? { status: inviteResult.status, detail: inviteResult.detail ?? null }
          : { error: inviteResult.error }),
      },
    });
  } catch (e) {
    console.error('[addParticipant] invitation LMS', e);
    await logSessionActivity({
      sessionId,
      actorId,
      action: 'lms_invitation',
      details: {
        person_id: person.id,
        email: person.email,
        error: e instanceof Error ? e.message : 'Erreur invitation LMS',
      },
    });
  }

  revalidateSession(sessionId);
}

export async function inviteParticipantLmsAction(input: {
  sessionId: string;
  personId: string;
}): Promise<
  | { ok: true; email: string; inviteUrl: string | null; status: string; emailSent: boolean; detail?: string }
  | { ok: false; error: string }
> {
  const actorId = await requireActor();
  const admin = createAdminClient();
  const { data: person } = await admin
    .from('training_people')
    .select('id, email, first_name, last_name')
    .eq('id', input.personId)
    .maybeSingle();
  if (!person?.email) return { ok: false, error: 'Participant introuvable' };

  const { inviteSessionPersonToLms } = await import(
    '@/lib/training-ops/invite-session-participant-lms'
  );
  const result = await inviteSessionPersonToLms({
    sessionId: input.sessionId,
    person: {
      id: person.id,
      email: person.email,
      first_name: person.first_name,
      last_name: person.last_name,
    },
    invitedBy: actorId,
    force: true,
    renewIfPending: true,
  });
  if (!result.ok) return { ok: false, error: result.error };
  revalidateSession(input.sessionId);
  return {
    ok: true,
    email: person.email,
    inviteUrl: result.inviteUrl ?? null,
    status: result.status,
    emailSent: result.emailSent !== false,
    detail: result.detail,
  };
}

export async function inviteAllSessionParticipantsLmsAction(sessionId: string): Promise<
  | {
      ok: true;
      links: { email: string; name: string; inviteUrl: string | null; status: string }[];
      errors: string[];
    }
  | { ok: false; error: string }
> {
  const actorId = await requireActor();
  const { listSessionParticipants } = await import('@/lib/training-ops/participants');
  const { inviteSessionPersonToLms } = await import(
    '@/lib/training-ops/invite-session-participant-lms'
  );
  const participants = await listSessionParticipants(sessionId);
  const links: { email: string; name: string; inviteUrl: string | null; status: string }[] = [];
  const errors: string[] = [];

  for (const p of participants) {
    if (p.status === 'annule') continue;
    const person = p.person as {
      id: string;
      email: string;
      first_name: string;
      last_name: string;
    };
    const result = await inviteSessionPersonToLms({
      sessionId,
      person: {
        id: person.id,
        email: person.email,
        first_name: person.first_name,
        last_name: person.last_name,
      },
      invitedBy: actorId,
      force: true,
      renewIfPending: true,
    });
    if (!result.ok) {
      errors.push(`${person.email} : ${result.error}`);
      continue;
    }
    if (result.status === 'skipped') {
      errors.push(
        `${person.email} : invitation impossible (${result.detail ?? 'session sans cours LMS'})`,
      );
      continue;
    }
    links.push({
      email: person.email,
      name: `${person.first_name} ${person.last_name}`.trim(),
      inviteUrl: result.inviteUrl ?? null,
      status: result.status,
    });
  }

  revalidateSession(sessionId);
  return { ok: true, links, errors };
}

export async function removeParticipantAction(formData: FormData) {
  const actorId = await requireActor();
  const participantId = String(formData.get('participantId') ?? '');
  const sessionId = String(formData.get('sessionId') ?? '');
  await removeParticipant(participantId, actorId);
  revalidateSession(sessionId);
}

export async function generateConvocationsAction(formData: FormData) {
  const actorId = await requireActor();
  const sessionId = String(formData.get('sessionId') ?? '');
  await generateConvocationsForSession(sessionId, actorId);
  revalidateSession(sessionId);
}

export async function generateCertificatesAction(formData: FormData) {
  const actorId = await requireActor();
  const sessionId = String(formData.get('sessionId') ?? '');
  await generateCertificatesForSession(sessionId, actorId);
  revalidateSession(sessionId);
}

export async function addAttendanceAction(formData: FormData) {
  const actorId = await requireActor();
  const sessionId = String(formData.get('sessionId') ?? '');
  await addAttendanceSheet({
    sessionId,
    sheetDate: String(formData.get('sheetDate') ?? ''),
    label: String(formData.get('label') ?? 'Émargement'),
    actorId,
  });
  revalidateSession(sessionId);
}

export async function setAttendanceStatusAction(formData: FormData) {
  const actorId = await requireActor();
  const sessionId = String(formData.get('sessionId') ?? '');
  const status = String(formData.get('status') ?? '');
  if (status !== 'present' && status !== 'absent' && status !== 'partiel') {
    throw new Error('Statut de présence invalide');
  }
  await setAttendanceStatus({
    sessionId,
    sheetId: String(formData.get('sheetId') ?? ''),
    participantId: String(formData.get('participantId') ?? ''),
    status,
    actorId,
  });
  revalidateSession(sessionId);
}

export async function setEvaluationStatusAction(formData: FormData) {
  const actorId = await requireActor();
  const sessionId = String(formData.get('sessionId') ?? '');
  const status = String(formData.get('status') ?? '');
  if (status !== 'manquante' && status !== 'recue' && status !== 'non_applicable') {
    throw new Error('Statut d’évaluation invalide');
  }
  await setEvaluationStatus({
    sessionId,
    evaluationId: String(formData.get('evaluationId') ?? ''),
    status,
    actorId,
  });
  revalidateSession(sessionId);
}

export async function saveTrainerReportAction(formData: FormData) {
  const actorId = await requireActor();
  const sessionId = String(formData.get('sessionId') ?? '');
  const validate = formData.get('validate') === '1';
  await saveTrainerReport({
    sessionId,
    actorId,
    validate,
    fields: {
      deroulement: String(formData.get('deroulement') ?? '') || null,
      participation_groupe: String(formData.get('participation_groupe') ?? '') || null,
      objectifs_atteints: String(formData.get('objectifs_atteints') ?? '') || null,
      difficultes: String(formData.get('difficultes') ?? '') || null,
      adaptations: String(formData.get('adaptations') ?? '') || null,
      points_ameliorer: String(formData.get('points_ameliorer') ?? '') || null,
      observations: String(formData.get('observations') ?? '') || null,
      recommandations: String(formData.get('recommandations') ?? '') || null,
      commentaires: String(formData.get('commentaires') ?? '') || null,
    },
  });
  revalidateSession(sessionId);
}

export async function closeSessionAction(formData: FormData) {
  const actorId = await requireActor();
  const sessionId = String(formData.get('sessionId') ?? '');
  const force = formData.get('force') === '1';
  const result = await closeTrainingSession({
    sessionId,
    actorId,
    force,
    forceReason: String(formData.get('forceReason') ?? '') || undefined,
  });
  revalidateSession(sessionId);
  if (!result.ok) {
    throw new Error(`Impossible de clôturer : ${result.blockers.join(' · ')}`);
  }
}

export async function archiveSessionAction(formData: FormData) {
  const actorId = await requireActor();
  const sessionId = String(formData.get('sessionId') ?? '');
  await archiveTrainingSession(sessionId, actorId);
  revalidatePath(LINKS.adminSessions);
  redirect(LINKS.adminSessions);
}

export async function deleteSessionAction(formData: FormData) {
  await requireActor();
  const sessionId = String(formData.get('sessionId') ?? '');
  await deleteTrainingSession(sessionId);
  revalidatePath(LINKS.adminSessions);
  redirect(LINKS.adminSessions);
}

export async function duplicateSessionAction(formData: FormData) {
  const actorId = await requireActor();
  const sessionId = String(formData.get('sessionId') ?? '');
  const created = await duplicateTrainingSession({
    sourceSessionId: sessionId,
    actorId,
    keepCompany: formData.get('keepCompany') === '1',
    keepTrainer: formData.get('keepTrainer') === '1',
    keepSupports: formData.get('keepSupports') === '1',
  });
  revalidatePath(LINKS.adminSessions);
  redirect(`${LINKS.adminSessions}/${created.id}`);
}

export async function updateSupportAction(formData: FormData) {
  const actorId = await requireActor();
  const sessionId = String(formData.get('sessionId') ?? '');
  await updateSessionResource({
    resourceId: String(formData.get('resourceId') ?? ''),
    actorId,
    title: String(formData.get('title') ?? '') || undefined,
    externalUrl: String(formData.get('externalUrl') ?? '').trim() || null,
    description: String(formData.get('description') ?? '').trim() || null,
  });
  revalidateSession(sessionId);
}

export async function restoreSupportAction(formData: FormData) {
  const actorId = await requireActor();
  const sessionId = String(formData.get('sessionId') ?? '');
  await restoreSessionResourceFromTemplate(String(formData.get('resourceId') ?? ''), actorId);
  revalidateSession(sessionId);
}

export async function updateSessionTrainerAction(formData: FormData) {
  const actorId = await requireActor();
  const sessionId = String(formData.get('sessionId') ?? '');
  const trainerId = String(formData.get('primaryTrainerId') ?? '').trim() || null;
  const supabase = createAdminClient();
  const { error } = await supabase
    .from('training_sessions')
    .update({ primary_trainer_id: trainerId, updated_at: new Date().toISOString() })
    .eq('id', sessionId);
  if (error) throw new Error(error.message);
  const { logSessionActivity } = await import('@/lib/training-ops/activity');
  await logSessionActivity({
    sessionId,
    actorId,
    action: 'trainer_updated',
    details: { primary_trainer_id: trainerId },
  });
  const { refreshSessionChecklist } = await import('@/lib/training-ops/checklist');
  await refreshSessionChecklist(sessionId);
  await syncExtranetMissionFromSession(sessionId, actorId).catch((e) => {
    console.error('[sync-mission] trainer', e);
  });
  revalidateSession(sessionId);
}

export async function updateSessionFieldsAction(formData: FormData) {
  await requireActor();
  const sessionId = String(formData.get('sessionId') ?? '');
  const supabase = createAdminClient();
  const { error } = await supabase
    .from('training_sessions')
    .update({
      name: String(formData.get('name') ?? '').trim(),
      company_id: String(formData.get('companyId') ?? '').trim() || null,
      primary_trainer_id: String(formData.get('primaryTrainerId') ?? '').trim() || null,
      modality: 'presentiel',
      starts_on: String(formData.get('startsOn') ?? '').trim() || null,
      ends_on: String(formData.get('endsOn') ?? '').trim() || null,
      schedule_text: String(formData.get('scheduleText') ?? '').trim() || null,
      duration_hours: Number(formData.get('durationHours') || 0) || null,
      days_count: Number(formData.get('daysCount') || 0) || null,
      location_address: String(formData.get('locationAddress') ?? '').trim() || null,
      location_city: String(formData.get('locationCity') ?? '').trim() || null,
      meeting_url: String(formData.get('meetingUrl') ?? '').trim() || null,
      max_participants: Number(formData.get('maxParticipants') || 0) || null,
      company_contact_name: String(formData.get('companyContactName') ?? '').trim() || null,
      company_contact_email: String(formData.get('companyContactEmail') ?? '').trim() || null,
      company_contact_phone: String(formData.get('companyContactPhone') ?? '').trim() || null,
      internal_notes: String(formData.get('internalNotes') ?? '').trim() || null,
      department_code: String(formData.get('departmentCode') ?? '').trim() || null,
      listed_on_catalogue: formData.get('listedOnCatalogue') === '1',
      updated_at: new Date().toISOString(),
    })
    .eq('id', sessionId);
  if (error) throw new Error(error.message);
  const { refreshSessionChecklist } = await import('@/lib/training-ops/checklist');
  await refreshSessionChecklist(sessionId);
  const actorId = await requireActor();
  await syncExtranetMissionFromSession(sessionId, actorId).catch((e) => {
    console.error('[sync-mission] fields', e);
  });
  revalidateSession(sessionId);
}

export async function uploadSessionDocumentAction(formData: FormData) {
  const actorId = await requireActor();
  const sessionId = String(formData.get('sessionId') ?? '');
  const categoryRaw = String(formData.get('category') ?? 'autre');
  const file = formData.get('file');
  if (!(file instanceof File) || file.size === 0) {
    throw new Error('Fichier manquant');
  }
  const result = await uploadSessionDocument({
    sessionId,
    actorId,
    title: String(formData.get('title') ?? ''),
    category: isDocumentCategory(categoryRaw) ? categoryRaw : 'autre',
    file,
  });
  if (!result.ok) throw new Error(result.error);
  revalidateSession(sessionId);
}

export async function downloadSessionDocumentAction(formData: FormData) {
  await requireActor();
  const sessionId = String(formData.get('sessionId') ?? '');
  const documentId = String(formData.get('documentId') ?? '');
  const signed = await signedSessionDocumentUrl({ sessionId, documentId });
  if (!signed.ok) throw new Error(signed.error);
  redirect(signed.url);
}

export async function importSessionParticipantsAction(formData: FormData) {
  const actorId = await requireActor();
  const sessionId = String(formData.get('sessionId') ?? '');
  const companyId = String(formData.get('companyId') ?? '').trim() || null;
  const csv = String(formData.get('csv') ?? '');
  const lines = csv
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length === 0) throw new Error('CSV vide');
  const header = lines[0].toLowerCase();
  const start = header.includes('email') ? 1 : 0;
  const errors: string[] = [];
  let imported = 0;
  for (let i = start; i < lines.length; i += 1) {
    const cols = lines[i].split(/[;,]/).map((c) => c.trim());
    const [firstName, lastName, email] = cols;
    if (!firstName || !lastName || !email || !email.includes('@')) {
      errors.push(`Ligne ${i + 1} : colonnes prénom, nom, e-mail requises`);
      continue;
    }
    try {
      const person = await upsertPerson({
        firstName,
        lastName,
        email,
        companyId,
        actorId,
      });
      await addParticipantToSession({
        sessionId,
        personId: person.id,
        actorId,
      });
      imported += 1;
    } catch (e) {
      errors.push(`Ligne ${i + 1} : ${e instanceof Error ? e.message : 'erreur'}`);
    }
  }
  const { logSessionActivity } = await import('@/lib/training-ops/activity');
  await logSessionActivity({
    sessionId,
    actorId,
    action: 'participants_imported',
    details: { imported, errors },
  });
  revalidateSession(sessionId);
}
