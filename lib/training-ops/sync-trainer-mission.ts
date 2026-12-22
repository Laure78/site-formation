import { createAdminClient } from '@/lib/supabase/admin';
import type { TrainingSessionStatus } from '@/lib/training-ops/types';

function missionStatusFromSession(
  status: TrainingSessionStatus
): 'assigned' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled' {
  if (status === 'annulee') return 'cancelled';
  if (status === 'en_cours') return 'in_progress';
  if (status === 'terminee' || status === 'cloturee') return 'completed';
  if (status === 'confirmee' || status === 'planifiee') return 'confirmed';
  return 'assigned';
}

/**
 * Aligne la mission extranet du formateur sur la fiche session.
 * Si aucun dossier formateur, aucune version de programme, ou pas de date : aucune mission n’est inventée.
 */
export async function syncExtranetMissionFromSession(
  sessionId: string,
  actorId: string
): Promise<{ ok: true; skipped?: string } | { ok: false; error: string }> {
  const admin = createAdminClient();
  const { data: session, error } = await admin
    .from('training_sessions')
    .select(
      'id, name, status, starts_on, ends_on, schedule_text, duration_hours, location_address, location_city, primary_trainer_id, program_id, company_id, company:training_companies(name), program:training_programs(title, catalogue_code)'
    )
    .eq('id', sessionId)
    .maybeSingle();

  if (error) return { ok: false, error: error.message };
  if (!session) return { ok: false, error: 'Session introuvable' };

  const status = session.status as TrainingSessionStatus;

  if (!session.primary_trainer_id || status === 'annulee') {
    await admin
      .from('extranet_missions')
      .update({
        status: 'cancelled',
        updated_at: new Date().toISOString(),
      })
      .eq('training_session_id', sessionId)
      .neq('status', 'cancelled');
    return { ok: true, skipped: status === 'annulee' ? 'session-annulee' : 'sans-formateur' };
  }

  if (!session.starts_on) {
    return { ok: true, skipped: 'sans-date' };
  }

  const { data: trainer } = await admin
    .from('extranet_trainers')
    .select('id, user_id, status')
    .eq('user_id', session.primary_trainer_id)
    .maybeSingle();

  if (!trainer || trainer.status === 'suspended' || trainer.status === 'archived') {
    return { ok: true, skipped: 'dossier-formateur-absent' };
  }

  const program = Array.isArray(session.program) ? session.program[0] : session.program;
  const catalogueCode = program?.catalogue_code ?? null;

  let extranetProgramId: string | null = null;
  const byTraining = await admin
    .from('extranet_programs')
    .select('id')
    .eq('training_program_id', session.program_id)
    .eq('is_archived', false)
    .maybeSingle();
  extranetProgramId = byTraining.data?.id ?? null;

  if (!extranetProgramId && catalogueCode) {
    const byCode = await admin
      .from('extranet_programs')
      .select('id')
      .eq('catalogue_code', catalogueCode)
      .eq('is_archived', false)
      .maybeSingle();
    extranetProgramId = byCode.data?.id ?? null;
  }

  if (!extranetProgramId) {
    return { ok: true, skipped: 'programme-extranet-absent' };
  }

  const { data: version } = await admin
    .from('extranet_program_versions')
    .select('id')
    .eq('program_id', extranetProgramId)
    .eq('is_current', true)
    .maybeSingle();

  if (!version) {
    return { ok: true, skipped: 'version-programme-absente' };
  }

  await admin
    .from('extranet_missions')
    .update({
      status: 'cancelled',
      updated_at: new Date().toISOString(),
    })
    .eq('training_session_id', sessionId)
    .neq('trainer_id', trainer.id)
    .neq('status', 'cancelled');

  const company = Array.isArray(session.company) ? session.company[0] : session.company;
  const payload = {
    trainer_id: trainer.id,
    program_version_id: version.id,
    training_session_id: sessionId,
    title: session.name,
    status: missionStatusFromSession(status),
    modality: 'presentiel',
    starts_on: session.starts_on,
    ends_on: session.ends_on,
    schedule_text: session.schedule_text,
    duration_hours: session.duration_hours,
    location_address: session.location_address,
    location_city: session.location_city,
    client_company_name: company?.name ?? null,
    updated_at: new Date().toISOString(),
  };

  const { data: existing } = await admin
    .from('extranet_missions')
    .select('id')
    .eq('training_session_id', sessionId)
    .eq('trainer_id', trainer.id)
    .neq('status', 'cancelled')
    .maybeSingle();

  if (existing) {
    const { error: updateError } = await admin
      .from('extranet_missions')
      .update(payload)
      .eq('id', existing.id);
    if (updateError) return { ok: false, error: updateError.message };
  } else {
    const { error: insertError } = await admin.from('extranet_missions').insert({
      ...payload,
      created_by: actorId,
    });
    if (insertError) return { ok: false, error: insertError.message };
  }

  return { ok: true };
}
