/**
 * Référentiel PEC OPCO — types versionnés.
 * Montants en euros HT, sauf mention contraire.
 */

export type OpcoPecStatut = 'brouillon' | 'a_confirmer' | 'validee' | 'expiree';

export type OpcoPecOpco = 'Constructys' | 'Atlas';

export type OpcoPecBranche =
  | 'batiment'
  | 'travaux-publics'
  | 'negoce'
  | 'bureaux-etudes'
  | 'economistes';

export type OpcoPecDispositif = 'pdc' | 'fse-plus';

export type OpcoPecCategorieFormation = 'non_qualifiante' | 'qualifiante' | 'toutes';

export type OpcoPecSource = {
  readonly url: string;
  readonly document: string;
  readonly page: string;
  readonly extrait: string;
  readonly deduction?: string;
};

export type OpcoPecRegle = {
  readonly id: string;
  readonly opco: OpcoPecOpco;
  readonly annee: number;
  readonly branche: OpcoPecBranche;
  readonly idcc: string | null;
  readonly effectifMin: number;
  readonly effectifMax: number;
  readonly dispositif: OpcoPecDispositif;
  readonly categorieFormation: OpcoPecCategorieFormation;
  readonly plafondHoraireStagiaireHt: number | null;
  readonly plafondHoraireGroupeHt: number | null;
  readonly plafondJournalierHt: number | null;
  readonly budgetAnnuelHt: number | null;
  readonly budgetAnnuelApldHt: number | null;
  readonly horsBudgetPossible: boolean;
  readonly plafondRemunerationHoraireHt: number | null;
  readonly remunerationEffectifMax: number | null;
  readonly fraisAnnexesPourcent: number | null;
  readonly fraisAnnexesMaxHt: number | null;
  readonly tauxFinancement: number | null;
  readonly tauxComplementBranche: number | null;
  readonly fraisGestionPourcent: number | null;
  readonly dureeMinHeures: number | null;
  readonly dureeMaxHeures: number | null;
  readonly dossiersMaxParAn: number | null;
  readonly delaiDepotJours: number | null;
  readonly subrogation: boolean | null;
  readonly debutValidite: string;
  readonly finValidite: string;
  readonly sources: readonly OpcoPecSource[];
  readonly dateVerification: string;
  readonly statut: OpcoPecStatut;
  readonly auteurValidation: string | null;
  readonly notes: string | null;
};

export type OpcoPecReglage = {
  readonly ofcSubrogationFse: boolean;
  readonly atlas2026Valide: boolean;
};

export type OpcoPecActivite =
  | 'batiment'
  | 'travaux-publics'
  | 'negoce'
  | 'bureau-etudes'
  | 'economiste'
  | 'autre';
