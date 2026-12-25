/**
 * Estimation d’aide OPCO — fonction pure, montants en centimes.
 * Barèmes : `config/opco-baremes.ts`.
 */

import {
  ATLAS_IDCC_1486_2026,
  ATLAS_IDCC_3213_2026,
  CONSTRUCTYS_BATIMENT_2026,
  CONSTRUCTYS_TP_2026,
  OPCO_BAREMES_ANNEE,
} from '@/config/opco-baremes';
import { SIMULATEUR_OPCO_MENTION } from '@/lib/simulateur-cout/copy';
import { joursPedagogiques } from '@/lib/simulateur-cout/tarifs-format';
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
};

function eurosVersCentimes(euros: number): number {
  return Math.round(euros * 100);
}

function parseBudgetDejaUtiliseCentimes(raw: unknown): number | null {
  if (raw == null || raw === '') return 0;
  const asNumber =
    typeof raw === 'number'
      ? raw
      : typeof raw === 'string'
        ? Number(raw.trim().replace(',', '.'))
        : Number.NaN;
  if (!Number.isFinite(asNumber) || asNumber < 0) return null;
  return Math.round(asNumber * 100);
}

function moinsDe11(effectif: SimulateurEffectifEntreprise): boolean {
  return effectif === '1-4' || effectif === '5-10';
}

function de11a49(effectif: SimulateurEffectifEntreprise): boolean {
  return effectif === '11-24' || effectif === '25-49';
}

function moinsDe50(effectif: SimulateurEffectifEntreprise): boolean {
  return moinsDe11(effectif) || de11a49(effectif);
}

function mentionConstructys(): Pick<
  SimulateurAideResultat,
  'opco' | 'millesime' | 'mentionBareme' | 'mentionDepot'
> {
  return {
    opco: 'Constructys',
    millesime: OPCO_BAREMES_ANNEE,
    mentionBareme: SIMULATEUR_OPCO_MENTION,
    mentionDepot: 'Demande à déposer au moins 15 jours avant le début de la formation.',
  };
}

function mentionAtlas(
  depot: string,
): Pick<SimulateurAideResultat, 'opco' | 'millesime' | 'mentionBareme' | 'mentionDepot'> {
  return {
    opco: 'Atlas',
    millesime: OPCO_BAREMES_ANNEE,
    mentionBareme: SIMULATEUR_OPCO_MENTION,
    mentionDepot: depot,
  };
}

type Candidat = {
  readonly id: SimulateurPlafondAide;
  readonly centimes: number;
  readonly libelle: string;
};

function appliquerMinimum(
  budgetCentimes: number,
  candidats: readonly Candidat[],
): Pick<
  SimulateurAideResultat,
  'aideCentimes' | 'resteAChargeCentimes' | 'resteAChargeAConfirmer' | 'plafondLimitant' | 'formule'
> {
  const tous: Candidat[] = [
    { id: 'budget', centimes: budgetCentimes, libelle: 'budget pédagogique total' },
    ...candidats,
  ];
  const aideCentimes = Math.max(
    0,
    Math.min(...tous.map((item) => item.centimes)),
  );
  const limitant = tous.find((item) => item.centimes === aideCentimes) ?? tous[0];
  const formule = tous
    .map((item) => `${item.libelle} = ${(item.centimes / 100).toLocaleString('fr-FR')} € HT`)
    .join(' ; ');
  const reste = budgetCentimes - aideCentimes;
  return {
    aideCentimes,
    resteAChargeCentimes: reste,
    resteAChargeAConfirmer: aideCentimes >= budgetCentimes && budgetCentimes > 0,
    plafondLimitant: limitant.id,
    formule: `Aide = minimum entre ${formule}. Plafond retenu : ${limitant.libelle}.`,
  };
}

export function estimerAideOpco(entree: {
  budgetCentimes: number;
  dureeHeures: SimulateurDureeHeures;
  participants: number;
  modalite: SimulateurModalite;
  activite: SimulateurActivite | null;
  effectifEntreprise: SimulateurEffectifEntreprise | null;
  budgetOpcoDejaUtiliseHt?: unknown;
}): SimulateurAideResultat {
  const { activite, effectifEntreprise } = entree;
  if (!activite || !effectifEntreprise) {
    return AIDE_VIDE;
  }

  if (activite === 'autre') {
    return {
      ...AIDE_VIDE,
      statut: 'autre',
      message:
        'Aucun montant n’est estimé pour cette activité. Consultez les possibilités de financement.',
    };
  }

  if (activite === 'batiment') {
    const meta = mentionConstructys();
    if (effectifEntreprise === '50-299') {
      return {
        ...AIDE_VIDE,
        ...meta,
        statut: 'a_confirmer_delegation',
        message: 'À confirmer avec votre délégation régionale',
      };
    }
    if (effectifEntreprise === '300-plus') {
      return {
        ...AIDE_VIDE,
        ...meta,
        statut: 'pas_estimation',
        message: 'Pas d’estimation pour cet effectif.',
      };
    }
    const bareme = moinsDe11(effectifEntreprise)
      ? CONSTRUCTYS_BATIMENT_2026.moins11
      : CONSTRUCTYS_BATIMENT_2026.de11a49;
    const horaire =
      eurosVersCentimes(bareme.plafondHoraireHtParStagiaire) *
      entree.dureeHeures *
      entree.participants;
    const candidats: Candidat[] = [
      {
        id: 'horaire',
        centimes: horaire,
        libelle: `plafond horaire (${bareme.plafondHoraireHtParStagiaire} € HT × ${entree.dureeHeures} h × ${entree.participants} stagiaire${entree.participants > 1 ? 's' : ''})`,
      },
    ];
    if (entree.modalite === 'intra') {
      const jours = joursPedagogiques(entree.dureeHeures);
      candidats.push({
        id: 'jour_groupe',
        centimes: eurosVersCentimes(bareme.plafondIntraHtParJourGroupe) * jours,
        libelle: `plafond jour/groupe (${bareme.plafondIntraHtParJourGroupe} € HT × ${jours} jour${jours > 1 ? 's' : ''})`,
      });
    }
    return {
      ...AIDE_VIDE,
      ...meta,
      statut: 'estimee',
      message: null,
      ...appliquerMinimum(entree.budgetCentimes, candidats),
    };
  }

  if (activite === 'travaux-publics') {
    const meta = mentionConstructys();
    if (!moinsDe50(effectifEntreprise)) {
      return {
        ...AIDE_VIDE,
        ...meta,
        statut: 'pas_estimation',
        message: 'Pas d’estimation pour cet effectif.',
      };
    }
    const deja = parseBudgetDejaUtiliseCentimes(entree.budgetOpcoDejaUtiliseHt);
    if (deja == null) {
      return {
        ...AIDE_VIDE,
        ...meta,
        statut: 'en_attente',
        message: 'Indiquez un budget OPCO déjà utilisé positif ou nul.',
      };
    }
    const annuelHt = CONSTRUCTYS_TP_2026.moins50.budgetAnnuelHt;
    const restant = Math.max(0, eurosVersCentimes(annuelHt) - deja);
    const horaire =
      eurosVersCentimes(CONSTRUCTYS_TP_2026.moins50.plafondHoraireHtParStagiaire) *
      entree.dureeHeures *
      entree.participants;
    return {
      ...AIDE_VIDE,
      ...meta,
      statut: 'estimee',
      message: null,
      ...appliquerMinimum(entree.budgetCentimes, [
        {
          id: 'horaire',
          centimes: horaire,
          libelle: `plafond horaire (${CONSTRUCTYS_TP_2026.moins50.plafondHoraireHtParStagiaire} € HT × ${entree.dureeHeures} h × ${entree.participants} stagiaire${entree.participants > 1 ? 's' : ''})`,
        },
        {
          id: 'budget_annuel',
          centimes: restant,
          libelle: `budget annuel restant (${annuelHt} € HT − déjà utilisé)`,
        },
      ]),
    };
  }

  if (activite === 'bureau-etudes') {
    const meta = mentionAtlas('Demande à déposer avant le début de la formation.');
    if (effectifEntreprise === '300-plus') {
      return {
        ...AIDE_VIDE,
        ...meta,
        statut: 'pas_estimation',
        message: 'Pas d’estimation pour cet effectif.',
      };
    }
    const annuelHt = moinsDe11(effectifEntreprise)
      ? ATLAS_IDCC_1486_2026.moins11BudgetAnnuelHt
      : de11a49(effectifEntreprise)
        ? ATLAS_IDCC_1486_2026.de11a49BudgetAnnuelHt
        : ATLAS_IDCC_1486_2026.de50a299BudgetAnnuelHt;
    const deja = parseBudgetDejaUtiliseCentimes(entree.budgetOpcoDejaUtiliseHt);
    if (deja == null) {
      return {
        ...AIDE_VIDE,
        ...meta,
        statut: 'en_attente',
        message: 'Indiquez un budget OPCO déjà utilisé positif ou nul.',
      };
    }
    const restant = Math.max(0, eurosVersCentimes(annuelHt) - deja);
    return {
      ...AIDE_VIDE,
      ...meta,
      statut: 'estimee',
      message: null,
      ...appliquerMinimum(entree.budgetCentimes, [
        {
          id: 'budget_annuel',
          centimes: restant,
          libelle: `budget annuel restant (${annuelHt} € HT − déjà utilisé)`,
        },
      ]),
    };
  }

  const meta = mentionAtlas(
    'Demande à déposer au moins une semaine avant le début de la formation.',
  );
  if (effectifEntreprise === '50-299' || effectifEntreprise === '300-plus') {
    return {
      ...AIDE_VIDE,
      ...meta,
      statut: 'pas_estimation',
      message: 'Pas d’estimation pour cet effectif.',
    };
  }
  const annuelHt =
    effectifEntreprise === '1-4'
      ? ATLAS_IDCC_3213_2026.de1a4BudgetAnnuelHt
      : effectifEntreprise === '25-49'
        ? ATLAS_IDCC_3213_2026.de25a49BudgetAnnuelHt
        : ATLAS_IDCC_3213_2026.de5a24BudgetAnnuelHt;
  const deja = parseBudgetDejaUtiliseCentimes(entree.budgetOpcoDejaUtiliseHt);
  if (deja == null) {
    return {
      ...AIDE_VIDE,
      ...meta,
      statut: 'en_attente',
      message: 'Indiquez un budget OPCO déjà utilisé positif ou nul.',
    };
  }
  const restant = Math.max(0, eurosVersCentimes(annuelHt) - deja);
  const horaire =
    eurosVersCentimes(ATLAS_IDCC_3213_2026.plafondHoraireHtParStagiaire) *
    entree.dureeHeures *
    entree.participants;
  return {
    ...AIDE_VIDE,
    ...meta,
    statut: 'estimee',
    message: null,
    ...appliquerMinimum(entree.budgetCentimes, [
      {
        id: 'horaire',
        centimes: horaire,
        libelle: `plafond horaire (${ATLAS_IDCC_3213_2026.plafondHoraireHtParStagiaire} € HT × ${entree.dureeHeures} h × ${entree.participants} stagiaire${entree.participants > 1 ? 's' : ''}, hypothèse basse)`,
      },
      {
        id: 'budget_annuel',
        centimes: restant,
        libelle: `budget annuel restant (${annuelHt} € HT − déjà utilisé)`,
      },
    ]),
  };
}
