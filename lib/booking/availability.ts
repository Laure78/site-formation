import 'server-only';
import { createAdminClient } from '@/lib/supabase/admin';
import { BOOKING_ACTIVE_STATUSES } from '@/lib/booking/constants';
import {
  addParisDays,
  parisWallTimeToUtc,
  parisWeekday,
  rangesOverlap,
} from '@/lib/booking/paris-time';
import { parisDateKey } from '@/lib/rdv-datetime';
import {
  loadBlockedDateKeys,
  loadBookingExceptions,
  loadBookingSettings,
  loadWeeklyAvailabilities,
  type BookingRuntimeSettings,
  type WeeklyAvailability,
} from '@/lib/booking/settings';
import { isGoogleBookingReady, queryGoogleFreeBusy } from '@/lib/booking/google-client';

export type PublicSlot = {
  startAt: string;
  endAt: string;
  label: string;
};

export type AvailabilityDay = {
  date: string;
  slots: PublicSlot[];
};

export type AvailabilityResult = {
  ok: boolean;
  ready: boolean;
  reason?: string;
  timezone: string;
  durationMinutes: number;
  days: AvailabilityDay[];
};

type Busy = { start: Date; end: Date };

function hmLabel(iso: string): string {
  return new Date(iso).toLocaleTimeString('fr-FR', {
    timeZone: 'Europe/Paris',
    hour: '2-digit',
    minute: '2-digit',
  });
}

async function loadLocalBusy(fromIso: string, toIso: string, settings: BookingRuntimeSettings): Promise<Busy[]> {
  const supabase = createAdminClient();
  try {
    await supabase.rpc('booking_release_expired_holds');
  } catch {
    /* migration pas encore appliquée */
  }
  const { data } = await supabase
    .from('appointments')
    .select('start_at, end_at, status, buffer_before_minutes, buffer_after_minutes, hold_expires_at')
    .lt('start_at', toIso)
    .gt('end_at', fromIso);

  const now = Date.now();
  const busy: Busy[] = [];
  for (const row of data ?? []) {
    const status = String(row.status ?? 'demande');
    if (!BOOKING_ACTIVE_STATUSES.includes(status as (typeof BOOKING_ACTIVE_STATUSES)[number])) continue;
    if (status === 'temporaire' && row.hold_expires_at && new Date(row.hold_expires_at).getTime() < now) {
      continue;
    }
    const before = Number(row.buffer_before_minutes ?? settings.bufferBeforeMinutes) || 0;
    const after = Number(row.buffer_after_minutes ?? settings.bufferAfterMinutes) || 0;
    busy.push({
      start: new Date(new Date(row.start_at).getTime() - before * 60_000),
      end: new Date(new Date(row.end_at).getTime() + after * 60_000),
    });
  }
  return busy;
}

function dayWindows(
  dateKey: string,
  weekly: WeeklyAvailability[],
  exceptions: { kind: 'block' | 'open'; starts_at: string; ends_at: string }[],
): { start: Date; end: Date }[] {
  const weekday = parisWeekday(dateKey);
  const windows: { start: Date; end: Date }[] = weekly
    .filter((w) => w.jour === weekday)
    .map((w) => ({
      start: parisWallTimeToUtc(dateKey, w.heure_debut),
      end: parisWallTimeToUtc(dateKey, w.heure_fin),
    }));

  const dayStart = parisWallTimeToUtc(dateKey, '00:00');
  const dayEnd = parisWallTimeToUtc(addParisDays(dateKey, 1), '00:00');

  for (const ex of exceptions) {
    const exStart = new Date(ex.starts_at);
    const exEnd = new Date(ex.ends_at);
    if (!rangesOverlap(dayStart, dayEnd, exStart, exEnd)) continue;
    if (ex.kind === 'open') {
      windows.push({
        start: exStart < dayStart ? dayStart : exStart,
        end: exEnd > dayEnd ? dayEnd : exEnd,
      });
    }
  }
  return windows;
}

function isBlockedByException(
  slotStart: Date,
  slotEnd: Date,
  exceptions: { kind: 'block' | 'open'; starts_at: string; ends_at: string }[],
): boolean {
  return exceptions.some(
    (ex) =>
      ex.kind === 'block' &&
      rangesOverlap(slotStart, slotEnd, new Date(ex.starts_at), new Date(ex.ends_at)),
  );
}

function overlapsLunch(
  dateKey: string,
  slotStart: Date,
  slotEnd: Date,
  settings: BookingRuntimeSettings,
): boolean {
  if (!settings.lunchStart || !settings.lunchEnd) return false;
  const lunchStart = parisWallTimeToUtc(dateKey, settings.lunchStart);
  const lunchEnd = parisWallTimeToUtc(dateKey, settings.lunchEnd);
  return rangesOverlap(slotStart, slotEnd, lunchStart, lunchEnd);
}

export async function computeAvailability(params?: {
  fromDate?: string;
  toDate?: string;
}): Promise<AvailabilityResult> {
  const settings = await loadBookingSettings();
  const timezone = settings.timezone;

  if (!settings.schemaReady) {
    return {
      ok: true,
      ready: false,
      reason:
        "L'agenda intégré n'est pas encore activé. Aucun créneau n'est proposé tant que les disponibilités n'ont pas pu être vérifiées.",
      timezone,
      durationMinutes: settings.durationMinutes,
      days: [],
    };
  }

  if (!settings.bookingEnabled) {
    return {
      ok: true,
      ready: false,
      reason: 'Les réservations sont temporairement suspendues.',
      timezone,
      durationMinutes: settings.durationMinutes,
      days: [],
    };
  }

  const googleReady = await isGoogleBookingReady();
  if (!googleReady) {
    return {
      ok: true,
      ready: false,
      reason:
        "L'agenda n'est pas encore connecté. Aucun créneau n'est proposé tant que les disponibilités n'ont pas pu être vérifiées.",
      timezone,
      durationMinutes: settings.durationMinutes,
      days: [],
    };
  }

  const today = parisDateKey();
  const fromDate = params?.fromDate && params.fromDate > today ? params.fromDate : today;
  const last = addParisDays(today, settings.windowDays);
  const toDate = params?.toDate && params.toDate < last ? params.toDate : last;

  const rangeStart = parisWallTimeToUtc(fromDate, '00:00');
  const rangeEnd = parisWallTimeToUtc(addParisDays(toDate, 1), '00:00');

  const google = await queryGoogleFreeBusy(rangeStart, rangeEnd);
  if (!google.ok) {
    return {
      ok: false,
      ready: false,
      reason: "Les disponibilités n'ont pas pu être vérifiées. Merci de réessayer dans un instant.",
      timezone,
      durationMinutes: settings.durationMinutes,
      days: [],
    };
  }

  const [weekly, blocked, exceptions, localBusy] = await Promise.all([
    loadWeeklyAvailabilities(),
    loadBlockedDateKeys(),
    loadBookingExceptions(rangeStart.toISOString(), rangeEnd.toISOString()),
    loadLocalBusy(rangeStart.toISOString(), rangeEnd.toISOString(), settings),
  ]);

  const googleBusy: Busy[] = google.busy.map((b) => ({
    start: new Date(b.start.getTime() - settings.bufferBeforeMinutes * 60_000),
    end: new Date(b.end.getTime() + settings.bufferAfterMinutes * 60_000),
  }));
  const allBusy = [...localBusy, ...googleBusy];

  const minStart = new Date(Date.now() + settings.minNoticeMinutes * 60_000);
  const days: AvailabilityDay[] = [];

  for (let cursor = fromDate; cursor <= toDate; cursor = addParisDays(cursor, 1)) {
    if (blocked.includes(cursor)) {
      days.push({ date: cursor, slots: [] });
      continue;
    }
    const windows = dayWindows(cursor, weekly, exceptions);
    const slots: PublicSlot[] = [];
    const duration = settings.durationMinutes;
    const step = Math.max(settings.slotIntervalMinutes, 5);

    for (const window of windows) {
      let t = window.start.getTime();
      const endMs = window.end.getTime();
      while (t + duration * 60_000 <= endMs) {
        const slotStart = new Date(t);
        const slotEnd = new Date(t + duration * 60_000);
        const bufferedStart = new Date(slotStart.getTime() - settings.bufferBeforeMinutes * 60_000);
        const bufferedEnd = new Date(slotEnd.getTime() + settings.bufferAfterMinutes * 60_000);
        const free =
          slotStart >= minStart &&
          !overlapsLunch(cursor, slotStart, slotEnd, settings) &&
          !isBlockedByException(bufferedStart, bufferedEnd, exceptions) &&
          !allBusy.some((b) => rangesOverlap(bufferedStart, bufferedEnd, b.start, b.end));
        if (free) {
          slots.push({
            startAt: slotStart.toISOString(),
            endAt: slotEnd.toISOString(),
            label: hmLabel(slotStart.toISOString()),
          });
        }
        t += step * 60_000;
      }
    }

    slots.sort((a, b) => a.startAt.localeCompare(b.startAt));
    const unique = slots.filter((s, i, arr) => i === 0 || arr[i - 1]?.startAt !== s.startAt);

    if (settings.maxBookingsPerDay > 0) {
      const bookedToday = (await countActiveOnParisDay(cursor)) >= settings.maxBookingsPerDay;
      days.push({ date: cursor, slots: bookedToday ? [] : unique });
    } else {
      days.push({ date: cursor, slots: unique });
    }
  }

  return {
    ok: true,
    ready: true,
    timezone,
    durationMinutes: settings.durationMinutes,
    days,
  };
}

async function countActiveOnParisDay(dateKey: string): Promise<number> {
  const supabase = createAdminClient();
  const start = parisWallTimeToUtc(dateKey, '00:00').toISOString();
  const end = parisWallTimeToUtc(addParisDays(dateKey, 1), '00:00').toISOString();
  const { data } = await supabase
    .from('appointments')
    .select('id, status')
    .gte('start_at', start)
    .lt('start_at', end);
  return (data ?? []).filter((r) =>
    BOOKING_ACTIVE_STATUSES.includes(String(r.status) as (typeof BOOKING_ACTIVE_STATUSES)[number]),
  ).length;
}

export async function isSlotCurrentlyAvailable(startAt: string, endAt: string): Promise<boolean> {
  const date = parisDateKey(new Date(startAt));
  const result = await computeAvailability({ fromDate: date, toDate: date });
  if (!result.ok || !result.ready) return false;
  return result.days.some((d) => d.slots.some((s) => s.startAt === startAt && s.endAt === endAt));
}

export async function nextPublicSlots(limit = 3): Promise<PublicSlot[]> {
  const result = await computeAvailability();
  if (!result.ok || !result.ready) return [];
  const slots: PublicSlot[] = [];
  for (const day of result.days) {
    for (const slot of day.slots) {
      slots.push(slot);
      if (slots.length >= limit) return slots;
    }
  }
  return slots;
}

