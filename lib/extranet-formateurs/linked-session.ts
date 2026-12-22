import { createAdminClient } from '@/lib/supabase/admin';
import { requireExtranetTrainerAccess } from '@/lib/extranet-formateurs/access';
import { fetchMissionById } from '@/lib/extranet-formateurs/queries-phase2';
import { fetchProgramVersionById } from '@/lib/extranet-formateurs/queries-phase2';
import { fetchResourcesForTrainer } from '@/lib/extranet-formateurs/queries-phase2';

export type TrainerSessionParticipant = {
  id: string;
  firstName: string;
  lastName: string;
  email: string | null;
  companyName: string | null;
};

export async function requireTrainerMission(missionId: string) {
  const access = await requireExtranetTrainerAccess();
  if (!access.ok) return { ok: false as const, access };
  const mission = await fetchMissionById(missionId);
  if (!mission || mission.trainer_id !== access.trainer.id) {
    return { ok: false as const, access, mission: null };
  }
  return { ok: true as const, access, mission };
}

export async function loadTrainerLinkedSession(missionId: string) {
  const gate = await requireTrainerMission(missionId);
  if (!gate.ok) return gate;

  const admin = createAdminClient();
  const sessionId = gate.mission.training_session_id;
  const version = await fetchProgramVersionById(gate.mission.program_version_id);
  const resources = await fetchResourcesForTrainer(gate.access.trainer.id);

  let session: Record<string, unknown> | null = null;
  let participants: TrainerSessionParticipant[] = [];
  let publishedResources: { id: string; title: string; resource_type: string; is_published: boolean }[] =
    [];
  let sheets: {
    id: string;
    label: string;
    sheet_date: string;
    rows: { participant_id: string; status: string }[];
  }[] = [];

  if (sessionId) {
    const { data } = await admin.from('training_sessions').select('*').eq('id', sessionId).maybeSingle();
    session = data;
    const { data: parts } = await admin
      .from('training_session_participants')
      .select(
        'id, status, person:training_people(first_name, last_name, email, company:training_companies(name))'
      )
      .eq('session_id', sessionId)
      .neq('status', 'annule');
    participants = (parts ?? []).map((row) => {
      const person = Array.isArray(row.person) ? row.person[0] : row.person;
      const company = person?.company
        ? Array.isArray(person.company)
          ? person.company[0]
          : person.company
        : null;
      return {
        id: row.id,
        firstName: person?.first_name ?? '',
        lastName: person?.last_name ?? '',
        email: person?.email ?? null,
        companyName: company?.name ?? null,
      };
    });
    const { data: res } = await admin
      .from('training_session_resources')
      .select('id, title, resource_type, is_published, is_hidden')
      .eq('session_id', sessionId)
      .eq('is_hidden', false)
      .order('sort_order');
    publishedResources = (res ?? []).filter((r) => r.is_published);
    const { data: sheetRows } = await admin
      .from('training_attendance_sheets')
      .select('id, label, sheet_date, rows:training_attendance_rows(participant_id, status)')
      .eq('session_id', sessionId)
      .order('sheet_date');
    sheets = (sheetRows ?? []).map((s) => ({
      id: s.id,
      label: s.label,
      sheet_date: s.sheet_date,
      rows: Array.isArray(s.rows) ? s.rows : [],
    }));
  }

  return {
    ok: true as const,
    access: gate.access,
    mission: gate.mission,
    version,
    resources,
    session,
    sessionId,
    participants,
    publishedResources,
    sheets,
  };
}
