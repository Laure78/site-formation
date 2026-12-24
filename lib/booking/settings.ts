import 'server-only';
import { createAdminClient } from '@/lib/supabase/admin';
import { BOOKING_DURATION_MINUTES, BOOKING_HOLD_MINUTES, BOOKING_TIMEZONE } from '@/lib/booking/constants';

export type BookingRuntimeSettings = {
  bookingEnabled: boolean;
  windowDays: number;
  durationMinutes: number;
  slotIntervalMinutes: number;
  bufferBeforeMinutes: number;
  bufferAfterMinutes: number;
  minNoticeMinutes: number;
  maxBookingsPerDay: number;
  reminderJ1Enabled: boolean;
  reminderH1Enabled: boolean;
  lunchStart: string | null;
  lunchEnd: string | null;
  holdMinutes: number;
  timezone: string;
  schemaReady: boolean;
};

export type WeeklyAvailability = {
  jour: number;
  heure_debut: string;
  heure_fin: string;
};

const DEFAULTS: BookingRuntimeSettings = {
  bookingEnabled: true,
  windowDays: 45,
  durationMinutes: BOOKING_DURATION_MINUTES,
  slotIntervalMinutes: 30,
  bufferBeforeMinutes: 0,
  bufferAfterMinutes: 0,
  minNoticeMinutes: 120,
  maxBookingsPerDay: 0,
  reminderJ1Enabled: true,
  reminderH1Enabled: false,
  lunchStart: null,
  lunchEnd: null,
  holdMinutes: BOOKING_HOLD_MINUTES,
  timezone: BOOKING_TIMEZONE,
  schemaReady: false,
};

function admin() {
  return createAdminClient();
}

export async function loadBookingSettings(): Promise<BookingRuntimeSettings> {
  try {
    const supabase = admin();
    const { data, error } = await supabase.from('booking_settings').select('*').eq('id', 'default').maybeSingle();
    if (error || !data) return { ...DEFAULTS, schemaReady: false };
    const row = data as Record<string, unknown>;
    return {
      bookingEnabled: row.booking_enabled !== false,
      windowDays: Number(row.booking_window_days ?? 45),
      durationMinutes: Number(row.duration_minutes ?? BOOKING_DURATION_MINUTES),
      slotIntervalMinutes: Number(row.slot_interval_minutes ?? 30),
      bufferBeforeMinutes: Number(row.buffer_before_minutes ?? 0),
      bufferAfterMinutes: Number(row.buffer_after_minutes ?? 0),
      minNoticeMinutes: Number(row.min_notice_minutes ?? 120),
      maxBookingsPerDay: Number(row.max_bookings_per_day ?? 0),
      reminderJ1Enabled: row.reminder_j1_enabled !== false,
      reminderH1Enabled: row.reminder_h1_enabled === true,
      lunchStart: row.lunch_start ? String(row.lunch_start).slice(0, 5) : null,
      lunchEnd: row.lunch_end ? String(row.lunch_end).slice(0, 5) : null,
      holdMinutes: Number(row.hold_minutes ?? BOOKING_HOLD_MINUTES),
      timezone: String(row.timezone ?? BOOKING_TIMEZONE),
      schemaReady: 'booking_enabled' in row || 'duration_minutes' in row,
    };
  } catch {
    return { ...DEFAULTS, schemaReady: false };
  }
}

export async function loadWeeklyAvailabilities(): Promise<WeeklyAvailability[]> {
  const supabase = admin();
  const { data } = await supabase
    .from('availabilities')
    .select('jour, heure_debut, heure_fin')
    .order('jour')
    .order('heure_debut');
  return (data ?? []).map((r) => ({
    jour: Number(r.jour),
    heure_debut: String(r.heure_debut).slice(0, 5),
    heure_fin: String(r.heure_fin).slice(0, 5),
  }));
}

export async function loadBlockedDateKeys(): Promise<string[]> {
  try {
    const supabase = admin();
    const { data, error } = await supabase.from('blocked_dates').select('date_blocked');
    if (error) return [];
    return (data ?? []).map((r) => String(r.date_blocked).slice(0, 10));
  } catch {
    return [];
  }
}

export type BookingException = {
  id: string;
  kind: 'block' | 'open';
  starts_at: string;
  ends_at: string;
  note: string | null;
};

export async function loadBookingExceptions(fromIso: string, toIso: string): Promise<BookingException[]> {
  try {
    const supabase = admin();
    const { data, error } = await supabase
      .from('booking_exceptions')
      .select('id, kind, starts_at, ends_at, note')
      .lt('starts_at', toIso)
      .gt('ends_at', fromIso);
    if (error) return [];
    return (data ?? []) as BookingException[];
  } catch {
    return [];
  }
}
