/**
 * Barèmes et modalités OPCO affichés sur `/financement-formation`.
 * Montants repris des sources officielles vérifiées le 25 décembre 2026.
 * Constructys : modalités 2027 publiées. Atlas : critères 2027 en attente.
 * OPCO EP : critères 2027 non publiés ; montants encore affichés pour 2026.
 */
import { formatSiteGuideDateFr, SITE_FINANCEMENT, SITE_TARIFS } from '@/lib/site-config';
import { CONSTRUCTYS_2027_REGLES } from '@/lib/opco-pec/regles-publiques';
import { OPCO_PEC_REGLAGE_DEFAUT } from '@/lib/opco-pec/referentiel-seed';

export const FINANCEMENT_FORMATION_DATE_VERIFICATION = '2026-12-25' as const;

export const FINANCEMENT_FORMATION_DATE_VERIFICATION_LABEL = formatSiteGuideDateFr(
  FINANCEMENT_FORMATION_DATE_VERIFICATION,
);

export const FINANCEMENT_BAREMES_DISCLAIMER =
  'Montants publiés par les OPCO, dans la limite des fonds disponibles. Ils peuvent évoluer en cours d’année. Seul l’accord écrit du financeur fixe la prise en charge. Aucune prise en charge n’est garantie. Un reste à charge peut s’appliquer.' as const;

export const CONSTRUCTYS_2027 = {
  annee: 2027,
  applicableDes: '1er janvier 2027',
  batiment: {
    moins11: {
      plafondHoraireHt: CONSTRUCTYS_2027_REGLES.batimentMoins11.plafondHoraireStagiaireHt ?? 0,
      plafondIntraGroupeHeureHt: CONSTRUCTYS_2027_REGLES.batimentMoins11.plafondHoraireGroupeHt ?? 0,
      salairesHeureHt: CONSTRUCTYS_2027_REGLES.batimentMoins11.plafondRemunerationHoraireHt ?? 0,
    },
    de11aMoins50: {
      plafondHoraireHt: CONSTRUCTYS_2027_REGLES.batiment1149.plafondHoraireStagiaireHt ?? 0,
      plafondIntraGroupeHeureHt: CONSTRUCTYS_2027_REGLES.batiment1149.plafondHoraireGroupeHt ?? 0,
      salairesQualifianteHeureHt: 10,
      salairesCertifiantOuAfestHeureHt: 15,
    },
    de50aMoins300PlafondHoraireHt:
      CONSTRUCTYS_2027_REGLES.batiment50299.plafondHoraireStagiaireHt ?? 0,
    dureeNonQualifianteHeures: CONSTRUCTYS_2027_REGLES.batimentMoins11.dureeMaxHeures ?? 0,
    dureeGp2sHeures: 35,
    dureeQualifianteHeures: 1200,
    dossiersQualifiantsMaxParAn: 3,
    fraisAnnexesQualifiantsPourcent: 8,
    fraisAnnexesQualifiantsMaxHt: 1500,
  },
  travauxPublics: {
    plafondHoraireHt: CONSTRUCTYS_2027_REGLES.tpMoins50.plafondHoraireStagiaireHt ?? 0,
    budgetAnnuelMoins50Ht: CONSTRUCTYS_2027_REGLES.tpMoins50.budgetAnnuelHt ?? 0,
    budgetAnnuelApldHt: CONSTRUCTYS_2027_REGLES.tpMoins50.budgetAnnuelApldHt ?? 0,
    salairesHeureHt: CONSTRUCTYS_2027_REGLES.tpMoins50.plafondRemunerationHoraireHt ?? 0,
  },
  negoce: {
    plafondHoraireHt: CONSTRUCTYS_2027_REGLES.negoceMoins11.plafondHoraireStagiaireHt ?? 0,
    budgetAnnuelMoins11Ht: CONSTRUCTYS_2027_REGLES.negoceMoins11.budgetAnnuelHt ?? 0,
    budgetAnnuel11aMoins50Ht: CONSTRUCTYS_2027_REGLES.negoce1149.budgetAnnuelHt ?? 0,
  },
} as const;

/** Critères Atlas encore affichés le 19/12/2026 — millésime 2026, pas 2027. */
export const ATLAS_CRITERES_AFFICHES = {
  millesime: 2026,
  bureauxEtudes: {
    miseAJour: '05/01/2026',
    moins11PlafondAnnuelHt: 2500,
    de11a49PlafondAnnuelHt: 3000,
    depot: 'avant le début de la formation',
  },
  economistes: {
    miseAJour: '05/01/2026',
    moins5PlafondAnnuelHt: 4500,
    de5a24PlafondAnnuelHt: 6500,
    de25a49PlafondAnnuelHt: 9000,
    dureeMinimaleHeures: 3.5,
    depot: '1 semaine avant le début de la formation',
    plafondHorairePrioritaireHt: 70,
    plafondHoraireBaseHt: 60,
    plafondHoraireNonPrioritaireHt: 50,
  },
} as const;

/** Critères OPCO EP architecture encore affichés le 19/12/2026 — millésime 2026. */
export const OPCO_EP_ARCHITECTURE_2026 = {
  millesime: 2026,
  miseAJour: '19/11/2026',
  idcc: '2332',
  dureeMinimaleHeures: 4,
  plafondAnnuelMoins11Ht: 7500,
  plafondAnnuel11a49Ht: 15000,
  plafondAnnuel50a74Ht: 50000,
  plafondAnnuel75PlusHt: 80000,
  prioritaire: { dureeMaxHeures: 105, coutHoraireHt: 50, salairesMoins11Ht: 25 },
  coeurMetier: { dureeMaxHeures: 35, coutHoraireHt: 30, salairesMoins11Ht: 15 },
  transverse: { dureeMaxHeures: 14, coutHoraireHt: 25 },
  depotGarantieReponse: 'au moins un mois avant le début de la formation',
} as const;

/** Mention affichée tant que les critères Atlas 2027 ne sont pas publiés. */
export const ATLAS_CRITERES_2027_A_CONFIRMER = 'critères 2027 à confirmer' as const;

/**
 * Année du barème selon l’OPCO — même source que `/financement-formation`.
 * Constructys : 2027. Atlas : 2026, critères 2027 à confirmer.
 */
export function millesimeBaremeOpco(
  opco: 'Constructys' | 'Atlas',
  atlas2026Valide: boolean = OPCO_PEC_REGLAGE_DEFAUT.atlas2026Valide,
): {
  readonly annee: number;
  readonly mentionAnnee: string;
} {
  if (opco === 'Constructys') {
    return {
      annee: CONSTRUCTYS_2027.annee,
      mentionAnnee: `barème Constructys ${CONSTRUCTYS_2027.annee}`,
    };
  }
  if (atlas2026Valide) {
    return {
      annee: ATLAS_CRITERES_AFFICHES.millesime,
      mentionAnnee: `barème Atlas ${ATLAS_CRITERES_AFFICHES.millesime} (${ATLAS_CRITERES_2027_A_CONFIRMER})`,
    };
  }
  return {
    annee: 2027,
    mentionAnnee: 'Critères 2027 en attente de publication ou de validation',
  };
}

export const FINANCEMENT_SOURCES = {
  constructysModalites2027: SITE_FINANCEMENT.opcoBtp.modalites2027Url,
  constructysConditions: SITE_FINANCEMENT.opcoBtp.conditionsPriseEnChargeUrl,
  constructysDemandes: SITE_FINANCEMENT.opcoBtp.demandesPriseEnChargeUrl,
  constructysProcess: SITE_FINANCEMENT.opcoBtp.modalitesDemandesUrl,
  constructysEgestion: SITE_FINANCEMENT.opcoBtp.egestionUrl,
  constructysZipBatiment: SITE_FINANCEMENT.opcoBtp.modalites2027BatimentZipUrl,
  constructysZipTp: SITE_FINANCEMENT.opcoBtp.modalites2027TpZipUrl,
  constructysZipNegoce: SITE_FINANCEMENT.opcoBtp.modalites2027NegoceZipUrl,
  atlasCriteres: SITE_FINANCEMENT.opcoMoe.criteresFinancementUrl,
  atlasBureauxEtudes: SITE_FINANCEMENT.opcoMoe.criteresBureauxEtudesUrl,
  atlasEconomistes: SITE_FINANCEMENT.opcoMoe.criteresEconomistesUrl,
  atlasEconomistesPdf: SITE_FINANCEMENT.opcoMoe.economistesCriteresPdfUrl,
  atlasPlan: SITE_FINANCEMENT.opcoMoe.planDevCompetencesUrl,
  atlasReglement: SITE_FINANCEMENT.opcoMoe.conditionsReglementUrl,
  atlasAgenda: SITE_FINANCEMENT.opcoMoe.agendaUrl,
  opcoEpCriteres: SITE_FINANCEMENT.opcoEp.criteresFinancementUrl,
  opcoEpArchitecture: SITE_FINANCEMENT.opcoEp.criteresArchitectureUrl,
  opcoEpServices: SITE_FINANCEMENT.opcoEp.servicesEnLigneUrl,
  opcoEpContact: SITE_FINANCEMENT.opcoEp.contactUrl,
  opcoEpFinancer: SITE_FINANCEMENT.opcoEp.financerProjetsUrl,
} as const;

export function tarifCatalogueHoraireHt(tarifHt: number, dureeHeures: number): number {
  return tarifHt / dureeHeures;
}

export const CATALOGUE_TARIFS_HORAIRES = {
  debutant4h: tarifCatalogueHoraireHt(SITE_TARIFS.participant4hNiveau1, 4),
  avance7h: tarifCatalogueHoraireHt(SITE_TARIFS.participant4hNiveau2, 7),
  approfondi14h: tarifCatalogueHoraireHt(SITE_TARIFS.participant14hApprofondi, 14),
} as const;
