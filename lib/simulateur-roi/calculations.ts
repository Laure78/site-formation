/**
 * Formules pures du simulateur ROI.
 *
 * Arrondis :
 * - heures : 4 décimales internes, 2 à l’affichage ;
 * - montants : centimes entiers (Math.round) ;
 * - ROI et délai : 1 décimale à l’affichage, valeur brute conservée pour les tests.
 *
 * Une heure libérée n’est jamais assimilée à une économie de trésorerie.
 */

import { METIER_LIBELLES } from '@/lib/simulateur-roi/format';
import type {
  RoiAlerte,
  RoiIndicateurs,
  RoiMetierId,
  RoiMoisProjection,
  RoiResultat,
  RoiSaisie,
  RoiScenarioResultat,
  RoiTacheResultat,
} from '@/lib/simulateur-roi/types';

export function arrondirHeures(valeur: number): number {
  return Math.round(valeur * 10000) / 10000;
}

export function arrondirCentimes(valeur: number): number {
  return Math.round(valeur);
}

export function sommeCoutsInitiaux(saisie: RoiSaisie): number {
  const c = saisie.coutsInitiaux;
  return (
    c.formationCentimes +
    c.tempsFormationCentimes +
    c.preparationCentimes +
    c.parametrageCentimes +
    c.integrationCentimes +
    c.accompagnementCentimes
  );
}

export function depensesEligiblesFinancement(saisie: RoiSaisie): number {
  return sommeCoutsInitiaux(saisie);
}

export function financementApplique(saisie: RoiSaisie): {
  applique: number;
  depasse: boolean;
} {
  const eligible = depensesEligiblesFinancement(saisie);
  const demande = Math.max(0, saisie.financementConfirmeCentimes);
  if (demande > eligible) {
    return { applique: eligible, depasse: true };
  }
  return { applique: demande, depasse: false };
}

export function coutsRecurrentsAnnuels(saisie: RoiSaisie): number {
  const r = saisie.coutsRecurrents;
  const chatgpt = Math.max(0, r.licencesChatGpt) * Math.max(0, r.prixMensuelChatGptCentimes) * 12;
  const claude = Math.max(0, r.licencesClaude) * Math.max(0, r.prixMensuelClaudeCentimes) * 12;
  return (
    chatgpt +
    claude +
    Math.max(0, r.autresLicencesCentimesAnnuels) +
    Math.max(0, r.apiCentimesAnnuels) +
    Math.max(0, r.hebergementCentimesAnnuels) +
    Math.max(0, r.automatisationsCentimesAnnuels) +
    Math.max(0, r.maintenanceCentimesAnnuels) +
    Math.max(0, r.supervisionCentimesAnnuels)
  );
}

/** H = N × G × S × A */
export function heuresAnnuellesRapide(
  collaborateurs: number,
  heuresSemaine: number,
  semaines: number,
  taux: number,
): number {
  return arrondirHeures(
    Math.max(0, collaborateurs) *
      Math.max(0, heuresSemaine) *
      Math.max(0, semaines) *
      clampTaux(taux),
  );
}

export function clampTaux(taux: number): number {
  if (!Number.isFinite(taux)) return 0;
  return Math.min(1, Math.max(0, taux));
}

/**
 * Gain net / occurrence = temps initial − temps après IA − contrôle humain.
 * Le contrôle n’est pas retranché une seconde fois.
 */
export function gainNetMinutes(
  tempsInitialMinutes: number,
  tempsApresIaMinutes: number,
  tempsControleMinutes: number,
): number {
  return tempsInitialMinutes - tempsApresIaMinutes - tempsControleMinutes;
}

export function heuresAnnuellesTache(params: {
  tempsInitialMinutes: number;
  tempsApresIaMinutes: number;
  tempsControleMinutes: number;
  occurrencesParSemaine: number;
  collaborateurs: number;
  semaines: number;
  taux: number;
}): number {
  const gain = gainNetMinutes(
    params.tempsInitialMinutes,
    params.tempsApresIaMinutes,
    params.tempsControleMinutes,
  );
  return arrondirHeures(
    (gain / 60) *
      params.occurrencesParSemaine *
      params.collaborateurs *
      params.semaines *
      clampTaux(params.taux),
  );
}

export function valorisationCentimes(heures: number, coutHoraireCentimes: number): number {
  return arrondirCentimes(heures * coutHoraireCentimes);
}

export function roiPourcent(valorisation: number, coutTotal: number): number | null {
  if (coutTotal === 0) return null;
  return ((valorisation - coutTotal) / coutTotal) * 100;
}

export function delaiEquilibreMois(
  investissementNet: number,
  valorisationAnnuelle: number,
  coutsRecurrents: number,
): number | null {
  const margeMensuelle = (valorisationAnnuelle - coutsRecurrents) / 12;
  if (margeMensuelle <= 0) return null;
  return investissementNet / margeMensuelle;
}

export function seuilHeures(coutTotalCentimes: number, coutHoraireCentimes: number): number | null {
  if (coutHoraireCentimes <= 0) return null;
  return arrondirHeures(coutTotalCentimes / coutHoraireCentimes);
}

function moyenneCoefficients(coefficients: readonly number[]): number {
  if (coefficients.length === 0) return 1;
  const sum = coefficients.reduce((acc, item) => acc + clampTaux(item), 0);
  return sum / coefficients.length;
}

function heuresCiblesAnnuelles(saisie: RoiSaisie, tauxOverride?: number): {
  heures: number;
  valorisation: number;
  taches: RoiTacheResultat[];
} {
  if (saisie.mode === 'rapide') {
    const taux = tauxOverride ?? saisie.rapide.tauxRealisation;
    const heures = heuresAnnuellesRapide(
      saisie.rapide.collaborateurs,
      saisie.rapide.heuresSemaineParCollaborateur,
      saisie.rapide.semainesTravaillees,
      taux,
    );
    return {
      heures,
      valorisation: valorisationCentimes(heures, Math.max(0, saisie.rapide.coutHoraireCentimes)),
      taches: [],
    };
  }

  const taches: RoiTacheResultat[] = [];
  let heures = 0;
  let valorisation = 0;
  for (const groupe of saisie.groupes) {
    for (const tache of groupe.taches) {
      const taux = tauxOverride ?? tache.tauxRealisation;
      const heuresTache = heuresAnnuellesTache({
        tempsInitialMinutes: tache.tempsInitialMinutes,
        tempsApresIaMinutes: tache.tempsApresIaMinutes,
        tempsControleMinutes: tache.tempsControleMinutes,
        occurrencesParSemaine: tache.occurrencesParSemaine,
        collaborateurs: tache.collaborateurs,
        semaines: tache.semainesTravaillees,
        taux,
      });
      const valeur = valorisationCentimes(heuresTache, Math.max(0, tache.coutHoraireCentimes));
      taches.push({
        id: tache.id,
        groupeId: groupe.id,
        groupeNom: groupe.nom,
        metier: groupe.metier,
        libelle: tache.libelle,
        gainNetMinutesParOccurrence: gainNetMinutes(
          tache.tempsInitialMinutes,
          tache.tempsApresIaMinutes,
          tache.tempsControleMinutes,
        ),
        heuresAnnuelles: heuresTache,
        valorisationCentimes: valeur,
      });
      heures += heuresTache;
      valorisation += valeur;
    }
  }
  return { heures: arrondirHeures(heures), valorisation, taches };
}

function semainesReference(saisie: RoiSaisie): number {
  if (saisie.mode === 'rapide') return Math.max(0, saisie.rapide.semainesTravaillees);
  const semaines = saisie.groupes.flatMap((g) => g.taches.map((t) => t.semainesTravaillees));
  if (semaines.length === 0) return 44;
  return Math.max(0, semaines.reduce((a, b) => a + b, 0) / semaines.length);
}

function coutHoraireReference(saisie: RoiSaisie): number {
  if (saisie.mode === 'rapide') return Math.max(0, saisie.rapide.coutHoraireCentimes);
  const taches = saisie.groupes.flatMap((g) => g.taches);
  if (taches.length === 0) return 0;
  const heures = taches.map((tache) =>
    Math.abs(
      heuresAnnuellesTache({
        tempsInitialMinutes: tache.tempsInitialMinutes,
        tempsApresIaMinutes: tache.tempsApresIaMinutes,
        tempsControleMinutes: tache.tempsControleMinutes,
        occurrencesParSemaine: tache.occurrencesParSemaine,
        collaborateurs: tache.collaborateurs,
        semaines: tache.semainesTravaillees,
        taux: tache.tauxRealisation,
      }),
    ),
  );
  const totalHeures = heures.reduce((a, b) => a + b, 0);
  if (totalHeures === 0) return taches[0]?.coutHoraireCentimes ?? 0;
  const pondere = taches.reduce(
    (acc, tache, index) => acc + tache.coutHoraireCentimes * (heures[index] ?? 0),
    0,
  );
  return arrondirCentimes(pondere / totalHeures);
}

function construireIndicateurs(
  saisie: RoiSaisie,
  heuresCibles: number,
  valorisationCible: number,
): RoiIndicateurs {
  const facteurAnnee1 = saisie.monteeEnCharge.active
    ? moyenneCoefficients(saisie.monteeEnCharge.coefficientsMensuels)
    : 1;
  const heuresAnnuelles = arrondirHeures(heuresCibles * facteurAnnee1);
  const valorisation = arrondirCentimes(valorisationCible * facteurAnnee1);
  const brut = sommeCoutsInitiaux(saisie);
  const financement = financementApplique(saisie);
  const investissementNet = brut - financement.applique;
  const recurrents = coutsRecurrentsAnnuels(saisie);
  const coutTotal = investissementNet + recurrents;
  const valeurNette = valorisation - coutTotal;
  const semaines = semainesReference(saisie);
  const heuresSemaine = semaines > 0 ? arrondirHeures(heuresAnnuelles / semaines) : 0;
  const delai = delaiEquilibreMois(investissementNet, valorisationCible, recurrents);
  const roi = roiPourcent(valorisation, coutTotal);

  return {
    heuresSemaine,
    heuresAnnuelles,
    valorisationCentimes: valorisation,
    investissementInitialBrutCentimes: brut,
    financementAppliqueCentimes: financement.applique,
    investissementInitialNetCentimes: investissementNet,
    coutsRecurrentsAnnuelsCentimes: recurrents,
    coutTotalAnnee1Centimes: coutTotal,
    valeurNetteCentimes: valeurNette,
    roiPourcent: roi,
    delaiEquilibreMois: delai,
    delaiEquilibreLibelle:
      delai == null ? 'Équilibre non atteint avec ces hypothèses' : `${delai}`,
    seuilHeures: seuilHeures(coutTotal, coutHoraireReference(saisie)),
    economiesDocumenteesCentimes: Math.max(0, saisie.economiesDocumenteesCentimes),
  };
}

function alertesSaisie(saisie: RoiSaisie): RoiAlerte[] {
  const alertes: RoiAlerte[] = [];
  if (financementApplique(saisie).depasse) {
    alertes.push({
      code: 'financement-plafond',
      message:
        'Le financement confirmé dépasse les dépenses initiales renseignées. Il a été plafonné à ces dépenses. Aucune aide OPCO n’est calculée automatiquement.',
    });
  }
  if (saisie.mode === 'detaille') {
    for (const groupe of saisie.groupes) {
      const maxTache = groupe.taches.reduce((max, tache) => Math.max(max, tache.collaborateurs), 0);
      if (groupe.collaborateursGroupe > 0 && maxTache > groupe.collaborateursGroupe) {
        alertes.push({
          code: `double-comptage-${groupe.id}`,
          message: `Le groupe « ${groupe.nom} » déclare ${groupe.collaborateursGroupe} collaborateur(s), mais une tâche en compte ${maxTache}. Vérifiez qu’une même personne n’est pas comptée deux fois.`,
        });
      }
    }
  }
  if (saisie.exempleFictif) {
    alertes.push({
      code: 'exemple-fictif',
      message: 'Les chiffres affichés correspondent à un exemple pédagogique fictif, pas à un cas client.',
    });
  }
  return alertes;
}

function projectionMensuelle(
  saisie: RoiSaisie,
  heuresCibles: number,
  valorisationCible: number,
  indicateurs: RoiIndicateurs,
): RoiMoisProjection[] {
  const moisTotal = saisie.projectionAnnees * 12;
  const recurrentsMensuels = arrondirCentimes(indicateurs.coutsRecurrentsAnnuelsCentimes / 12);
  const heuresMensuellesCibles = heuresCibles / 12;
  const valorisationMensuelleCible = valorisationCible / 12;
  const coeffs = saisie.monteeEnCharge.active
    ? saisie.monteeEnCharge.coefficientsMensuels
    : Array.from({ length: 12 }, () => 1);

  const rows: RoiMoisProjection[] = [];
  let cumulVal = 0;
  let cumulCouts = 0;

  for (let mois = 1; mois <= moisTotal; mois += 1) {
    const anneeIndex = Math.floor((mois - 1) / 12);
    const moisDansAnnee = ((mois - 1) % 12) + 1;
    const coefficient =
      anneeIndex === 0 && saisie.monteeEnCharge.active
        ? clampTaux(coeffs[moisDansAnnee - 1] ?? 1)
        : 1;
    const heures = arrondirHeures(heuresMensuellesCibles * coefficient);
    const valorisation = arrondirCentimes(valorisationMensuelleCible * coefficient);
    const couts =
      mois === 1
        ? indicateurs.investissementInitialNetCentimes + recurrentsMensuels
        : recurrentsMensuels;
    cumulVal += valorisation;
    cumulCouts += couts;
    rows.push({
      mois,
      coefficient,
      heures,
      valorisationCentimes: valorisation,
      coutsCentimes: couts,
      cumulValorisationCentimes: cumulVal,
      cumulCoutsCentimes: cumulCouts,
      cumulNetCentimes: cumulVal - cumulCouts,
    });
  }
  return rows;
}

function agregerParMetier(taches: RoiTacheResultat[]) {
  const map = new Map<
    RoiMetierId,
    { metier: RoiMetierId; libelle: string; heuresAnnuelles: number; valorisationCentimes: number }
  >();
  for (const tache of taches) {
    const current = map.get(tache.metier) ?? {
      metier: tache.metier,
      libelle: METIER_LIBELLES[tache.metier] ?? tache.metier,
      heuresAnnuelles: 0,
      valorisationCentimes: 0,
    };
    current.heuresAnnuelles = arrondirHeures(current.heuresAnnuelles + tache.heuresAnnuelles);
    current.valorisationCentimes += tache.valorisationCentimes;
    map.set(tache.metier, current);
  }
  return [...map.values()];
}

export function calculerRoi(saisie: RoiSaisie, tauxOverride?: number): RoiResultat {
  const cibles = heuresCiblesAnnuelles(saisie, tauxOverride);
  const indicateurs = construireIndicateurs(saisie, cibles.heures, cibles.valorisation);
  const scenarios: RoiScenarioResultat[] = (
    [
      ['prudent', 'Prudent', saisie.scenarios.prudent],
      ['central', 'Central', saisie.scenarios.central],
      ['favorable', 'Favorable', saisie.scenarios.favorable],
    ] as const
  ).map(([id, libelle, taux]) => {
    const scenarioCibles = heuresCiblesAnnuelles(saisie, taux);
    return {
      id,
      libelle,
      tauxRealisation: clampTaux(taux),
      indicateurs: construireIndicateurs(saisie, scenarioCibles.heures, scenarioCibles.valorisation),
    };
  });

  return {
    mode: saisie.mode,
    exempleFictif: saisie.exempleFictif,
    indicateurs,
    taches: cibles.taches,
    parMetier: agregerParMetier(cibles.taches),
    scenarios,
    projection: projectionMensuelle(saisie, cibles.heures, cibles.valorisation, indicateurs),
    alertes: alertesSaisie(saisie),
  };
}
