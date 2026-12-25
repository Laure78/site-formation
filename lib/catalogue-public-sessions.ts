/**
 * Sessions collectives publiques — dates issues de la source dates-et-lieux.
 * Aucune donnée inventée (lieu, places) : uniquement ce qui est enregistré.
 */
import { loadDatesLieuxConfirmedSessions } from '@/lib/dates-lieux/public-sessions';

export type CataloguePublicSession = {
  courseId: string;
  slug: string;
  title: string;
  /** Date de session telle qu’enregistrée (ISO date). */
  sessionEndsOn: string;
};

export async function getCataloguePublicSessionsForSlug(
  slug: string,
): Promise<CataloguePublicSession[]> {
  const sessions = await loadDatesLieuxConfirmedSessions();
  return sessions
    .filter((row) => row.formationSlug === slug)
    .map((row) => ({
      courseId: row.id,
      slug: row.formationSlug,
      title: row.formationTitle,
      sessionEndsOn: row.sessionDate,
    }));
}

export { formatSessionDateFr } from '@/lib/session-date-format';
