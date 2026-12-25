import { SITE } from '@/lib/site-config';
import {
  SIMULATEUR_OPCO_MENTION,
  SIMULATEUR_RESTE_A_CONFIRMER,
} from '@/lib/simulateur-cout/copy';
import { formatEuroHtFromCentimes, formatEuroHtFromCentimesArrondis } from '@/lib/simulateur-cout/money';
import {
  libelleSimulateurActivite,
  libelleSimulateurEffectifEntreprise,
} from '@/lib/simulateur-cout/opco-activite';
import type { SimulateurResultat } from '@/lib/simulateur-cout/types';

const SITE_ORIGIN = 'https://www.laureolivie.fr';

export function montantOuSurDevis(resultat: SimulateurResultat): string {
  if (resultat.budgetDisponible && resultat.budgetCentimes != null) {
    return formatEuroHtFromCentimes(resultat.budgetCentimes);
  }
  return 'Sur devis';
}

export function coutEffectifOuSurDevis(resultat: SimulateurResultat): string {
  if (
    resultat.budgetDisponible &&
    resultat.coutEffectifParParticipantCentimesArrondi != null
  ) {
    return formatEuroHtFromCentimesArrondis(
      resultat.coutEffectifParParticipantCentimesArrondi,
    );
  }
  return 'Sur devis';
}

export function aideShareLabel(resultat: SimulateurResultat): string {
  if (
    (resultat.aide.statut === 'estimee' || resultat.aide.statut === 'a_confirmer_delegation') &&
    resultat.aide.aideCentimes != null
  ) {
    const opco = resultat.aide.opco ?? 'OPCO';
    return `jusqu’à ${formatEuroHtFromCentimes(resultat.aide.aideCentimes)} (${opco})`;
  }
  if (resultat.aide.message) return resultat.aide.message;
  return 'Non estimée';
}

export function resteShareLabel(resultat: SimulateurResultat): string {
  if (resultat.aide.statut !== 'estimee' && resultat.aide.statut !== 'a_confirmer_delegation') {
    return 'Non estimé';
  }
  if (resultat.aide.resteAChargeAConfirmer) return SIMULATEUR_RESTE_A_CONFIRMER;
  if (resultat.aide.resteAChargeCentimes != null) {
    return formatEuroHtFromCentimes(resultat.aide.resteAChargeCentimes);
  }
  return 'Non estimé';
}

export function buildDirectionShareText(resultat: SimulateurResultat, origin = SITE_ORIGIN): string {
  const programme = resultat.programme;
  const objectifs = programme?.objectifs?.length
    ? programme.objectifs.map((item) => `- ${item}`).join('\n')
    : '- Objectifs précisés sur le programme officiel';
  const programmeUrl = programme ? `${origin}${programme.ficheHref}` : `${origin}/formations`;
  const modalite =
    resultat.modalite === 'intra'
      ? 'intra-entreprise'
      : resultat.modalite === 'collective'
        ? 'session collective'
        : 'à préciser (intra-entreprise ou session collective)';

  const lignes = [
    'Objet — Projet de formation IA BTP',
    '',
    'Bonjour,',
    '',
    'Je souhaite proposer une formation adaptée aux besoins de notre équipe.',
    '',
    `Formation : ${programme?.titre ?? 'À préciser'}`,
    `Organisme : ${SITE.raisonSociale}`,
    `Durée : ${resultat.dureeHeures != null ? `${resultat.dureeHeures} heures` : 'À préciser'}`,
    `Participants : ${resultat.participants ?? 'À préciser'}`,
    `Modalité : ${modalite}`,
    `Tarif de la formation : ${montantOuSurDevis(resultat)}`,
    `Coût effectif par participant : ${coutEffectifOuSurDevis(resultat)}`,
  ];

  if (resultat.activite) {
    lignes.push(`Activité : ${libelleSimulateurActivite(resultat.activite)}`);
  }
  if (resultat.effectifEntreprise) {
    lignes.push(
      `Effectif de l’entreprise : ${libelleSimulateurEffectifEntreprise(resultat.effectifEntreprise)}`,
    );
  }
  if (resultat.activite && resultat.effectifEntreprise) {
    lignes.push(`Prise en charge estimée : ${aideShareLabel(resultat)}`);
    lignes.push(`Reste à charge estimé : ${resteShareLabel(resultat)}`);
    lignes.push(SIMULATEUR_OPCO_MENTION);
    if (resultat.aide.mentionDepot) lignes.push(resultat.aide.mentionDepot);
  } else {
    lignes.push(
      'Les possibilités de prise en charge pourront être étudiées selon les critères de notre OPCO.',
    );
  }

  lignes.push(
    '',
    'Objectifs pédagogiques :',
    objectifs,
    '',
    'Programme détaillé :',
    programmeUrl,
    '',
    'Cette estimation reste à confirmer par devis.',
    'Estimation indicative — ce document ne constitue pas un devis contractuel.',
  );

  return lignes.join('\n');
}

export function buildDirectionMailto(resultat: SimulateurResultat, origin = SITE_ORIGIN): string {
  const subject = encodeURIComponent('Projet de formation IA BTP');
  const body = encodeURIComponent(buildDirectionShareText(resultat, origin));
  return `mailto:?subject=${subject}&body=${body}`;
}
