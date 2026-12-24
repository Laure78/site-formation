import { SITE } from '@/lib/site-config';
import { formatEuroHtFromCentimes, formatEuroHtFromCentimesArrondis } from '@/lib/simulateur-cout/money';
import type { SimulateurResultat } from '@/lib/simulateur-cout/types';

const SITE_ORIGIN = 'https://www.laureolivie.fr';

export function libelleModalite(modalite: SimulateurResultat['modalite']): string {
  if (modalite === 'intra') return 'Intra-entreprise (dans vos locaux)';
  if (modalite === 'collective') return 'Session collective';
  return 'Non précisée';
}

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

export function buildDirectionShareText(resultat: SimulateurResultat, origin = SITE_ORIGIN): string {
  const programme = resultat.programme;
  const objectifs = programme?.objectifs?.length
    ? programme.objectifs.map((item) => `- ${item}`).join('\n')
    : '- Objectifs précisés sur le programme officiel';
  const programmeUrl = programme ? `${origin}${programme.ficheHref}` : `${origin}/formations`;

  return [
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
    `Modalité : ${libelleModalite(resultat.modalite)}`,
    `Budget pédagogique estimé : ${montantOuSurDevis(resultat)}`,
    `Coût effectif par participant : ${coutEffectifOuSurDevis(resultat)}`,
    '',
    'Objectifs pédagogiques :',
    objectifs,
    '',
    'Programme détaillé :',
    programmeUrl,
    '',
    'Les possibilités de prise en charge pourront être étudiées selon les critères de notre OPCO.',
    '',
    'Cette estimation reste à confirmer par devis.',
    'Estimation indicative — ce document ne constitue pas un devis contractuel.',
  ].join('\n');
}

export function buildDirectionMailto(resultat: SimulateurResultat, origin = SITE_ORIGIN): string {
  const subject = encodeURIComponent('Projet de formation IA BTP');
  const body = encodeURIComponent(buildDirectionShareText(resultat, origin));
  return `mailto:?subject=${subject}&body=${body}`;
}
