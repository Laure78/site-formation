/**
 * Calendrier des sessions collectives — fuseau Europe/Paris.
 * Une date trop proche (moins d’un mois) n’est pas publiée.
 */

export function calendarDateParis(at: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(at);
}

/** Ajoute un mois calendaire à une date ISO (YYYY-MM-DD). */
export function addOneCalendarMonthIso(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const next = new Date(Date.UTC(year, month - 1, day));
  next.setUTCMonth(next.getUTCMonth() + 1);
  return next.toISOString().slice(0, 10);
}

export function minPublishableSessionDateIso(at: Date = new Date()): string {
  return addOneCalendarMonthIso(calendarDateParis(at));
}

export function isSessionDatePast(sessionDate: string, at: Date = new Date()): boolean {
  return sessionDate < calendarDateParis(at);
}

export function isSessionDateUpcoming(sessionDate: string, at: Date = new Date()): boolean {
  return Boolean(sessionDate) && !isSessionDatePast(sessionDate, at);
}

/** True si la date est au moins à un mois calendaire d’aujourd’hui. */
export function isSessionDatePublishable(sessionDate: string, at: Date = new Date()): boolean {
  return sessionDate >= minPublishableSessionDateIso(at);
}

export type SessionAPublierLigne = {
  formation: string;
  date: string;
  horaires: string;
  places: number | null;
  raw: string;
};

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const FR_DATE = /^(\d{1,2})[/.](\d{1,2})[/.](\d{4})$/;

export function parseSessionDateIso(value: string): string | null {
  const trimmed = value.trim();
  if (ISO_DATE.test(trimmed)) return trimmed;
  const fr = trimmed.match(FR_DATE);
  if (!fr) return null;
  const day = fr[1].padStart(2, '0');
  const month = fr[2].padStart(2, '0');
  return `${fr[3]}-${month}-${day}`;
}

/** Parse `[formation | date | horaires | places]`, une session par ligne. */
export function parseSessionsAPublier(text: string): SessionAPublierLigne[] {
  const rows: SessionAPublierLigne[] = [];
  for (const rawLine of text.split(/\r?\n/)) {
    const raw = rawLine.trim();
    if (!raw || raw.startsWith('#') || raw.startsWith('[')) continue;
    const parts = raw.split('|').map((p) => p.trim());
    if (parts.length < 2) continue;
    const date = parseSessionDateIso(parts[1] ?? '');
    if (!date) continue;
    const placesRaw = parts[3]?.replace(/[^\d]/g, '') ?? '';
    const places = placesRaw ? Number(placesRaw) : null;
    rows.push({
      formation: parts[0] ?? '',
      date,
      horaires: parts[2] ?? '',
      places: places != null && Number.isFinite(places) && places > 0 ? places : null,
      raw,
    });
  }
  return rows;
}
