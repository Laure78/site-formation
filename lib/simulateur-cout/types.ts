/**
 * Types du simulateur de coût — indépendants de React.
 * Montants toujours en centimes entiers.
 */

import type { OpcoPecReglage, OpcoPecRegle } from '@/lib/opco-pec/types';

export type SimulateurModalite = 'intra' | 'collective';

export type SimulateurDureeHeures = 4 | 7 | 14;

export type SimulateurActivite =
  | 'batiment'
  | 'travaux-publics'
  | 'bureau-etudes'
  | 'economiste'
  | 'autre';

export type SimulateurEffectifEntreprise =
  | '1-4'
  | '5-10'
  | '11-24'
  | '25-49'
  | '50-299'
  | '300-plus';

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
  /** « Plus de 12 » choisi, nombre pas encore saisi. */
  readonly attenteSaisieParticipants?: boolean;
  readonly activite?: SimulateurActivite | null;
  readonly effectifEntreprise?: SimulateurEffectifEntreprise | null;
  readonly budgetOpcoDejaUtiliseHt?: unknown;
  readonly dateDebutFormation?: string | null;
  readonly apldR?: boolean;
  readonly horsBudgetConfirmeParConstructys?: boolean | null;
  readonly opcoRegles?: readonly OpcoPecRegle[];
  readonly opcoReglage?: OpcoPecReglage;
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

export type SimulateurAideStatut =
  | 'en_attente'
  | 'estimee'
  | 'a_confirmer_delegation'
  | 'pas_estimation'
  | 'autre';

export type SimulateurPlafondAide = 'budget' | 'horaire' | 'jour_groupe' | 'budget_annuel';

export type SimulateurAideResultat = {
  readonly statut: SimulateurAideStatut;
  readonly opco: 'Constructys' | 'Atlas' | null;
  readonly millesime: number | null;
  readonly mentionBareme: string | null;
  readonly aideCentimes: number | null;
  readonly resteAChargeCentimes: number | null;
  readonly resteAChargeAConfirmer: boolean;
  readonly plafondLimitant: SimulateurPlafondAide | null;
  readonly formule: string | null;
  readonly message: string | null;
  readonly mentionDepot: string | null;
  readonly remunerationCentimes: number | null;
  readonly fraisAnnexesCentimes: number | null;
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
  readonly activite: SimulateurActivite | null;
  readonly effectifEntreprise: SimulateurEffectifEntreprise | null;
  readonly aide: SimulateurAideResultat;
};
