import { eurosVersCentimes } from '@/lib/simulateur-roi/parse';
import type { RoiGroupeSaisie, RoiSaisie, RoiTacheSaisie } from '@/lib/simulateur-roi/types';

export const ROI_COEFFICIENTS_MONTEE_DEFAUT: readonly number[] = [
  0.25, 0.5, 0.75, 1, 1, 1, 1, 1, 1, 1, 1, 1,
];

export const ROI_SCENARIOS_TAUX_DEFAUT = {
  prudent: 0.5,
  central: 0.75,
  favorable: 1,
} as const;

export function creerTacheVide(partial?: Partial<RoiTacheSaisie>): RoiTacheSaisie {
  return {
    id: partial?.id ?? `tache-${Math.random().toString(36).slice(2, 10)}`,
    libelle: partial?.libelle ?? 'Nouvelle tâche',
    collaborateurs: partial?.collaborateurs ?? 0,
    occurrencesParSemaine: partial?.occurrencesParSemaine ?? 0,
    tempsInitialMinutes: partial?.tempsInitialMinutes ?? 0,
    tempsApresIaMinutes: partial?.tempsApresIaMinutes ?? 0,
    tempsControleMinutes: partial?.tempsControleMinutes ?? 0,
    tauxRealisation: partial?.tauxRealisation ?? 0.75,
    coutHoraireCentimes: partial?.coutHoraireCentimes ?? eurosVersCentimes(40),
    semainesTravaillees: partial?.semainesTravaillees ?? 44,
  };
}

export function creerGroupeVide(partial?: Partial<RoiGroupeSaisie>): RoiGroupeSaisie {
  return {
    id: partial?.id ?? `groupe-${Math.random().toString(36).slice(2, 10)}`,
    nom: partial?.nom ?? 'Nouveau groupe',
    metier: partial?.metier ?? 'conduite-travaux',
    collaborateursGroupe: partial?.collaborateursGroupe ?? 0,
    taches: partial?.taches ?? [],
  };
}

/** Saisie vide — financement confirmé à 0, aucune aide automatique. */
export function creerSaisieVide(): RoiSaisie {
  return {
    mode: 'rapide',
    exempleFictif: false,
    rapide: {
      collaborateurs: 0,
      heuresSemaineParCollaborateur: 0,
      coutHoraireCentimes: 0,
      semainesTravaillees: 44,
      tauxRealisation: 0.75,
    },
    groupes: [
      creerGroupeVide({
        id: 'groupe-conducteurs-travaux',
        nom: 'Conducteurs de travaux',
        metier: 'conduite-travaux',
      }),
    ],
    coutsInitiaux: {
      formationCentimes: 0,
      tempsFormationCentimes: 0,
      preparationCentimes: 0,
      parametrageCentimes: 0,
      integrationCentimes: 0,
      accompagnementCentimes: 0,
    },
    coutsRecurrents: {
      licencesChatGpt: 0,
      prixMensuelChatGptCentimes: 0,
      licencesClaude: 0,
      prixMensuelClaudeCentimes: 0,
      autresLicencesCentimesAnnuels: 0,
      apiCentimesAnnuels: 0,
      hebergementCentimesAnnuels: 0,
      automatisationsCentimesAnnuels: 0,
      maintenanceCentimesAnnuels: 0,
      supervisionCentimesAnnuels: 0,
    },
    financementConfirmeCentimes: 0,
    economiesDocumenteesCentimes: 0,
    monteeEnCharge: {
      active: false,
      coefficientsMensuels: ROI_COEFFICIENTS_MONTEE_DEFAUT,
    },
    scenarios: { ...ROI_SCENARIOS_TAUX_DEFAUT },
    projectionAnnees: 1,
    hypothesesStables: true,
  };
}

/**
 * Exemple pédagogique fictif — ne pas présenter comme un cas client.
 * 8 × 2 h × 44 × 0,75 = 528 h ; 528 × 40 € = 21 120 €.
 */
export function creerExempleFictif(): RoiSaisie {
  const base = creerSaisieVide();
  return {
    ...base,
    exempleFictif: true,
    mode: 'rapide',
    rapide: {
      collaborateurs: 8,
      heuresSemaineParCollaborateur: 2,
      coutHoraireCentimes: eurosVersCentimes(40),
      semainesTravaillees: 44,
      tauxRealisation: 0.75,
    },
    coutsInitiaux: {
      ...base.coutsInitiaux,
      formationCentimes: eurosVersCentimes(2480),
      accompagnementCentimes: eurosVersCentimes(500),
    },
    coutsRecurrents: {
      ...base.coutsRecurrents,
      licencesChatGpt: 8,
      prixMensuelChatGptCentimes: eurosVersCentimes(23),
    },
    financementConfirmeCentimes: 0,
    monteeEnCharge: {
      active: false,
      coefficientsMensuels: ROI_COEFFICIENTS_MONTEE_DEFAUT,
    },
  };
}
