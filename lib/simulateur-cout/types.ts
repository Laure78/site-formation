/**
 * Types du simulateur de coût — indépendants de React.
 * Montants toujours en centimes entiers.
 */

export type SimulateurModalite = 'intra' | 'collective';

export type SimulateurDureeHeures = 4 | 7 | 14;

export type SimulateurProgramme = {
  readonly id: string;
  readonly slug: string;
  readonly titre: string;
  readonly niveau: 1 | 2 | 3;
  readonly niveauLabel: string;
  readonly dureeHeures: SimulateurDureeHeures;
  readonly dureeJours: number;
  /** Tarif catalogue HT / participant, en centimes. `null` = tarif inconnu. */
  readonly tarifParticipantCentimes: number | null;
  readonly modalites: readonly SimulateurModalite[];
  readonly effectifMin: number;
  readonly effectifMax: number;
  /**
   * Plancher de facturation (nombre de participants facturés).
   * Uniquement si la règle est publiée pour le programme.
   */
  readonly minFacturationParticipants: number | null;
  readonly minFacturationCentimes: number | null;
  /**
   * Intra sous le seuil habituel autorisé avec plancher publié.
   * Jamais appliqué à une inscription en session collective.
   */
  readonly petitGroupeIntraAvecPlancher: boolean;
  readonly ficheHref: string;
  readonly programmePdf: string;
  readonly objectifs: readonly string[];
  readonly eligible: boolean;
};

export type SimulateurEntree = {
  readonly programmeId: string | null;
  readonly dureeHeures: number | null;
  readonly participants: unknown;
  readonly modalite: SimulateurModalite | null;
};

export type SimulateurStatut =
  | 'incomplet'
  | 'invalide'
  | 'programme_inconnu'
  | 'format_incompatible'
  | 'calcule'
  | 'devis'
  | 'sur_mesure';

export type SimulateurRepartition = {
  readonly groupes: number;
  readonly tailles: readonly number[];
  readonly faisable: boolean;
};

export type SimulateurResultat = {
  readonly statut: SimulateurStatut;
  readonly message: string | null;
  readonly programme: SimulateurProgramme | null;
  readonly participants: number | null;
  readonly modalite: SimulateurModalite | null;
  readonly dureeHeures: number | null;
  readonly tarifParticipantCentimes: number | null;
  readonly budgetCentimes: number | null;
  readonly coutEffectifParParticipantCentimesArrondi: number | null;
  readonly coutHoraireParParticipantCentimesArrondi: number | null;
  readonly minimumFacturationApplique: boolean;
  readonly minimumFacturationCentimes: number | null;
  readonly sousSeuilPedagogique: boolean;
  readonly plusDeCapaciteMax: boolean;
  readonly repartition: SimulateurRepartition | null;
  readonly budgetDisponible: boolean;
};
