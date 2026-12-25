import { parisCalendarDate, parseAoDeadline } from '@/lib/ao/deadline';
import { aoSourceLabel } from '@/lib/ao/display';
import { displayAvisTitre } from '@/lib/ao/localized';
import {
  hubSnapshot,
  listAvis,
  listAvisPaginated,
  type AoAvisRow,
} from '@/lib/ao/queries';
import { aoPathAvis, avisPublicId } from '@/lib/ao/routes';

const PREVIEW_LIMIT = 3;
const MIN_DAYS_UNTIL_DEADLINE = 7;

export type AccueilVeilleAoCard = {
  href: string;
  titre: string;
  titreToutMajuscules: boolean;
  acheteurLigne: string | null;
  dateLimiteLabel: string | null;
  sourceLabel: string | null;
};

export type AccueilVeilleAoHomeData = {
  count: number;
  synchroLabel: string | null;
  cards: AccueilVeilleAoCard[];
};

function calendarDaysUntil(dateLimite: string, now: Date): number | null {
  const parsed = parseAoDeadline(dateLimite);
  if (!parsed?.calendarDate) return null;
  const today = parisCalendarDate(now);
  const start = Date.parse(`${today}T00:00:00Z`);
  const end = Date.parse(`${parsed.calendarDate}T00:00:00Z`);
  if (Number.isNaN(start) || Number.isNaN(end)) return null;
  return Math.round((end - start) / 86_400_000);
}

function formatCalendarFr(iso: string | null | undefined): string | null {
  if (!iso) return null;
  const parsed = parseAoDeadline(iso);
  const calendar = parsed?.calendarDate;
  if (!calendar) return null;
  const [year, month, day] = calendar.split('-').map(Number);
  if (!year || !month || !day) return null;
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function publicationTime(row: AoAvisRow): number | null {
  if (!row.date_publication) return null;
  const t = Date.parse(row.date_publication);
  return Number.isNaN(t) ? null : t;
}

function deadlineTime(row: AoAvisRow): number {
  const parsed = parseAoDeadline(row.date_limite);
  if (parsed?.instant) return parsed.instant.getTime();
  if (parsed?.calendarDate) {
    const t = Date.parse(`${parsed.calendarDate}T00:00:00Z`);
    return Number.isNaN(t) ? Number.POSITIVE_INFINITY : t;
  }
  return Number.POSITIVE_INFINITY;
}

function isTitreToutMajuscules(titre: string): boolean {
  const letters = titre.replace(/[^\p{L}]/gu, '');
  return letters.length > 0 && letters === letters.toLocaleUpperCase('fr-FR');
}

function acheteurLigne(row: AoAvisRow): string | null {
  const acheteur = row.acheteur?.trim() || '';
  const dept = row.departement?.trim() || '';
  if (acheteur && dept) return `${acheteur} (${dept})`;
  if (acheteur) return acheteur;
  if (dept) return dept;
  return null;
}

function toCard(row: AoAvisRow): AccueilVeilleAoCard | null {
  const titre = displayAvisTitre(row).trim();
  if (!titre) return null;
  return {
    href: aoPathAvis(avisPublicId(row)),
    titre,
    titreToutMajuscules: isTitreToutMajuscules(titre),
    acheteurLigne: acheteurLigne(row),
    dateLimiteLabel: formatCalendarFr(row.date_limite),
    sourceLabel: row.source ? aoSourceLabel(row.source) : null,
  };
}

function sortPreviewRows(rows: AoAvisRow[]): AoAvisRow[] {
  const anyPublication = rows.some((row) => publicationTime(row) != null);
  return [...rows].sort((a, b) => {
    if (anyPublication) {
      const pa = publicationTime(a);
      const pb = publicationTime(b);
      if (pa != null && pb != null && pb !== pa) return pb - pa;
      if (pa != null && pb == null) return -1;
      if (pa == null && pb != null) return 1;
    }
    const da = deadlineTime(a);
    const db = deadlineTime(b);
    if (da !== db) return da - db;
    return avisPublicId(a).localeCompare(avisPublicId(b));
  });
}

function pickPreviewRows(sorted: AoAvisRow[]): AoAvisRow[] {
  const selected = sorted.slice(0, PREVIEW_LIMIT);
  if (selected.some((row) => row.famille === 'travaux')) return selected;
  const travaux = sorted.find((row) => row.famille === 'travaux');
  if (!travaux) return selected;
  if (selected.length < PREVIEW_LIMIT) return [...selected, travaux];
  return [...selected.slice(0, PREVIEW_LIMIT - 1), travaux];
}

/**
 * Aperçu accueil : même corpus / cache (`avis`, 1 h) que le hub.
 * Compteur = consultations ouvertes IDF, toutes familles, dédoublonnées comme la liste.
 */
export async function getAccueilVeilleAoHome(
  now: Date = new Date(),
): Promise<AccueilVeilleAoHomeData | null> {
  try {
    const [snap, listPage, openIdf] = await Promise.all([
      hubSnapshot(),
      listAvisPaginated({
        famille: null,
        zone: 'idf',
        statut: 'en_cours',
        orderByLimite: true,
        page: 1,
        pageSize: 1,
      }),
      listAvis({
        famille: null,
        zone: 'idf',
        statut: 'en_cours',
        collapseListingDuplicates: true,
      }),
    ]);

    const eligible = openIdf.filter((row) => {
      if (!row.date_limite) return false;
      const days = calendarDaysUntil(row.date_limite, now);
      return days != null && days >= MIN_DAYS_UNTIL_DEADLINE;
    });

    const cards = pickPreviewRows(sortPreviewRows(eligible))
      .map(toCard)
      .filter((card): card is AccueilVeilleAoCard => card != null);

    if (cards.length === 0) return null;

    return {
      count: listPage.total,
      synchroLabel: formatCalendarFr(snap.maj),
      cards,
    };
  } catch {
    return null;
  }
}
