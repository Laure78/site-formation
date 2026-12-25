/**
 * Prochaine session collective par formation — réutilisable accueil, catalogue, fiches.
 */
import { loadDatesLieuxConfirmedSessions } from '@/lib/dates-lieux/public-sessions';
import { datesLieuxSessionLieu } from '@/lib/dates-lieux/lieu';
import type { DatesLieuxSessionRow } from '@/lib/dates-lieux/types';

export type ProchaineSessionFormation = {
  formationSlug: string;
  formationCode: string;
  formationTitle: string;
  formationHref: string;
  sessionDate: string;
  scheduleText: string | null;
  lieu: string;
  tarifParticipantHt: number;
};

function toProchaine(row: DatesLieuxSessionRow): ProchaineSessionFormation {
  return {
    formationSlug: row.formationSlug,
    formationCode: row.formationCode,
    formationTitle: row.formationTitle,
    formationHref: row.formationHref,
    sessionDate: row.sessionDate,
    scheduleText: row.scheduleText,
    lieu: datesLieuxSessionLieu(row),
    tarifParticipantHt: row.tarifParticipantHt,
  };
}

/** Une entrée par slug : la session datée la plus proche, sessions passées exclues. */
export async function getProchaineSessionParFormation(): Promise<
  Record<string, ProchaineSessionFormation>
> {
  const sessions = await loadDatesLieuxConfirmedSessions();
  const out: Record<string, ProchaineSessionFormation> = {};
  for (const row of sessions) {
    if (out[row.formationSlug]) continue;
    out[row.formationSlug] = toProchaine(row);
  }
  return out;
}

export async function getProchaineSessionPourFormation(
  slug: string,
): Promise<ProchaineSessionFormation | null> {
  const map = await getProchaineSessionParFormation();
  return map[slug] ?? null;
}
