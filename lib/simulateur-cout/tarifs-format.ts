/**
 * Tarifs catalogue par format — lus dans SITE_TARIFS, jamais dupliqués.
 * 4 h : toujours 150 € HT / participant (même si un programme est choisi).
 */

import { SITE_TARIFS } from '@/lib/site-config';
import {
  SESSION_MIN_FACTURATION_NIVEAU_2_3,
  TARIF_JOURNEE_NIVEAU_2_3_PLANCHER_HT,
} from '@/lib/tarifs-catalogue-participant';
import type { SimulateurDureeHeures } from '@/lib/simulateur-cout/types';

export const SIMULATEUR_CAPACITE_MAX = 12 as const;
export const SIMULATEUR_INTRA_4H_MIN_PARTICIPANTS = 8 as const;

export function tarifHtParticipantPourDuree(heures: SimulateurDureeHeures): number {
  if (heures === 4) return SITE_TARIFS.participant4hNiveau1;
  if (heures === 7) return SITE_TARIFS.participant7hJournee;
  return SITE_TARIFS.participant14hApprofondi;
}

export function tarifCentimesParticipantPourDuree(heures: SimulateurDureeHeures): number {
  return Math.round(tarifHtParticipantPourDuree(heures) * 100);
}

export function joursPedagogiques(heures: SimulateurDureeHeures): number {
  if (heures === 14) return 2;
  return 1;
}

export function minFacturationParticipantsIntra(
  heures: SimulateurDureeHeures,
): number | null {
  if (heures === 7 || heures === 14) return SESSION_MIN_FACTURATION_NIVEAU_2_3;
  return null;
}

/** Plancher intra 7 h = 1 550 € HT ; 14 h = 3 100 € HT. */
export function minFacturationCentimesIntra(heures: SimulateurDureeHeures): number | null {
  const minParticipants = minFacturationParticipantsIntra(heures);
  if (minParticipants == null) return null;
  if (heures === 7) return Math.round(TARIF_JOURNEE_NIVEAU_2_3_PLANCHER_HT * 100);
  return minParticipants * tarifCentimesParticipantPourDuree(14);
}

export function parseDureeHeuresSimulateur(value: number | null): SimulateurDureeHeures | null {
  if (value === 4 || value === 7 || value === 14) return value;
  return null;
}
