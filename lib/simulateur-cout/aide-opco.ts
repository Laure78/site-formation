/**
 * Estimation d’aide OPCO du simulateur — adaptateur vers le moteur `lib/opco-pec`.
 */

import { calculerPecOpco, effectifDepuisTranche } from '@/lib/opco-pec/calcul';
import { OPCO_PEC_MENTION_RESULTAT } from '@/lib/opco-pec/copy';
import type {
  OpcoPecReglage,
  OpcoPecRegle,
} from '@/lib/opco-pec/types';
import type {
  SimulateurActivite,
  SimulateurAideResultat,
  SimulateurDureeHeures,
  SimulateurEffectifEntreprise,
  SimulateurModalite,
  SimulateurPlafondAide,
} from '@/lib/simulateur-cout/types';

const AIDE_VIDE: SimulateurAideResultat = {
  statut: 'en_attente',
  opco: null,
  millesime: null,
  mentionBareme: null,
  aideCentimes: null,
  resteAChargeCentimes: null,
  resteAChargeAConfirmer: false,
  plafondLimitant: null,
  formule: null,
  message: null,
  mentionDepot: null,
  remunerationCentimes: null,
  fraisAnnexesCentimes: null,
};

function eurosVersCentimes(euros: number): number {
  return Math.round(euros * 100);
}

function parseBudgetDejaUtilise(raw: unknown): number | null {
  if (raw == null || raw === '') return 0;
  const asNumber =
    typeof raw === 'number'
      ? raw
      : typeof raw === 'string'
        ? Number(raw.trim().replace(',', '.'))
        : Number.NaN;
  if (!Number.isFinite(asNumber) || asNumber < 0) return null;
  return asNumber;
}

function plafondDepuisId(id: string | null): SimulateurPlafondAide | null {
  if (id === 'horaire') return 'horaire';
  if (id === 'groupe' || id === 'jour') return 'jour_groupe';
  if (id === 'budget_annuel') return 'budget_annuel';
  if (id === 'cout') return 'budget';
  return null;
}

export function estimerAideOpco(entree: {
  budgetCentimes: number;
  dureeHeures: SimulateurDureeHeures;
  participants: number;
  modalite: SimulateurModalite;
  activite: SimulateurActivite | null;
  effectifEntreprise: SimulateurEffectifEntreprise | null;
  budgetOpcoDejaUtiliseHt?: unknown;
  dateDebutFormation?: string | null;
  apldR?: boolean;
  horsBudgetConfirmeParConstructys?: boolean | null;
  opcoRegles?: readonly OpcoPecRegle[];
  opcoReglage?: OpcoPecReglage;
}): SimulateurAideResultat {
  const { activite, effectifEntreprise } = entree;
  if (!activite || !effectifEntreprise) {
    return AIDE_VIDE;
  }

  const deja = parseBudgetDejaUtilise(entree.budgetOpcoDejaUtiliseHt);
  if (deja == null) {
    return {
      ...AIDE_VIDE,
      message: 'Indiquez un budget OPCO déjà utilisé positif ou nul.',
    };
  }

  const resultat = calculerPecOpco({
    dateDebut: entree.dateDebutFormation ?? null,
    activite,
    effectifSalaries: effectifDepuisTranche(effectifEntreprise),
    dureeHeures: entree.dureeHeures,
    stagiaires: entree.participants,
    modalite: entree.modalite,
    coutPedagogiqueHt: entree.budgetCentimes / 100,
    budgetAnnuelDejaConsommeHt: deja,
    apldR: entree.apldR === true,
    horsBudgetConfirmeParConstructys: entree.horsBudgetConfirmeParConstructys ?? null,
    usagePublic: true,
    regles: entree.opcoRegles,
    reglage: entree.opcoReglage,
  });

  const mentionDepot =
    resultat.opco === 'Constructys'
      ? 'Demande à déposer au moins 15 jours calendaires avant le début de la formation.'
      : resultat.opco === 'Atlas'
        ? 'Dépôt selon les critères Atlas de l’année de début.'
        : null;

  if (resultat.statut === 'estimee' || resultat.statut === 'a_confirmer') {
    return {
      statut: resultat.statut === 'a_confirmer' ? 'a_confirmer_delegation' : 'estimee',
      opco: resultat.opco,
      millesime: resultat.anneeBareme,
      mentionBareme: OPCO_PEC_MENTION_RESULTAT,
      aideCentimes:
        resultat.priseEnChargePedagogiqueHt == null
          ? null
          : eurosVersCentimes(resultat.priseEnChargePedagogiqueHt),
      resteAChargeCentimes:
        resultat.resteAChargeHt == null ? null : eurosVersCentimes(resultat.resteAChargeHt),
      resteAChargeAConfirmer: resultat.resteAChargeAConfirmer,
      plafondLimitant: plafondDepuisId(resultat.plafondLimitant),
      formule: resultat.formule,
      message: resultat.message,
      mentionDepot,
      remunerationCentimes:
        resultat.remunerationHt == null ? null : eurosVersCentimes(resultat.remunerationHt),
      fraisAnnexesCentimes:
        resultat.fraisAnnexesHt == null ? null : eurosVersCentimes(resultat.fraisAnnexesHt),
    };
  }

  return {
    ...AIDE_VIDE,
    statut:
      resultat.statut === 'pas_estimation'
        ? activite === 'autre'
          ? 'autre'
          : 'pas_estimation'
        : 'en_attente',
    opco: resultat.opco,
    millesime: resultat.anneeBareme,
    mentionBareme: OPCO_PEC_MENTION_RESULTAT,
    message: resultat.message,
    mentionDepot,
  };
}
