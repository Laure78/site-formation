/**
 * Échéances AO — parsing, fuseau, date seule vs horodatage.
 * Une date seule n’est jamais convertie en 23:59.
 * Horloge injectable pour les tests (avant / pendant / après échéance).
 */

const PARIS = 'Europe/Paris';

export type AoDeadlineKind = 'datetime' | 'date-only' | 'unknown';

export type AoParsedDeadline = {
  raw: string;
  kind: AoDeadlineKind;
  /** Instant comparable ; null si date seule ou invalide. */
  instant: Date | null;
  /** YYYY-MM-DD calendaire (Paris si horodatage, sinon la date source). */
  calendarDate: string | null;
  hasTime: boolean;
};

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

/** Date calendaire Europe/Paris pour un instant. */
export function parisCalendarDate(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: PARIS,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const y = parts.find((p) => p.type === 'year')?.value;
  const m = parts.find((p) => p.type === 'month')?.value;
  const d = parts.find((p) => p.type === 'day')?.value;
  if (!y || !m || !d) {
    return `${now.getUTCFullYear()}-${pad(now.getUTCMonth() + 1)}-${pad(now.getUTCDate())}`;
  }
  return `${y}-${m}-${d}`;
}

/**
 * Normalise les formes BOAMP / TED :
 * - 2026-12-21T12:00:00+00:00
 * - 2027-01-12+02:00 (date + offset, sans heure)
 * - 2026-12-15+01:00
 * - 2026-12-21
 */
export function parseAoDeadline(
  raw: string | null | undefined
): AoParsedDeadline | null {
  if (!raw) return null;
  const s = String(raw).trim();
  if (!s) return null;

  const dateOnlyOffset = s.match(
    /^(\d{4}-\d{2}-\d{2})([+-]\d{2}:\d{2}|Z)$/
  );
  if (dateOnlyOffset) {
    return {
      raw: s,
      kind: 'date-only',
      instant: null,
      calendarDate: dateOnlyOffset[1],
      hasTime: false,
    };
  }

  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) {
    return {
      raw: s,
      kind: 'date-only',
      instant: null,
      calendarDate: s,
      hasTime: false,
    };
  }

  const hasTime = /T\d{2}:\d{2}/.test(s) || /\d{2}:\d{2}:\d{2}/.test(s);
  const instant = new Date(s);
  if (Number.isNaN(instant.getTime())) {
    return {
      raw: s,
      kind: 'unknown',
      instant: null,
      calendarDate: s.slice(0, 10).match(/^\d{4}-\d{2}-\d{2}$/)
        ? s.slice(0, 10)
        : null,
      hasTime: false,
    };
  }

  if (!hasTime) {
    return {
      raw: s,
      kind: 'date-only',
      instant: null,
      calendarDate: parisCalendarDate(instant),
      hasTime: false,
    };
  }

  return {
    raw: s,
    kind: 'datetime',
    instant,
    calendarDate: parisCalendarDate(instant),
    hasTime: true,
  };
}

/**
 * Valeur stockable en `timestamptz`.
 * TED publie souvent `2027-01-20+01:00` ou `2026-12-22-04:00` (date + offset, sans heure) :
 * Postgres refuse le signe moins. On conserve alors la date calendaire seule.
 * Une date seule n’est jamais convertie en 23:59.
 */
export function normalizeAoDeadlineForStorage(
  raw: string | null | undefined
): string | null {
  const parsed = parseAoDeadline(raw);
  if (!parsed) return null;
  if (parsed.kind === 'date-only' && parsed.calendarDate) {
    return parsed.calendarDate;
  }
  if (parsed.kind === 'datetime' && parsed.instant) {
    return parsed.instant.toISOString();
  }
  return parsed.calendarDate;
}

/** Combine une date TED/BOAMP et une heure séparée si les deux existent. */
export function combineDateAndTime(
  dateRaw: string | null | undefined,
  timeRaw: string | null | undefined
): string | null {
  if (!dateRaw) return timeRaw || null;
  const date = String(dateRaw).trim();
  const time = timeRaw ? String(timeRaw).trim() : '';
  if (!time) return date || null;
  const day = date.slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return date;
  const timeMatch = time.match(/^(\d{2}:\d{2}(?::\d{2})?)(.*)$/);
  if (!timeMatch) return date;
  const offset =
    timeMatch[2] ||
    (date.match(/([+-]\d{2}:\d{2}|Z)$/)?.[1] ?? '');
  return `${day}T${timeMatch[1]}${offset}`;
}

/**
 * True si l’échéance applicable est atteinte ou dépassée.
 * Date seule : close uniquement après le jour calendaire Paris (pas de 23:59 inventé).
 * Instant : close dès que now >= instant.
 */
export function isDeadlineReached(
  raw: string | null | undefined,
  now: Date = new Date()
): boolean {
  const parsed = parseAoDeadline(raw);
  if (!parsed || parsed.kind === 'unknown') return false;
  if (parsed.kind === 'datetime' && parsed.instant) {
    return parsed.instant.getTime() <= now.getTime();
  }
  if (parsed.calendarDate) {
    return parsed.calendarDate < parisCalendarDate(now);
  }
  return false;
}

/** Échéance encore utilisable pour un tri / affichage de délai exact. */
export function deadlineHasExactTime(raw: string | null | undefined): boolean {
  return parseAoDeadline(raw)?.hasTime === true;
}

/**
 * Parmi plusieurs échéances de lots : si au moins une est encore ouverte,
 * retenir la plus proche encore ouverte ; sinon la plus récente déjà passée.
 */
export function pickApplicableDeadline(
  values: Array<string | null | undefined>,
  now: Date = new Date()
): string | null {
  const cleaned = values
    .map((v) => (v ? String(v).trim() : ''))
    .filter(Boolean);
  if (cleaned.length === 0) return null;

  const open = cleaned.filter((v) => !isDeadlineReached(v, now));
  const pool = open.length > 0 ? open : cleaned;

  const scored = pool.map((v) => {
    const p = parseAoDeadline(v);
    const t = p?.instant?.getTime() ?? (p?.calendarDate ? Date.parse(`${p.calendarDate}T00:00:00Z`) : Number.NaN);
    return { v, t };
  });
  scored.sort((a, b) => {
    if (Number.isNaN(a.t) && Number.isNaN(b.t)) return a.v.localeCompare(b.v);
    if (Number.isNaN(a.t)) return 1;
    if (Number.isNaN(b.t)) return -1;
    return open.length > 0 ? a.t - b.t : b.t - a.t;
  });
  return scored[0]?.v ?? cleaned[0];
}
