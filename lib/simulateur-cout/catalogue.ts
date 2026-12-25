/**
 * Catalogue du simulateur — dérivé de `data/formations.ts` et des règles tarifaires publiées.
 * Une mise à jour de `SITE_TARIFS` / fiches se répercute ici.
 */

import {
  formationHref,
  getFormationBySlug,
  type Formation,
} from '@/data/formations';
import { getPublishedFormations } from '@/lib/formation-catalogue-visibility';
import {
  SESSION_MIN_FACTURATION_NIVEAU_2_3,
} from '@/lib/tarifs-catalogue-participant';
import type {
  SimulateurDureeHeures,
  SimulateurProgramme,
} from '@/lib/simulateur-cout/types';

const MODALITES = ['intra', 'collective'] as const;

function parseDureeHeures(duree: string): SimulateurDureeHeures | null {
  if (duree.startsWith('4')) return 4;
  if (duree.startsWith('7')) return 7;
  if (duree.includes('14')) return 14;
  return null;
}

function dureeJours(heures: SimulateurDureeHeures): number {
  if (heures === 4) return 0.5;
  if (heures === 7) return 1;
  return 2;
}

function toProgramme(formation: Formation): SimulateurProgramme | null {
  const dureeHeures = parseDureeHeures(formation.duree);
  if (!dureeHeures) return null;

  const tarifHt = formation.tarifParticipantHt;
  const tarifCentimes =
    typeof tarifHt === 'number' && tarifHt > 0 ? Math.round(tarifHt * 100) : null;

  const niveau23 = formation.niveau === 2 || formation.niveau === 3;
  const minFacturationParticipants = niveau23 ? SESSION_MIN_FACTURATION_NIVEAU_2_3 : null;
  const minFacturationCentimes =
    minFacturationParticipants != null && tarifCentimes != null
      ? minFacturationParticipants * tarifCentimes
      : null;

  return {
    id: formation.code,
    slug: formation.slug,
    titre: formation.titre,
    niveau: formation.niveau,
    niveauLabel: formation.niveauLabel,
    dureeHeures,
    dureeJours: dureeJours(dureeHeures),
    tarifParticipantCentimes: tarifCentimes,
    modalites: MODALITES,
    effectifMin: formation.effectifMin,
    effectifMax: formation.effectifMax,
    minFacturationParticipants,
    minFacturationCentimes,
    petitGroupeIntraAvecPlancher: niveau23 && minFacturationCentimes != null,
    ficheHref: formationHref(formation),
    programmePdf: formation.pdfProgramme,
    objectifs: formation.objectifs.slice(0, 3),
    eligible: tarifCentimes != null,
  };
}

export function getSimulateurProgrammes(at: Date = new Date()): readonly SimulateurProgramme[] {
  return getPublishedFormations(at)
    .map(toProgramme)
    .filter((item): item is SimulateurProgramme => item != null);
}

export function getSimulateurProgrammeBySlug(
  slug: string,
  at: Date = new Date(),
): SimulateurProgramme | null {
  const formation = getFormationBySlug(slug);
  if (!formation) return null;
  const published = getPublishedFormations(at).some((item) => item.slug === slug);
  if (!published) return null;
  return toProgramme(formation);
}

export const SIMULATEUR_FORMATS: readonly {
  heures: SimulateurDureeHeures;
  label: string;
  detail: string;
}[] = [
  { heures: 4, label: 'Demi-journée', detail: '4 h' },
  { heures: 7, label: 'Une journée', detail: '7 h' },
  { heures: 14, label: 'Deux jours', detail: '14 h' },
];
