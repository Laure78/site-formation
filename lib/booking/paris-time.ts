/**
 * Conversion Europe/Paris ↔ UTC, changements d'heure inclus.
 */

import { BOOKING_TIMEZONE } from '@/lib/booking/constants';
import { parisDateKey } from '@/lib/rdv-datetime';

export function parisWeekday(dateKey: string): number {
  const utc = parisWallTimeToUtc(dateKey, '12:00');
  const wd = new Intl.DateTimeFormat('en-US', {
    timeZone: BOOKING_TIMEZONE,
    weekday: 'short',
  }).format(utc);
  const map: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };
  return map[wd] ?? 0;
}

export function parisHm(instant: Date): string {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: BOOKING_TIMEZONE,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(instant);
  const h = parts.find((p) => p.type === 'hour')?.value ?? '00';
  const m = parts.find((p) => p.type === 'minute')?.value ?? '00';
  return `${h.padStart(2, '0')}:${m.padStart(2, '0')}`;
}

/** Instant UTC correspondant à une heure civile Europe/Paris. */
export function parisWallTimeToUtc(dateKey: string, hm: string): Date {
  const [year, month, day] = dateKey.split('-').map(Number);
  const [hour, minute] = hm.split(':').map(Number);
  let utc = Date.UTC(year, month - 1, day, hour, minute, 0);
  for (let i = 0; i < 4; i++) {
    const probe = new Date(utc);
    const shownDate = parisDateKey(probe);
    const shownHm = parisHm(probe);
    if (shownDate === dateKey && shownHm === `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`) {
      return probe;
    }
    const [sh, sm] = shownHm.split(':').map(Number);
    const wanted = hour * 60 + minute;
    const got = sh * 60 + sm;
    let deltaMin = wanted - got;
    if (shownDate < dateKey) deltaMin += 24 * 60;
    if (shownDate > dateKey) deltaMin -= 24 * 60;
    utc += deltaMin * 60_000;
  }
  return new Date(utc);
}

export function addParisDays(dateKey: string, days: number): string {
  const noon = parisWallTimeToUtc(dateKey, '12:00');
  return parisDateKey(new Date(noon.getTime() + days * 24 * 3600_000));
}

export function compareDateKeys(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

export function minutesFromHm(hm: string): number {
  const [h, m] = hm.split(':').map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
}

export function hmFromMinutes(total: number): string {
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function rangesOverlap(
  aStart: Date,
  aEnd: Date,
  bStart: Date,
  bEnd: Date,
): boolean {
  return aStart < bEnd && bStart < aEnd;
}
