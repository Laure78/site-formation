import { createAdminClient } from '@/lib/supabase/admin';

export type PilotageSession = {
  id: string;
  name: string;
  starts_on: string | null;
  schedule_text: string | null;
  status: string;
  location_city: string | null;
};

function parisISODate(d = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Paris',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(d);
}

function addDaysISO(iso: string, days: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

export async function loadPilotageSessions(): Promise<{
  available: boolean;
  today: string;
  weekEnd: string;
  todaySessions: PilotageSession[];
  weekSessions: PilotageSession[];
  toPrepare: PilotageSession[];
  toConfirm: PilotageSession[];
  toClose: PilotageSession[];
  trainersThisWeek: number;
  participantsThisWeek: number;
}> {
  const today = parisISODate();
  const weekEnd = addDaysISO(today, 6);
  const empty = {
    available: false,
    today,
    weekEnd,
    todaySessions: [] as PilotageSession[],
    weekSessions: [] as PilotageSession[],
    toPrepare: [] as PilotageSession[],
    toConfirm: [] as PilotageSession[],
    toClose: [] as PilotageSession[],
    trainersThisWeek: 0,
    participantsThisWeek: 0,
  };

  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('training_sessions')
      .select('id, name, starts_on, ends_on, schedule_text, status, location_city, primary_trainer_id')
      .is('archived_at', null)
      .neq('status', 'annulee')
      .order('starts_on', { ascending: true })
      .limit(200);
    if (error) return empty;

    const rows = (data ?? []) as (PilotageSession & {
      ends_on: string | null;
      primary_trainer_id: string | null;
    })[];

    const overlaps = (s: { starts_on: string | null; ends_on: string | null }, from: string, to: string) => {
      if (!s.starts_on) return false;
      const end = s.ends_on ?? s.starts_on;
      return s.starts_on <= to && end >= from;
    };

    const todaySessions = rows.filter((s) => overlaps(s, today, today));
    const weekSessions = rows.filter((s) => overlaps(s, today, weekEnd));
    const toPrepare = rows.filter((s) => s.status === 'brouillon' || s.status === 'a_preparer');
    const toConfirm = rows.filter((s) => s.status === 'planifiee');
    const toClose = rows.filter((s) => s.status === 'terminee');

    const trainerIds = new Set(
      weekSessions.map((s) => s.primary_trainer_id).filter((id): id is string => Boolean(id))
    );

    let participantsThisWeek = 0;
    if (weekSessions.length) {
      const { count } = await supabase
        .from('training_session_participants')
        .select('id', { count: 'exact', head: true })
        .in(
          'session_id',
          weekSessions.map((s) => s.id)
        )
        .neq('status', 'annule');
      participantsThisWeek = count ?? 0;
    }

    return {
      available: true,
      today,
      weekEnd,
      todaySessions,
      weekSessions,
      toPrepare,
      toConfirm,
      toClose,
      trainersThisWeek: trainerIds.size,
      participantsThisWeek,
    };
  } catch {
    return empty;
  }
}
