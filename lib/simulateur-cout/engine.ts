/**
 * Moteur de calcul pur — aucune dépendance React.
 * Tous les montants sont en centimes entiers.
 * Tarifs catalogue : `SITE_TARIFS` via `tarifs-format.ts`.
 */

import { estimerAideOpco } from '@/lib/simulateur-cout/aide-opco';
import { arrondirCentimesAffichage } from '@/lib/simulateur-cout/money';
import {
  messageParticipantsInvalides,
  parseParticipants,
} from '@/lib/simulateur-cout/participants';
import {
  minFacturationCentimesIntra,
  minFacturationParticipantsIntra,
  parseDureeHeuresSimulateur,
  SIMULATEUR_CAPACITE_MAX,
  SIMULATEUR_INTRA_4H_MIN_PARTICIPANTS,
  tarifCentimesParticipantPourDuree,
} from '@/lib/simulateur-cout/tarifs-format';
import type {
  SimulateurAideResultat,
  SimulateurDureeHeures,
  SimulateurEntree,
  SimulateurProgramme,
  SimulateurResultat,
} from '@/lib/simulateur-cout/types';

const AIDE_EN_ATTENTE: SimulateurAideResultat = {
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
  activite: null,
  effectifEntreprise: null,
  aide: AIDE_EN_ATTENTE,
};

function resultat(
  statut: SimulateurResultat['statut'],
  message: string | null,
  extra: Partial<SimulateurResultat> = {},
): SimulateurResultat {
  return { ...RESULTAT_VIDE, statut, message, ...extra };
}

export function programmeCompatibleAvecFormat(
  programme: SimulateurProgramme | null,
  dureeHeures: SimulateurDureeHeures | null,
): SimulateurProgramme | null {
  if (!programme || dureeHeures == null) return programme;
  return programme.dureeHeures === dureeHeures ? programme : null;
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

function attacherAide(
  base: SimulateurResultat,
  entree: SimulateurEntree,
): SimulateurResultat {
  const withMeta: SimulateurResultat = {
    ...base,
    activite: entree.activite ?? null,
    effectifEntreprise: entree.effectifEntreprise ?? null,
  };
  if (
    !withMeta.budgetDisponible ||
    withMeta.budgetCentimes == null ||
    withMeta.participants == null ||
    withMeta.modalite == null ||
    (withMeta.dureeHeures !== 4 && withMeta.dureeHeures !== 7 && withMeta.dureeHeures !== 14)
  ) {
    return { ...withMeta, aide: AIDE_EN_ATTENTE };
  }
  return {
    ...withMeta,
    aide: estimerAideOpco({
      budgetCentimes: withMeta.budgetCentimes,
      dureeHeures: withMeta.dureeHeures,
      participants: withMeta.participants,
      modalite: withMeta.modalite,
      activite: entree.activite ?? null,
      effectifEntreprise: entree.effectifEntreprise ?? null,
      budgetOpcoDejaUtiliseHt: entree.budgetOpcoDejaUtiliseHt,
      dateDebutFormation: entree.dateDebutFormation ?? null,
      apldR: entree.apldR === true,
      horsBudgetConfirmeParConstructys: entree.horsBudgetConfirmeParConstructys ?? null,
      opcoRegles: entree.opcoRegles,
      opcoReglage: entree.opcoReglage,
    }),
  };
}

/**
 * Recalcule une estimation. Ne jamais faire confiance à un montant fourni par le navigateur.
 */
export function calculerCoutFormation(
  programmes: readonly SimulateurProgramme[],
  entree: SimulateurEntree,
): SimulateurResultat {
  const programme = trouverProgramme(programmes, entree.programmeId);
  if (entree.programmeId && (!programme || !programme.eligible)) {
    return attacherAide(
      resultat('programme_inconnu', 'Cette formation n’est plus disponible au catalogue.'),
      entree,
    );
  }

  const dureeDepuisProgramme = programme?.dureeHeures ?? null;
  const dureeHeures =
    parseDureeHeuresSimulateur(entree.dureeHeures) ?? dureeDepuisProgramme;

  const dureeChoisie = parseDureeHeuresSimulateur(entree.dureeHeures);
  if (programme && dureeChoisie != null && programme.dureeHeures !== dureeChoisie) {
    return attacherAide(
      resultat(
        'format_incompatible',
        'Ce format ne correspond pas au programme sélectionné. Choisissez une formation compatible.',
        {
          programme,
          dureeHeures: dureeChoisie,
          modalite: entree.modalite,
          tarifParticipantCentimes: tarifCentimesParticipantPourDuree(dureeChoisie),
        },
      ),
      entree,
    );
  }

  if (dureeHeures == null) {
    return attacherAide(
      resultat('incomplet', 'Choisissez un format pour afficher le tarif.'),
      entree,
    );
  }

  const tarif = tarifCentimesParticipantPourDuree(dureeHeures);
  const minIntra = minFacturationCentimesIntra(dureeHeures);
  const contexteFormat: Partial<SimulateurResultat> = {
    programme,
    dureeHeures,
    modalite: entree.modalite,
    tarifParticipantCentimes: tarif,
    minimumFacturationCentimes: minIntra,
  };

  if (entree.attenteSaisieParticipants) {
    return attacherAide(
      resultat('incomplet', 'Indiquez le nombre de participants.', contexteFormat),
      entree,
    );
  }

  if (entree.participants == null || entree.participants === '') {
    return attacherAide(
      resultat('incomplet', 'Indiquez le nombre de collaborateurs.', contexteFormat),
      entree,
    );
  }

  const parsed = parseParticipants(entree.participants);
  if (!parsed.ok) {
    return attacherAide(
      resultat('invalide', messageParticipantsInvalides(parsed.reason), contexteFormat),
      entree,
    );
  }

  const participants = parsed.value;
  const plusDeMax = participants > SIMULATEUR_CAPACITE_MAX;
  const base: Partial<SimulateurResultat> = {
    ...contexteFormat,
    participants,
    plusDeCapaciteMax: plusDeMax,
  };

  if (plusDeMax) {
    return attacherAide(
      resultat('devis', 'Sur devis', { ...base, budgetDisponible: false }),
      entree,
    );
  }

  if (entree.modalite == null) {
    return attacherAide(
      resultat(
        'incomplet',
        'Choisissez une modalité (intra-entreprise ou session collective).',
        base,
      ),
      entree,
    );
  }

  if (
    entree.modalite === 'intra' &&
    dureeHeures === 4 &&
    participants < SIMULATEUR_INTRA_4H_MIN_PARTICIPANTS
  ) {
    return attacherAide(
      resultat(
        'sur_mesure',
        'Une organisation sur mesure est nécessaire. Vous pouvez aussi consulter les sessions collectives.',
        { ...base, sousSeuilPedagogique: true, budgetDisponible: false },
      ),
      entree,
    );
  }

  const minParticipantsIntra = minFacturationParticipantsIntra(dureeHeures);
  const appliquerPlancher =
    entree.modalite === 'intra' &&
    minParticipantsIntra != null &&
    participants < minParticipantsIntra;
  const participantsFactures = appliquerPlancher ? minParticipantsIntra : participants;
  const budgetCentimes = participantsFactures * tarif;
  const sousSeuil =
    programme != null
      ? participants < programme.effectifMin
      : dureeHeures === 4
        ? participants < SIMULATEUR_INTRA_4H_MIN_PARTICIPANTS
        : participants < (minParticipantsIntra ?? 1);

  const message = appliquerPlancher
    ? `En intra, le tarif de ${minParticipantsIntra} participants s’applique, soit le minimum de facturation publié.`
    : sousSeuil && entree.modalite === 'collective'
      ? `Le format habituel commence à ${programme?.effectifMin ?? (dureeHeures === 4 ? 8 : 5)} participants. Le montant affiché correspond au tarif catalogue par participant.`
      : null;

  return attacherAide(
    resultat('calcule', message, {
      ...base,
      budgetCentimes,
      budgetDisponible: true,
      minimumFacturationApplique: appliquerPlancher,
      sousSeuilPedagogique: sousSeuil,
      ...coutsUnitaires(budgetCentimes, participants, dureeHeures),
    }),
    entree,
  );
}

/** Recalcul serveur — ignore tout montant éventuellement transmis par le client. */
export function recalculerCoutFormationServeur(
  programmes: readonly SimulateurProgramme[],
  entree: SimulateurEntree,
): SimulateurResultat {
  return calculerCoutFormation(programmes, entree);
}
