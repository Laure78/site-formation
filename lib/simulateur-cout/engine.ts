/**
 * Moteur de calcul pur — aucune dépendance React.
 * Tous les montants sont en centimes entiers.
 */

import { repartirGroupes } from '@/lib/simulateur-cout/groups';
import { arrondirCentimesAffichage } from '@/lib/simulateur-cout/money';
import {
  messageParticipantsInvalides,
  parseParticipants,
} from '@/lib/simulateur-cout/participants';
import type {
  SimulateurEntree,
  SimulateurProgramme,
  SimulateurResultat,
} from '@/lib/simulateur-cout/types';

const RESULTAT_VIDE: Omit<SimulateurResultat, 'statut' | 'message'> = {
  programme: null,
  participants: null,
  modalite: null,
  dureeHeures: null,
  tarifParticipantCentimes: null,
  budgetCentimes: null,
  coutEffectifParParticipantCentimesArrondi: null,
  coutHoraireParParticipantCentimesArrondi: null,
  minimumFacturationApplique: false,
  minimumFacturationCentimes: null,
  sousSeuilPedagogique: false,
  plusDeCapaciteMax: false,
  repartition: null,
  budgetDisponible: false,
};

function resultat(
  statut: SimulateurResultat['statut'],
  message: string | null,
  extra: Partial<SimulateurResultat> = {},
): SimulateurResultat {
  return { ...RESULTAT_VIDE, statut, message, ...extra };
}

export function trouverProgramme(
  programmes: readonly SimulateurProgramme[],
  programmeId: string | null,
): SimulateurProgramme | null {
  if (!programmeId) return null;
  return programmes.find((item) => item.id === programmeId || item.slug === programmeId) ?? null;
}

function coutsUnitaires(
  budgetCentimes: number,
  participants: number,
  dureeHeures: number,
): Pick<
  SimulateurResultat,
  'coutEffectifParParticipantCentimesArrondi' | 'coutHoraireParParticipantCentimesArrondi'
> {
  const parParticipant = budgetCentimes / participants;
  const parHeure = parParticipant / dureeHeures;
  return {
    coutEffectifParParticipantCentimesArrondi: arrondirCentimesAffichage(parParticipant),
    coutHoraireParParticipantCentimesArrondi: arrondirCentimesAffichage(parHeure),
  };
}

/**
 * Recalcule une estimation. Ne jamais faire confiance à un montant fourni par le navigateur.
 */
export function calculerCoutFormation(
  programmes: readonly SimulateurProgramme[],
  entree: SimulateurEntree,
): SimulateurResultat {
  if (!entree.programmeId) {
    return resultat('incomplet', 'Choisissez une formation pour afficher une estimation.');
  }

  const programme = trouverProgramme(programmes, entree.programmeId);
  if (!programme || !programme.eligible) {
    return resultat('programme_inconnu', 'Cette formation n’est plus disponible au catalogue.');
  }

  if (entree.dureeHeures != null && entree.dureeHeures !== programme.dureeHeures) {
    return resultat(
      'format_incompatible',
      'Ce format ne correspond pas au programme sélectionné. Choisissez une formation compatible.',
      { programme, dureeHeures: entree.dureeHeures, modalite: entree.modalite },
    );
  }

  if (entree.participants == null || entree.participants === '') {
    return resultat('incomplet', 'Indiquez le nombre de collaborateurs.', {
      programme,
      dureeHeures: programme.dureeHeures,
      modalite: entree.modalite,
      tarifParticipantCentimes: programme.tarifParticipantCentimes,
    });
  }

  const parsed = parseParticipants(entree.participants);
  if (!parsed.ok) {
    return resultat('invalide', messageParticipantsInvalides(parsed.reason), {
      programme,
      dureeHeures: programme.dureeHeures,
      modalite: entree.modalite,
    });
  }

  if (!entree.modalite) {
    return resultat('incomplet', 'Choisissez une modalité : intra-entreprise ou session collective.', {
      programme,
      participants: parsed.value,
      dureeHeures: programme.dureeHeures,
      tarifParticipantCentimes: programme.tarifParticipantCentimes,
    });
  }

  if (!programme.modalites.includes(entree.modalite)) {
    return resultat('invalide', 'Cette modalité n’est pas proposée pour cette formation.', {
      programme,
      participants: parsed.value,
      modalite: entree.modalite,
      dureeHeures: programme.dureeHeures,
    });
  }

  if (programme.tarifParticipantCentimes == null || programme.tarifParticipantCentimes <= 0) {
    return resultat('devis', 'Tarif à confirmer sur devis.', {
      programme,
      participants: parsed.value,
      modalite: entree.modalite,
      dureeHeures: programme.dureeHeures,
    });
  }

  const participants = parsed.value;
  const tarif = programme.tarifParticipantCentimes;
  const sousSeuil = participants < programme.effectifMin;
  const plusDeMax = participants > programme.effectifMax;
  const base: Partial<SimulateurResultat> = {
    programme,
    participants,
    modalite: entree.modalite,
    dureeHeures: programme.dureeHeures,
    tarifParticipantCentimes: tarif,
    sousSeuilPedagogique: sousSeuil,
    plusDeCapaciteMax: plusDeMax,
    minimumFacturationCentimes: programme.minFacturationCentimes,
  };

  if (plusDeMax) {
    const repartition = repartirGroupes(
      participants,
      programme.effectifMin,
      programme.effectifMax,
    );
    if (!repartition.faisable) {
      return resultat(
        'sur_mesure',
        'Une organisation sur mesure est nécessaire.',
        { ...base, repartition },
      );
    }
    return resultat(
      'devis',
      'Budget à préciser sur devis',
      { ...base, repartition },
    );
  }

  if (entree.modalite === 'collective') {
    const budgetCentimes = participants * tarif;
    return resultat('calcule', null, {
      ...base,
      budgetCentimes,
      budgetDisponible: true,
      ...coutsUnitaires(budgetCentimes, participants, programme.dureeHeures),
    });
  }

  // Intra-entreprise
  if (sousSeuil) {
    const plancherOk =
      programme.petitGroupeIntraAvecPlancher &&
      programme.minFacturationCentimes != null &&
      programme.minFacturationCentimes > 0;

    if (!plancherOk) {
      return resultat(
        'devis',
        'Votre équipe compte moins de participants que le format habituel de cette formation.',
        base,
      );
    }

    const brut = participants * tarif;
    const budgetCentimes = Math.max(programme.minFacturationCentimes, brut);
    return resultat('calcule', 'Un minimum de facturation s’applique à cette session.', {
      ...base,
      budgetCentimes,
      budgetDisponible: true,
      minimumFacturationApplique: budgetCentimes > brut,
      ...coutsUnitaires(budgetCentimes, participants, programme.dureeHeures),
    });
  }

  const budgetCentimes = participants * tarif;
  return resultat('calcule', null, {
    ...base,
    budgetCentimes,
    budgetDisponible: true,
    ...coutsUnitaires(budgetCentimes, participants, programme.dureeHeures),
  });
}

/** Recalcul serveur — ignore tout montant éventuellement transmis par le client. */
export function recalculerCoutFormationServeur(
  programmes: readonly SimulateurProgramme[],
  entree: SimulateurEntree,
): SimulateurResultat {
  return calculerCoutFormation(programmes, entree);
}
