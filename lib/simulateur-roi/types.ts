/**
 * Types du simulateur ROI — formation IA BTP.
 * Les montants sont en centimes entiers ; les temps en minutes ou heures décimales maîtrisées.
 */

export type RoiMode = 'rapide' | 'detaille';

export type RoiMetierId =
  | 'direction'
  | 'conduite-travaux'
  | 'charge-affaires'
  | 'maitrise-oeuvre'
  | 'fonctions-support'
  | 'autre';

export type RoiTacheBibliotheque = {
  id: string;
  metier: RoiMetierId;
  libelle: string;
};

export type RoiTacheSaisie = {
  id: string;
  libelle: string;
  collaborateurs: number;
  occurrencesParSemaine: number;
  tempsInitialMinutes: number;
  tempsApresIaMinutes: number;
  tempsControleMinutes: number;
  /** 0–1 */
  tauxRealisation: number;
  coutHoraireCentimes: number;
  semainesTravaillees: number;
};

export type RoiGroupeSaisie = {
  id: string;
  nom: string;
  metier: RoiMetierId;
  /** Effectif déclaré du groupe — sert à détecter un double comptage. */
  collaborateursGroupe: number;
  taches: RoiTacheSaisie[];
};

export type RoiCoutsInitiaux = {
  formationCentimes: number;
  tempsFormationCentimes: number;
  preparationCentimes: number;
  parametrageCentimes: number;
  integrationCentimes: number;
  accompagnementCentimes: number;
};

export type RoiCoutsRecurrents = {
  licencesChatGpt: number;
  prixMensuelChatGptCentimes: number;
  licencesClaude: number;
  prixMensuelClaudeCentimes: number;
  autresLicencesCentimesAnnuels: number;
  apiCentimesAnnuels: number;
  hebergementCentimesAnnuels: number;
  automatisationsCentimesAnnuels: number;
  maintenanceCentimesAnnuels: number;
  supervisionCentimesAnnuels: number;
};

export type RoiMonteeEnCharge = {
  active: boolean;
  /** 12 coefficients 0–1, un par mois. */
  coefficientsMensuels: readonly number[];
};

export type RoiScenarioTaux = {
  prudent: number;
  central: number;
  favorable: number;
};

export type RoiSaisie = {
  mode: RoiMode;
  exempleFictif: boolean;
  rapide: {
    collaborateurs: number;
    heuresSemaineParCollaborateur: number;
    coutHoraireCentimes: number;
    semainesTravaillees: number;
    tauxRealisation: number;
  };
  groupes: RoiGroupeSaisie[];
  coutsInitiaux: RoiCoutsInitiaux;
  coutsRecurrents: RoiCoutsRecurrents;
  financementConfirmeCentimes: number;
  economiesDocumenteesCentimes: number;
  monteeEnCharge: RoiMonteeEnCharge;
  scenarios: RoiScenarioTaux;
  projectionAnnees: 1 | 2 | 3;
  hypothesesStables: boolean;
};

export type RoiTacheResultat = {
  id: string;
  groupeId: string;
  groupeNom: string;
  metier: RoiMetierId;
  libelle: string;
  gainNetMinutesParOccurrence: number;
  heuresAnnuelles: number;
  valorisationCentimes: number;
};

export type RoiIndicateurs = {
  heuresSemaine: number;
  heuresAnnuelles: number;
  valorisationCentimes: number;
  investissementInitialBrutCentimes: number;
  financementAppliqueCentimes: number;
  investissementInitialNetCentimes: number;
  coutsRecurrentsAnnuelsCentimes: number;
  coutTotalAnnee1Centimes: number;
  valeurNetteCentimes: number;
  roiPourcent: number | null;
  delaiEquilibreMois: number | null;
  delaiEquilibreLibelle: string;
  seuilHeures: number | null;
  economiesDocumenteesCentimes: number;
};

export type RoiScenarioResultat = {
  id: 'prudent' | 'central' | 'favorable';
  libelle: string;
  tauxRealisation: number;
  indicateurs: RoiIndicateurs;
};

export type RoiMoisProjection = {
  mois: number;
  coefficient: number;
  heures: number;
  valorisationCentimes: number;
  coutsCentimes: number;
  cumulValorisationCentimes: number;
  cumulCoutsCentimes: number;
  cumulNetCentimes: number;
};

export type RoiAlerte = {
  code: string;
  message: string;
};

export type RoiResultat = {
  mode: RoiMode;
  exempleFictif: boolean;
  indicateurs: RoiIndicateurs;
  taches: RoiTacheResultat[];
  parMetier: { metier: RoiMetierId; libelle: string; heuresAnnuelles: number; valorisationCentimes: number }[];
  scenarios: RoiScenarioResultat[];
  projection: RoiMoisProjection[];
  alertes: RoiAlerte[];
};
