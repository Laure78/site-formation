/**
 * Page `/financement-constructys-formation-ia-btp` — données UX (barèmes officiels Constructys 2027).
 * Sources : constructys.fr (modalités PDC décembre 2026, applicables aux actions démarrant en 2027).
 */
import {
  SESSION_DUREE_LIBELLE,
  parseDureeHeures,
  MENTIONS_TVA_REGIMES_COURT,
  PERIMETRE_FORMATIONS_COURT,
} from '@/lib/tarifs-sessions';
import { formatPrixHt } from '@/data/formations';
import { EXTERNAL_SITE_URLS } from '@/lib/external-site-urls';
import {
  libelleTarifParticipantCatalogue,
  TARIF_PARTICIPANT_NIV01_HT,
  TARIF_PARTICIPANT_NIV02_HT,
  TARIF_PARTICIPANT_NIV10_14H_HT,
} from '@/lib/tarifs-catalogue-participant';
import { SITE_PAIEMENT } from '@/lib/site-config';
import { CONSTRUCTYS_2027 } from '@/lib/financement-formation-baremes';

export const FINANCEMENT_PAGE_SCHEMA_NAME =
  'Financer votre formation IA BTP avec Constructys' as const;

export const FINANCEMENT_PAGE_H1 =
  'Financer votre formation IA BTP. Un dossier Constructys selon éligibilité.' as const;

/** Segment title — suffixe « | Laure Olivié » ajouté par buildTitle (total 60 car.). */
export const FINANCEMENT_PAGE_META_TITLE =
  'Formation IA BTP et Constructys' as const;

export const FINANCEMENT_PAGE_META_DESCRIPTION =
  'Formation IA pour les PME du BTP : barèmes Constructys, prise en charge selon éligibilité, démarches et reste à charge. Présentiel Île-de-France, Qualiopi.' as const;

/** Sources officielles Constructys — URLs stables. */
export const CONSTRUCTYS_SOURCES = {
  conditionsPriseEnCharge2026: {
    href: 'https://www.constructys.fr/conditions-de-prise-en-charge-2/',
    title: 'Conditions de prise en charge — Constructys',
    org: 'Constructys',
  },
  modalites2026: {
    href: 'https://www.constructys.fr/decouvrez-les-modalites-de-participation-financiere-2027/',
    title: 'Modalités de participation financière 2027 — Constructys',
    org: 'Constructys',
  },
  dispositifTransitoirePaiement: {
    href: 'https://www.constructys.fr/?p=246047',
    title: 'Dispositif transitoire — paiement des formations (Constructys)',
    org: 'Constructys',
  },
  egestion: {
    href: EXTERNAL_SITE_URLS.constructysEgestion,
    title: 'eGestion — dépôt des dossiers Constructys',
    org: 'Constructys',
  },
} as const;

/** Plafonds pédagogiques PDC Bâtiment — modalités 2027 (actions démarrant à partir du 1er janvier 2027). */
export const CONSTRUCTYS_PLAFOND_TPE = {
  label: 'Entreprise de moins de 11 salariés',
  labelCarte: 'Moins de 11 salariés',
  sousTitreCarte: 'Bâtiment',
  plafondHoraireHt: CONSTRUCTYS_2027.batiment.moins11.plafondHoraireHt,
  /** Plafond intra 2027 : 120 € HT / heure / groupe. Source : référentiel OPCO. */
  plafondGroupeHeureHt: CONSTRUCTYS_2027.batiment.moins11.plafondIntraGroupeHeureHt,
  trancheEffectif: 'moins de 11 salariés',
} as const;

/** Plafond horaire 19 € : entreprises du Bâtiment de 11 à moins de 50 salariés (modalités 2027). */
export const CONSTRUCTYS_PLAFOND_PME = {
  label: 'Entreprise de 11 à moins de 50 salariés (Bâtiment)',
  labelCarte: '11 à moins de 50 salariés',
  sousTitreCarte: 'Bâtiment',
  plafondHoraireHt: CONSTRUCTYS_2027.batiment.de11aMoins50.plafondHoraireHt,
  /** Plafond intra 2027 : 95 € HT / heure / groupe. */
  plafondGroupeHeureHt: CONSTRUCTYS_2027.batiment.de11aMoins50.plafondIntraGroupeHeureHt,
  trancheEffectif: '11 à moins de 50 salariés',
} as const;

export const CONSTRUCTYS_BAREMES_MENTION =
  'Barèmes 2027 — selon effectif, branche, dispositif, plafonds et validation Constructys.' as const;

export const CONSTRUCTYS_DUREE_SESSION_H = parseDureeHeures(SESSION_DUREE_LIBELLE);
export const CONSTRUCTYS_DELAI_DEPOT_JOURS = 15;

export const FINANCEMENT_ESTIMATION_DISCLAIMER =
  'Exemple indicatif non contractuel — seul l’accord Constructys confirme le montant.' as const;

/** Exemple maquette — intra 4 h, 8 participants, tarif débutant catalogue. */
export const FINANCEMENT_ESTIMATION_INTRA_4H = {
  dureeHeures: 4,
  participants: 8,
  coutPedagogiqueFactureHt: 8 * TARIF_PARTICIPANT_NIV01_HT,
} as const;

/** Travaux publics, moins de 50 salariés — modalités 2027. */
export const CONSTRUCTYS_PLAFOND_TP = {
  label: 'Entreprise de travaux publics de moins de 50 salariés',
  labelCarte: 'Moins de 50 salariés',
  sousTitreCarte: 'Travaux publics',
  plafondHoraireHt: CONSTRUCTYS_2027.travauxPublics.plafondHoraireHt,
  budgetAnnuelHt: CONSTRUCTYS_2027.travauxPublics.budgetAnnuelMoins50Ht,
  budgetAnnuelApldHt: CONSTRUCTYS_2027.travauxPublics.budgetAnnuelApldHt,
} as const;

export const FINANCEMENT_BAREMES_NOTE =
  'Les barèmes peuvent évoluer. Seul l’accord de prise en charge de Constructys confirme le montant.' as const;

/** Prise en charge indicative = min(horaire × durée × stagiaires, plafond intra horaire × durée, coût pédagogique facturé). */
export function calculPriseEnChargeIndicative(params: {
  plafondHoraireHt: number;
  dureeHeures: number;
  participants: number;
  plafondGroupeHeureHt: number;
  coutPedagogiqueFactureHt: number;
}): number {
  const horaire =
    params.plafondHoraireHt * params.dureeHeures * params.participants;
  const plafondIntra = params.plafondGroupeHeureHt * params.dureeHeures;
  return Math.min(horaire, plafondIntra, params.coutPedagogiqueFactureHt);
}

export type FinancementEstimationExemple = {
  id: string;
  tranche: string;
  participants: number;
  plafondHoraireHt: number;
  plafondGroupeHeureHt: number;
  priseEnChargeHt: number;
  tarifFactureHt: number;
  resteAChargeHt: number;
};

export function getFinancementEstimationExemples(): FinancementEstimationExemple[] {
  const duree = CONSTRUCTYS_DUREE_SESSION_H;
  /** Tarif catalogue débutant 4 h × participants = coût pédagogique facturé (exemple). */
  const tarifParParticipant = TARIF_PARTICIPANT_NIV01_HT;

  const cas = [
    { id: 'tpe-6', tranche: CONSTRUCTYS_PLAFOND_TPE.label, ...CONSTRUCTYS_PLAFOND_TPE, participants: 6 },
    { id: 'pme-6', tranche: CONSTRUCTYS_PLAFOND_PME.label, ...CONSTRUCTYS_PLAFOND_PME, participants: 6 },
    { id: 'tpe-12', tranche: CONSTRUCTYS_PLAFOND_TPE.label, ...CONSTRUCTYS_PLAFOND_TPE, participants: 12 },
  ] as const;

  return cas.map((c) => {
    const tarifFactureHt = tarifParParticipant * c.participants;
    const priseEnChargeHt = calculPriseEnChargeIndicative({
      plafondHoraireHt: c.plafondHoraireHt,
      dureeHeures: duree,
      participants: c.participants,
      plafondGroupeHeureHt: c.plafondGroupeHeureHt,
      coutPedagogiqueFactureHt: tarifFactureHt,
    });
    return {
      id: c.id,
      tranche: c.tranche,
      participants: c.participants,
      plafondHoraireHt: c.plafondHoraireHt,
      plafondGroupeHeureHt: c.plafondGroupeHeureHt,
      priseEnChargeHt,
      tarifFactureHt,
      resteAChargeHt: Math.max(0, tarifFactureHt - priseEnChargeHt),
    };
  });
}

/** Deux cas comparatifs — intra 4 h (affichage page financement). */
export function getFinancementEstimationExemplesIntra4h(): FinancementEstimationExemple[] {
  const { dureeHeures, participants, coutPedagogiqueFactureHt } = FINANCEMENT_ESTIMATION_INTRA_4H;
  const cas = [
    { id: 'tpe-4h', tranche: CONSTRUCTYS_PLAFOND_TPE.labelCarte, ...CONSTRUCTYS_PLAFOND_TPE },
    { id: 'pme-4h', tranche: CONSTRUCTYS_PLAFOND_PME.labelCarte, ...CONSTRUCTYS_PLAFOND_PME },
  ] as const;

  return cas.map((c) => {
    const priseEnChargeHt = calculPriseEnChargeIndicative({
      plafondHoraireHt: c.plafondHoraireHt,
      dureeHeures,
      participants,
      plafondGroupeHeureHt: c.plafondGroupeHeureHt,
      coutPedagogiqueFactureHt,
    });
    return {
      id: c.id,
      tranche: c.tranche,
      participants,
      plafondHoraireHt: c.plafondHoraireHt,
      plafondGroupeHeureHt: c.plafondGroupeHeureHt,
      priseEnChargeHt,
      tarifFactureHt: coutPedagogiqueFactureHt,
      resteAChargeHt: Math.max(0, coutPedagogiqueFactureHt - priseEnChargeHt),
    };
  });
}

export const FINANCEMENT_ETAPES = [
  {
    n: '1',
    titre: 'Vérifier son OPCO',
    texte:
      'Confirmer que Constructys est votre OPCO et que l’entreprise relève du périmètre visé par la demande.',
  },
  {
    n: '2',
    titre: 'Choisir la formation',
    texte: 'Sélectionner le parcours adapté dans le catalogue Laure Olivié (OFC).',
  },
  {
    n: '3',
    titre: 'Obtenir programme et devis',
    texte:
      'Demander le programme détaillé et le devis nécessaires au dossier eGestion.',
  },
  {
    n: '4',
    titre: 'Déposer dans eGestion',
    texte: `Dossier complet au moins ${CONSTRUCTYS_DELAI_DEPOT_JOURS} jours calendaires avant le début de la formation.`,
  },
  {
    n: '5',
    titre: 'Recevoir l’accord',
    texte:
      'Attendre la décision Constructys, puis suivre justificatifs et remboursement selon les modalités applicables à la date du dossier.',
  },
] as const;

export const FINANCEMENT_OFC_FOURNIT = [
  'Devis détaillé',
  'Programme de formation',
  'Convention de formation',
  'Justificatifs d’assiduité et certificat de réalisation selon le dossier',
] as const;

export const FINANCEMENT_ENTREPRISE_REALISE = [
  'Vérification de son OPCO et de son éligibilité',
  'Dépôt du dossier dans eGestion',
  'Suivi de l’accord de prise en charge',
  `Versement de l’acompte (${SITE_PAIEMENT.tauxAcomptePourcent} %) à la commande, à la signature de la convention, et règlement du solde (${SITE_PAIEMENT.tauxSoldePourcent} %) à réception de la facture après la formation, selon le devis`,
  'Demande de remboursement auprès de Constructys avec les justificatifs',
] as const;

export const FINANCEMENT_TARIFS_BLOC = {
  bases: libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV01_HT),
  metier: libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV02_HT),
  approfondi: libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV10_14H_HT),
  /** @deprecated Alias — sessions avancées 7 h. */
  intra: libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV02_HT),
  /** @deprecated Alias — bases. */
  inter: libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV01_HT),
  tva: MENTIONS_TVA_REGIMES_COURT,
  perimetre: PERIMETRE_FORMATIONS_COURT,
  duree: `${CONSTRUCTYS_DUREE_SESSION_H} h`,
  dureeBases: '4 h',
  dureeMetier: '7 h',
  dureeApprofondi: '14 h',
} as const;

export function formatMontantHt(montant: number): string {
  return `${formatPrixHt(montant)} € HT`;
}
