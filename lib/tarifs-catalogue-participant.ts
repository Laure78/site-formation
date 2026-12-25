/**
 * Tarifs HT par participant — catalogue OFC.
 * Montants : `lib/site-config.ts` (`SITE_TARIFS`).
 *
 * Ne pas importer `data/catalogue-2027` ici (risque de cycle avec le Header client).
 */
import { formatNumberFr } from '@/lib/format-number-fr';
import {
  TARIF_PARTICIPANT_JOURNEE_7H_HT,
  TARIF_PARTICIPANT_NIV01_HT,
  TARIF_PARTICIPANT_NIV02_HT,
  TARIF_PARTICIPANT_NIV03_HT,
  TARIF_PARTICIPANT_NIV04_HT,
  TARIF_PARTICIPANT_NIV05_HT,
  TARIF_PARTICIPANT_NIV09_HT,
  TARIF_PARTICIPANT_NIV10_14H_HT,
  TARIF_PARTICIPANT_NIV13_HT,
} from '@/lib/site-config';

export {
  TARIF_PARTICIPANT_JOURNEE_7H_HT,
  TARIF_PARTICIPANT_NIV01_HT,
  TARIF_PARTICIPANT_NIV02_HT,
  TARIF_PARTICIPANT_NIV03_HT,
  TARIF_PARTICIPANT_NIV04_HT,
  TARIF_PARTICIPANT_NIV05_HT,
  TARIF_PARTICIPANT_NIV09_HT,
  TARIF_PARTICIPANT_NIV10_14H_HT,
  TARIF_PARTICIPANT_NIV13_HT,
};

/** Tarif d’une journée pédagogique de 7 h dans un parcours (ex. 14 h = 2 × 7 h). */
export const TARIF_JOURNEE_7H_INTER_HT = TARIF_PARTICIPANT_JOURNEE_7H_HT;

/**
 * @deprecated Ancien forfait session intra MOE/AMO — remplacé par tarif / participant (310 € HT, 7 h).
 * Conservé pour compatibilité imports ; ne plus afficher « session de 4 h » à ce montant.
 */
export const TARIF_SESSION_INTRA_NIV11_HT = TARIF_PARTICIPANT_NIV02_HT;

/** @deprecated Alias — même tarif / participant que IA assistance à maîtrise d’ouvrage. */
export const TARIF_SESSION_INTRA_NIV12_HT = TARIF_PARTICIPANT_NIV02_HT;

/** @deprecated Référence historique — préférer TARIF_PARTICIPANT_NIV10_14H_HT pour application métier BTP. */
export const TARIF_PARTICIPANT_NIV10_HT = TARIF_PARTICIPANT_NIV02_HT;

export const TARIF_NUM01_4H_INTER_HT = TARIF_PARTICIPANT_NIV01_HT;

/** @deprecated Alias — préférer TARIF_PARTICIPANT_NIV02_HT. */
export const TARIF_PARTICIPANT_NIVEAU_2_4H_HT = TARIF_PARTICIPANT_NIV02_HT;

/** Minimum participants — sessions convoquées par un réseau (Niveau 1). */
export const SESSION_CONVOQUEE_MIN_PARTICIPANTS = 8 as const;

/**
 * Minimum participants facturés — niveaux 2 et 3 (journée pédagogique 7 h).
 * En dessous, le forfait « 5 participants » s’applique.
 */
export const SESSION_MIN_FACTURATION_NIVEAU_2_3 = 5 as const;

/** @deprecated Alias — préférer `SESSION_MIN_FACTURATION_NIVEAU_2_3`. */
export const SESSION_CONVOQUEE_MIN_NIVEAU_2_PARTICIPANTS = SESSION_MIN_FACTURATION_NIVEAU_2_3;

/**
 * Plancher journée 7 h (niveaux 2 et 3) : 5 × tarif participant / journée.
 * Ex. 5 × 310 = 1 550 € HT la journée.
 */
export const TARIF_JOURNEE_NIVEAU_2_3_PLANCHER_HT =
  SESSION_MIN_FACTURATION_NIVEAU_2_3 * TARIF_PARTICIPANT_JOURNEE_7H_HT;

/**
 * Règle commerciale niveaux 2 et 3 — source unique (fiches, grille, FAQ, CGV, partenaires).
 * « 310 € HT par participant et par journée (7 h), sur la base de 5 participants minimum… »
 */
export function libelleRegleTarifJourneeNiveau23(): string {
  return (
    `${formatNumberFr(TARIF_PARTICIPANT_JOURNEE_7H_HT)} € HT par participant et par journée (7 h), ` +
    `sur la base de ${SESSION_MIN_FACTURATION_NIVEAU_2_3} participants minimum. ` +
    `Avec moins de ${SESSION_MIN_FACTURATION_NIVEAU_2_3} participants, le tarif de ${SESSION_MIN_FACTURATION_NIVEAU_2_3} participants s’applique, ` +
    `soit ${formatNumberFr(TARIF_JOURNEE_NIVEAU_2_3_PLANCHER_HT)} € HT la journée.`
  );
}

/** « 310 € HT / participant » — format d’affichage catalogue (sessions avancées 7 h). */
export function libelleTarifParticipantCatalogue(tarifHt: number): string {
  return `${formatNumberFr(tarifHt)} € HT / participant`;
}

/** True si le libellé contient déjà « HT / participant » (évite les doublons à l’affichage). */
export function tarifAffichageContientHtParticipant(label: string): boolean {
  return /HT\s*\/\s*participant/i.test(label);
}

/** Ajoute le suffixe catalogue uniquement s’il manque. */
export function afficherTarifCatalogueAvecSuffixe(tarif: string): string {
  if (!tarif.trim() || tarif === 'Sur devis') return tarif;
  if (tarifAffichageContientHtParticipant(tarif)) return tarif;
  return `${tarif} HT / participant`;
}
