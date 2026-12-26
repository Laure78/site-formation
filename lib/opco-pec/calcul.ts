/**
 * Moteur PEC OPCO — fonctions pures.
 * Seules les règles `validee` produisent un montant.
 * Un barème expiré n’est jamais reconduit.
 * Le catalogue IA OFC reste dans le budget annuel (hors budget TP : IA non nommée).
 */

import {
  messageCriteresEnAttente,
  OPCO_PEC_MENTION_RESULTAT,
  OPCO_PEC_TP_IA_A_CONFIRMER,
} from '@/lib/opco-pec/copy';
import {
  OPCO_PEC_REGLAGE_DEFAUT,
  OPCO_PEC_REGLES_SEED,
} from '@/lib/opco-pec/referentiel-seed';
import type {
  OpcoPecActivite,
  OpcoPecBranche,
  OpcoPecReglage,
  OpcoPecRegle,
} from '@/lib/opco-pec/types';

export type OpcoPecCalculEntree = {
  readonly dateDebut: string | null;
  readonly activite: OpcoPecActivite | null;
  readonly effectifSalaries: number | null;
  readonly dureeHeures: number;
  readonly stagiaires: number;
  readonly modalite: 'intra' | 'collective';
  readonly coutPedagogiqueHt: number;
  readonly budgetAnnuelDejaConsommeHt?: number | null;
  readonly apldR?: boolean;
  readonly remunerationHoraireChargeeHt?: number | null;
  readonly regles?: readonly OpcoPecRegle[];
  readonly reglage?: OpcoPecReglage;
  readonly usagePublic?: boolean;
};

export type OpcoPecCalculResultat = {
  readonly statut: 'estimee' | 'en_attente' | 'a_confirmer' | 'pas_estimation';
  readonly anneeBareme: number | null;
  readonly opco: 'Constructys' | 'Atlas' | null;
  readonly regleId: string | null;
  readonly coutPedagogiqueHt: number;
  readonly priseEnChargePedagogiqueHt: number | null;
  readonly resteAChargeHt: number | null;
  readonly resteAChargeAConfirmer: boolean;
  readonly remunerationHt: number | null;
  readonly fraisAnnexesHt: number | null;
  readonly plafondLimitant: string | null;
  readonly formule: string | null;
  readonly message: string | null;
  readonly mention: string;
};

function euros(value: number): number {
  return Math.round(value * 100) / 100;
}

function parseDateIso(value: string | null): Date | null {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T12:00:00`);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function anneeDepuisDateDebut(dateDebut: string | null): number | null {
  const date = parseDateIso(dateDebut);
  return date ? date.getFullYear() : null;
}

function brancheDepuisActivite(activite: OpcoPecActivite): OpcoPecBranche | null {
  if (activite === 'batiment') return 'batiment';
  if (activite === 'travaux-publics') return 'travaux-publics';
  if (activite === 'negoce') return 'negoce';
  if (activite === 'bureau-etudes') return 'bureaux-etudes';
  if (activite === 'economiste') return 'economistes';
  return null;
}

function opcoDepuisBranche(branche: OpcoPecBranche): 'Constructys' | 'Atlas' {
  return branche === 'bureaux-etudes' || branche === 'economistes' ? 'Atlas' : 'Constructys';
}

function dansValidite(regle: OpcoPecRegle, dateDebut: string): boolean {
  return dateDebut >= regle.debutValidite && dateDebut <= regle.finValidite;
}

function trouverRegle(
  regles: readonly OpcoPecRegle[],
  opts: {
    dateDebut: string;
    branche: OpcoPecBranche;
    effectif: number;
    atlas2026Valide: boolean;
  },
): OpcoPecRegle | null {
  const annee = Number(opts.dateDebut.slice(0, 4));
  const candidates = regles.filter((regle) => {
    if (regle.dispositif !== 'pdc') return false;
    if (regle.branche !== opts.branche) return false;
    if (opts.effectif < regle.effectifMin || opts.effectif > regle.effectifMax) return false;
    if (!dansValidite(regle, opts.dateDebut)) return false;
    if (regle.statut === 'expiree') return false;
    if (regle.statut !== 'validee') {
      if (
        opts.atlas2026Valide &&
        regle.opco === 'Atlas' &&
        regle.annee === 2026 &&
        annee === 2026 &&
        regle.statut === 'brouillon'
      ) {
        return true;
      }
      return false;
    }
    return true;
  });
  return candidates[0] ?? null;
}

function vide(
  statut: OpcoPecCalculResultat['statut'],
  cout: number,
  extra: Partial<OpcoPecCalculResultat> = {},
): OpcoPecCalculResultat {
  return {
    statut,
    anneeBareme: extra.anneeBareme ?? null,
    opco: extra.opco ?? null,
    regleId: extra.regleId ?? null,
    coutPedagogiqueHt: cout,
    priseEnChargePedagogiqueHt: extra.priseEnChargePedagogiqueHt ?? null,
    resteAChargeHt: extra.resteAChargeHt ?? null,
    resteAChargeAConfirmer: extra.resteAChargeAConfirmer ?? false,
    remunerationHt: extra.remunerationHt ?? null,
    fraisAnnexesHt: extra.fraisAnnexesHt ?? null,
    plafondLimitant: extra.plafondLimitant ?? null,
    formule: extra.formule ?? null,
    message: extra.message ?? null,
    mention: OPCO_PEC_MENTION_RESULTAT,
  };
}

export function calculerPecOpco(entree: OpcoPecCalculEntree): OpcoPecCalculResultat {
  const cout = euros(entree.coutPedagogiqueHt);
  const regles = entree.regles ?? OPCO_PEC_REGLES_SEED;
  const reglage = entree.reglage ?? OPCO_PEC_REGLAGE_DEFAUT;

  if (!entree.activite || entree.activite === 'autre') {
    return vide('pas_estimation', cout, {
      message: 'Aucun montant n’est estimé pour cette activité.',
    });
  }
  if (entree.effectifSalaries == null || entree.effectifSalaries < 1) {
    return vide('en_attente', cout, {
      message: 'Indiquez l’effectif de l’entreprise.',
    });
  }
  const annee = anneeDepuisDateDebut(entree.dateDebut);
  if (annee == null || !entree.dateDebut) {
    return vide('en_attente', cout, {
      message: 'Indiquez la date de début de la formation.',
    });
  }

  const branche = brancheDepuisActivite(entree.activite);
  if (!branche) {
    return vide('pas_estimation', cout, { anneeBareme: annee });
  }
  const opco = opcoDepuisBranche(branche);

  const regle = trouverRegle(regles, {
    dateDebut: entree.dateDebut,
    branche,
    effectif: entree.effectifSalaries,
    atlas2026Valide: reglage.atlas2026Valide,
  });

  if (!regle) {
    return vide('en_attente', cout, {
      anneeBareme: annee,
      opco,
      message: messageCriteresEnAttente(annee),
    });
  }

  if (regle.dureeMinHeures != null && entree.dureeHeures < regle.dureeMinHeures) {
    return vide('pas_estimation', cout, {
      anneeBareme: annee,
      opco,
      regleId: regle.id,
      message: `Durée inférieure au minimum publié (${regle.dureeMinHeures} h).`,
    });
  }
  if (regle.dureeMaxHeures != null && entree.dureeHeures > regle.dureeMaxHeures) {
    return vide('a_confirmer', cout, {
      anneeBareme: annee,
      opco,
      regleId: regle.id,
      message: `Durée supérieure au plafond publié (${regle.dureeMaxHeures} h). À confirmer auprès de l’OPCO.`,
    });
  }

  const candidats: { id: string; montant: number }[] = [
    { id: 'cout', montant: cout },
  ];
  if (regle.plafondHoraireStagiaireHt != null) {
    candidats.push({
      id: 'horaire',
      montant: euros(
        regle.plafondHoraireStagiaireHt * entree.dureeHeures * entree.stagiaires,
      ),
    });
  }
  if (
    entree.modalite === 'intra' &&
    regle.plafondHoraireGroupeHt != null
  ) {
    candidats.push({
      id: 'groupe',
      montant: euros(regle.plafondHoraireGroupeHt * entree.dureeHeures),
    });
  }
  if (regle.plafondJournalierHt != null) {
    const jours = entree.dureeHeures >= 14 ? 2 : 1;
    candidats.push({
      id: 'jour',
      montant: euros(regle.plafondJournalierHt * jours),
    });
  }

  let budgetAnnuel = regle.budgetAnnuelHt;
  if (entree.apldR && regle.budgetAnnuelApldHt != null) {
    budgetAnnuel = regle.budgetAnnuelApldHt;
  }
  if (budgetAnnuel != null) {
    const deja = entree.budgetAnnuelDejaConsommeHt ?? 0;
    if (deja < 0 || !Number.isFinite(deja)) {
      return vide('en_attente', cout, {
        anneeBareme: annee,
        opco,
        regleId: regle.id,
        message: 'Indiquez un budget OPCO déjà utilisé positif ou nul.',
      });
    }
    candidats.push({
      id: 'budget_annuel',
      montant: euros(Math.max(0, budgetAnnuel - deja)),
    });
  }

  const pec = euros(Math.max(0, Math.min(...candidats.map((item) => item.montant))));
  const limitant = candidats.find((item) => item.montant === pec) ?? candidats[0];
  const budgetRegionalInconnu =
    regle.branche === 'batiment' && regle.effectifMin >= 50 && regle.budgetAnnuelHt == null;

  let remunerationHt: number | null = null;
  if (
    regle.plafondRemunerationHoraireHt != null &&
    (regle.remunerationEffectifMax == null ||
      entree.effectifSalaries <= regle.remunerationEffectifMax)
  ) {
    const plafond = euros(
      regle.plafondRemunerationHoraireHt * entree.dureeHeures * entree.stagiaires,
    );
    if (entree.remunerationHoraireChargeeHt != null) {
      remunerationHt = euros(
        Math.min(
          plafond,
          entree.remunerationHoraireChargeeHt * entree.dureeHeures * entree.stagiaires,
        ),
      );
    } else {
      remunerationHt = plafond;
    }
  }

  const messages: string[] = [];
  if (regle.branche === 'travaux-publics' && entree.effectifSalaries < 50) {
    messages.push(OPCO_PEC_TP_IA_A_CONFIRMER);
  }
  if (budgetRegionalInconnu) {
    messages.push(
      'Budget régional des fonds conventionnels à confirmer auprès de la délégation Constructys.',
    );
  }

  return vide(budgetRegionalInconnu ? 'a_confirmer' : 'estimee', cout, {
    anneeBareme: annee,
    opco,
    regleId: regle.id,
    priseEnChargePedagogiqueHt: pec,
    resteAChargeHt: budgetRegionalInconnu ? null : euros(cout - pec),
    resteAChargeAConfirmer: budgetRegionalInconnu,
    remunerationHt,
    fraisAnnexesHt: 0,
    plafondLimitant: limitant.id,
    formule: candidats
      .map((item) => `${item.id} = ${item.montant.toLocaleString('fr-FR')} € HT`)
      .join(' ; '),
    message: messages.length > 0 ? messages.join(' ') : null,
  });
}

export function effectifDepuisTranche(
  tranche: string | null | undefined,
): number | null {
  if (tranche === '1-4') return 4;
  if (tranche === '5-10') return 10;
  if (tranche === '11-24') return 11;
  if (tranche === '25-49') return 25;
  if (tranche === '50-299') return 50;
  if (tranche === '300-plus') return 300;
  return null;
}
