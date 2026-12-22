import { createAdminClient } from '@/lib/supabase/admin';
import type { LearnerOperationalSession } from '@/lib/espace-apprenant-session-highlight';

export type { LearnerOperationalSession } from '@/lib/espace-apprenant-session-highlight';
export {
  parisCalendarToday,
  pickLearnerHighlightedSession,
} from '@/lib/espace-apprenant-session-highlight';

export async function getLearnerOperationalSessions(
  email: string | null | undefined
): Promise<LearnerOperationalSession[]> {
  if (!email) return [];
  try {
    const admin = createAdminClient();
    const { data: person } = await admin
      .from('training_people')
      .select('id')
      .ilike('email', email.trim())
      .maybeSingle();
    if (!person) return [];

    const { data: parts } = await admin
      .from('training_session_participants')
      .select(
        'session:training_sessions(id, name, starts_on, ends_on, schedule_text, location_address, location_city, status, primary_trainer_id)'
      )
      .eq('person_id', person.id)
      .neq('status', 'annule');

    const rows = (parts ?? [])
      .map((p) => (Array.isArray(p.session) ? p.session[0] : p.session))
      .filter(Boolean) as {
      id: string;
      name: string;
      starts_on: string | null;
      ends_on: string | null;
      schedule_text: string | null;
      location_address: string | null;
      location_city: string | null;
      status: string;
      primary_trainer_id: string | null;
    }[];

    const trainerIds = [...new Set(rows.map((r) => r.primary_trainer_id).filter(Boolean))] as string[];
    const { data: trainers } = trainerIds.length
      ? await admin.from('profiles').select('id, full_name, email').in('id', trainerIds)
      : { data: [] as { id: string; full_name: string | null; email: string | null }[] };
    const trainerName = new Map(
      (trainers ?? []).map((t) => [t.id, t.full_name || t.email || null])
    );

    return rows
      .filter((r) => r.status !== 'annulee')
      .map((r) => ({
        sessionId: r.id,
        name: r.name,
        startsOn: r.starts_on,
        endsOn: r.ends_on,
        scheduleText: r.schedule_text,
        location: [r.location_address, r.location_city].filter(Boolean).join(', ') || null,
        trainerName: r.primary_trainer_id ? trainerName.get(r.primary_trainer_id) ?? null : null,
        status: r.status,
      }))
      .sort((a, b) => String(a.startsOn ?? '').localeCompare(String(b.startsOn ?? '')));
  } catch {
    return [];
  }
}
