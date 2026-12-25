import 'server-only';
import { addParisDays, hmFromMinutes, minutesFromHm, parisWallTimeToUtc, parisWeekday, rangesOverlap } from '@/lib/booking/paris-time';
import { parisDateKey } from '@/lib/rdv-datetime';
import {
  loadBlockedDateKeys,
  loadBookingExceptions,
  loadBookingSettings,
  loadWeeklyAvailabilities,
} from '@/lib/booking/settings';
import type { AvailabilityResult } from '@/lib/booking/availability';

/** Aperçu local uniquement — jamais utilisé en production. */
export async function computePreviewAvailability(): Promise<AvailabilityResult> {
  const settings = await loadBookingSettings();
  const today = parisDateKey();
  const last = addParisDays(today, Math.min(settings.windowDays, 21));
  const rangeStart = parisWallTimeToUtc(today, '00:00');
  const rangeEnd = parisWallTimeToUtc(addParisDays(last, 1), '00:00');
  const [weekly, blocked, exceptions] = await Promise.all([
    loadWeeklyAvailabilities(),
    loadBlockedDateKeys(),
    loadBookingExceptions(rangeStart.toISOString(), rangeEnd.toISOString()),
  ]);
  const days = [];
  for (let i = 0; i <= Math.min(settings.windowDays, 21); i++) {
    const date = addParisDays(today, i);
    const weekday = parisWeekday(date);
    const slots: AvailabilityResult['days'][number]['slots'] = [];
    if (blocked.includes(date)) {
      days.push({ date, slots });
      continue;
    }
    for (const block of weekly.filter((w) => w.jour === weekday)) {
      for (
        let m = minutesFromHm(block.heure_debut);
        m + settings.durationMinutes <= minutesFromHm(block.heure_fin);
        m += settings.slotIntervalMinutes
      ) {
        const start = parisWallTimeToUtc(date, hmFromMinutes(m));
        if (start.getTime() < Date.now() + settings.minNoticeMinutes * 60_000) continue;
        const end = new Date(start.getTime() + settings.durationMinutes * 60_000);
        const blockedByException = exceptions.some(
          (ex) =>
            ex.kind === 'block' && rangesOverlap(start, end, new Date(ex.starts_at), new Date(ex.ends_at)),
        );
        if (blockedByException) continue;
        if (settings.lunchStart && settings.lunchEnd) {
          const lunchStart = parisWallTimeToUtc(date, settings.lunchStart);
          const lunchEnd = parisWallTimeToUtc(date, settings.lunchEnd);
          if (rangesOverlap(start, end, lunchStart, lunchEnd)) continue;
        }
        if (slots.some((s) => s.startAt === start.toISOString())) continue;
        slots.push({
          startAt: start.toISOString(),
          endAt: end.toISOString(),
          label: start.toLocaleTimeString('fr-FR', {
            timeZone: 'Europe/Paris',
            hour: '2-digit',
            minute: '2-digit',
          }),
        });
      }
    }
    const dayStart = parisWallTimeToUtc(date, '00:00');
    const dayEnd = parisWallTimeToUtc(addParisDays(date, 1), '00:00');
    for (const ex of exceptions.filter((item) => item.kind === 'open')) {
      const exStart = new Date(ex.starts_at);
      const exEnd = new Date(ex.ends_at);
      if (!rangesOverlap(dayStart, dayEnd, exStart, exEnd)) continue;
      const winStart = exStart < dayStart ? dayStart : exStart;
      const winEnd = exEnd > dayEnd ? dayEnd : exEnd;
      for (let t = winStart.getTime(); t + settings.durationMinutes * 60_000 <= winEnd.getTime(); t += settings.slotIntervalMinutes * 60_000) {
        const start = new Date(t);
        if (start.getTime() < Date.now() + settings.minNoticeMinutes * 60_000) continue;
        const end = new Date(start.getTime() + settings.durationMinutes * 60_000);
        const blockedByException = exceptions.some(
          (item) =>
            item.kind === 'block' && rangesOverlap(start, end, new Date(item.starts_at), new Date(item.ends_at)),
        );
        if (blockedByException) continue;
        if (settings.lunchStart && settings.lunchEnd) {
          const lunchStart = parisWallTimeToUtc(date, settings.lunchStart);
          const lunchEnd = parisWallTimeToUtc(date, settings.lunchEnd);
          if (rangesOverlap(start, end, lunchStart, lunchEnd)) continue;
        }
        if (slots.some((s) => s.startAt === start.toISOString())) continue;
        slots.push({
          startAt: start.toISOString(),
          endAt: end.toISOString(),
          label: start.toLocaleTimeString('fr-FR', {
            timeZone: 'Europe/Paris',
            hour: '2-digit',
            minute: '2-digit',
          }),
        });
      }
    }
    slots.sort((a, b) => a.startAt.localeCompare(b.startAt));
    days.push({ date, slots });
  }
  return {
    ok: true,
    ready: true,
    timezone: 'Europe/Paris',
    durationMinutes: settings.durationMinutes,
    days,
  };
}
