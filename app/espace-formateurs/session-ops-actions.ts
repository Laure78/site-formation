'use server';

import { revalidatePath } from 'next/cache';
import { requireExtranetTrainerAccess } from '@/lib/extranet-formateurs/access';
import { fetchMissionById } from '@/lib/extranet-formateurs/queries-phase2';
import { setAttendanceStatus, saveTrainerReport } from '@/lib/training-ops/ops';
import { createAdminClient } from '@/lib/supabase/admin';
import { LINKS } from '@/lib/internal-links';

async function trainerOwnsLinkedSession(missionId: string) {
  const access = await requireExtranetTrainerAccess();
  if (!access.ok) return { ok: false as const, error: 'Non autorisé.' };
  const mission = await fetchMissionById(missionId);
  if (!mission || mission.trainer_id !== access.trainer.id) {
    return { ok: false as const, error: 'Intervention introuvable.' };
  }
  if (!mission.training_session_id) {
    return { ok: false as const, error: 'Cette intervention n’est pas reliée à une session opérationnelle.' };
  }
  const admin = createAdminClient();
  const { data: session } = await admin
    .from('training_sessions')
    .select('id, primary_trainer_id')
    .eq('id', mission.training_session_id)
    .maybeSingle();
  if (!session || session.primary_trainer_id !== access.userId) {
    return { ok: false as const, error: 'Accès à la session retiré.' };
  }
  return {
    ok: true as const,
    access,
    mission,
    sessionId: mission.training_session_id,
  };
}

export async function trainerSetAttendanceAction(formData: FormData): Promise<{ ok: boolean; error?: string }> {
  const missionId = String(formData.get('missionId') ?? '');
  const gate = await trainerOwnsLinkedSession(missionId);
  if (!gate.ok) return gate;
  const status = String(formData.get('status') ?? '');
  if (status !== 'present' && status !== 'absent' && status !== 'partiel') {
    return { ok: false, error: 'Statut de présence invalide.' };
  }
  try {
    await setAttendanceStatus({
      sessionId: gate.sessionId,
      sheetId: String(formData.get('sheetId') ?? ''),
      participantId: String(formData.get('participantId') ?? ''),
      status,
      actorId: gate.access.userId,
    });
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Enregistrement impossible.' };
  }
  revalidatePath(`${LINKS.espaceFormateursInterventions}/${missionId}`);
  revalidatePath(`${LINKS.adminSessions}/${gate.sessionId}`);
  return { ok: true };
}

export async function trainerSaveSessionReportAction(
  formData: FormData
): Promise<{ ok: boolean; error?: string }> {
  const missionId = String(formData.get('missionId') ?? '');
  const gate = await trainerOwnsLinkedSession(missionId);
  if (!gate.ok) return gate;
  const submit = formData.get('submit') === '1';
  try {
    await saveTrainerReport({
      sessionId: gate.sessionId,
      actorId: gate.access.userId,
      validate: false,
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
    if (submit) {
      const admin = createAdminClient();
      await admin
        .from('training_trainer_reports')
        .update({
          status: 'transmis',
          updated_at: new Date().toISOString(),
        })
        .eq('session_id', gate.sessionId)
        .neq('status', 'valide');
      await admin
        .from('extranet_missions')
        .update({
          trainer_report: String(formData.get('observations') ?? formData.get('deroulement') ?? '').trim() || 'Bilan transmis',
          updated_at: new Date().toISOString(),
        })
        .eq('id', missionId);
    }
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Enregistrement impossible.' };
  }
  revalidatePath(`${LINKS.espaceFormateursInterventions}/${missionId}`);
  revalidatePath(`${LINKS.adminSessions}/${gate.sessionId}`);
  revalidatePath(LINKS.espaceFormateurs);
  return { ok: true };
}

export async function saveTrainerAvailabilityAction(
  formData: FormData
): Promise<{ ok: boolean; error?: string }> {
  const access = await requireExtranetTrainerAccess();
  if (!access.ok) return { ok: false, error: 'Non autorisé.' };
  const weekday = Number(formData.get('weekday'));
  const start = String(formData.get('start_time') ?? '');
  const end = String(formData.get('end_time') ?? '');
  if (!Number.isInteger(weekday) || weekday < 0 || weekday > 6 || !start || !end || end <= start) {
    return { ok: false, error: 'Créneau invalide.' };
  }
  const admin = createAdminClient();
  const { error } = await admin.from('extranet_trainer_availabilities').insert({
    trainer_id: access.trainer.id,
    weekday,
    start_time: start,
    end_time: end,
    notes: String(formData.get('notes') ?? '').trim() || null,
  });
  if (error) return { ok: false, error: 'Enregistrement impossible. Vérifiez que la table des disponibilités est disponible.' };
  revalidatePath('/espace-formateurs/disponibilites');
  return { ok: true };
}

export async function deleteTrainerAvailabilityAction(
  id: string
): Promise<{ ok: boolean; error?: string }> {
  const access = await requireExtranetTrainerAccess();
  if (!access.ok) return { ok: false, error: 'Non autorisé.' };
  const admin = createAdminClient();
  const { error } = await admin
    .from('extranet_trainer_availabilities')
    .delete()
    .eq('id', id)
    .eq('trainer_id', access.trainer.id);
  if (error) return { ok: false, error: 'Suppression impossible.' };
  revalidatePath('/espace-formateurs/disponibilites');
  return { ok: true };
}
