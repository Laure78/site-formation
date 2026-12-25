/**
 * Parcours IA en 3 niveaux — sessions convoquées par fédérations, réseaux et entreprises.
 * Tarifs HT / participant (catalogue).
 */
import { LINKS } from '@/lib/internal-links';
import { DEV_WEB_IA_FORMATION_TITRE } from '@/lib/formation-developpement-web-ia-content';
import { FORMATION_NIV02 } from '@/data/formations';
import {
  libelleRegleTarifJourneeNiveau23,
  libelleTarifParticipantCatalogue,
  SESSION_CONVOQUEE_MIN_PARTICIPANTS,
  SESSION_MIN_FACTURATION_NIVEAU_2_3,
  TARIF_PARTICIPANT_NIV01_HT,
  TARIF_PARTICIPANT_NIV02_HT,
  TARIF_PARTICIPANT_NIV10_14H_HT,
} from '@/lib/tarifs-catalogue-participant';

export const FEDERATION_PARCOURS_EFFECTIF_MIN = SESSION_CONVOQUEE_MIN_PARTICIPANTS;

export type FederationParcoursNiveau = {
  niveau: 1 | 2 | 3;
  title: string;
  formatLabel: string;
  description: string;
  effectifMin: number;
  tarifHtParParticipant: number;
  /** Ex. « par jour » pour le niveau 3. */
  tarifSuffix?: string;
  programmeHref: string;
  programmeLabel: string;
};

export const FEDERATION_PARCOURS_TROIS_NIVEAUX: readonly FederationParcoursNiveau[] = [
  {
    niveau: 1,
    title: 'Niveau 1 — Initiation',
    formatLabel: '4 heures',
    description:
      'Découvrir et utiliser l’IA générative dans les tâches professionnelles du BTP : mails, devis, comptes rendus, documents chantier et premiers cas d’usage métier.',
    effectifMin: SESSION_CONVOQUEE_MIN_PARTICIPANTS,
    tarifHtParParticipant: TARIF_PARTICIPANT_NIV01_HT,
    /** Pas la fiche Les bases de l’IA : réservée à la carte CPB sur `/partenaires` (1 URL / page). */
    programmeHref: LINKS.formationsCatalogueModules,
    programmeLabel: 'Catalogue — modules d’initiation IA BTP',
  },
  {
    niveau: 2,
    title: 'Niveau 2 — Avancé',
    formatLabel: FORMATION_NIV02.duree,
    description:
      'Approfondir l’utilisation de l’IA sur les appels d’offres, la conduite de travaux, Claude AI et la maîtrise d’œuvre.',
    effectifMin: SESSION_MIN_FACTURATION_NIVEAU_2_3,
    tarifHtParParticipant: TARIF_PARTICIPANT_NIV02_HT,
    programmeHref: LINKS.formationsIaDisponibles,
    programmeLabel: 'Catalogue — formations IA disponibles',
  },
  {
    niveau: 3,
    title: DEV_WEB_IA_FORMATION_TITRE,
    formatLabel: '14 heures sur 2 jours (2 × 7 h)',
    description:
      'Concevoir et déployer ses propres applications et outils métier BTP avec l’IA, sans être développeur.',
    effectifMin: SESSION_MIN_FACTURATION_NIVEAU_2_3,
    tarifHtParParticipant: TARIF_PARTICIPANT_NIV10_14H_HT,
    programmeHref: LINKS.formationDeveloppementWebIaSansCoder,
    programmeLabel: 'Programme niveau 3 — création et déploiement d’applications métier BTP',
  },
] as const;

export function libelleTarifFederationParParticipant(
  tarifHt: number,
  suffix?: string,
): string {
  const base = libelleTarifParticipantCatalogue(tarifHt);
  return suffix ? `${base} ${suffix}` : base;
}

export const FEDERATION_PARCOURS_INTRO =
  `Tarifs HT / participant pour les sessions convoquées par un réseau ou une entreprise. Minimum ${SESSION_CONVOQUEE_MIN_PARTICIPANTS} participants (Niveau 1). Niveaux 2 et 3 : ${libelleRegleTarifJourneeNiveau23()}`;
