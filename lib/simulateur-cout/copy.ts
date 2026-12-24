import { formatNumberFr } from '@/lib/format-number-fr';
import { LINKS } from '@/lib/internal-links';
import { SITE_TARIFS, SITE_TVA_FORMATION } from '@/lib/site-config';

const TARIF_4H = SITE_TARIFS.participant4hNiveau1;
const TARIF_7H = SITE_TARIFS.participant7hJournee;
const TARIF_14H = SITE_TARIFS.participant14hApprofondi;
const BUDGET_8_4H = 8 * TARIF_4H;
const BUDGET_8_7H = 8 * TARIF_7H;
const BUDGET_8_14H = 8 * TARIF_14H;

export const SIMULATEUR_COUT_PATH = LINKS.simulateurCoutFormation;

export const SIMULATEUR_COUT_TITLE = 'Simulateur de coût de formation IA BTP';

export const SIMULATEUR_COUT_H1 = 'Estimez le coût de votre formation IA BTP';

export const SIMULATEUR_COUT_META_DESCRIPTION =
  'Estimez le budget de votre formation IA BTP selon le programme, la durée et le nombre de participants. Simulation gratuite, sans inscription, en présentiel.';

export const SIMULATEUR_INTRO =
  'Choisissez votre formation et le nombre de collaborateurs à former. Votre estimation s’affiche immédiatement.';

export const SIMULATEUR_MENTION_GRATUIT = 'Gratuit · Sans inscription · Sans engagement';

export const SIMULATEUR_DISCLAIMER =
  'Estimation indicative, hors éventuels frais de déplacement. Le montant définitif sera précisé dans votre devis.';

export const SIMULATEUR_TVA = `TVA exonérée, ${SITE_TVA_FORMATION.articleLabel}.`;

export const SIMULATEUR_FINANCEMENT_TITRE = 'Une prise en charge est-elle possible ?';

export const SIMULATEUR_FINANCEMENT_TEXTE =
  'Selon votre entreprise, votre branche et les critères de votre OPCO, une prise en charge peut être envisagée sous réserve d’éligibilité et d’accord.';

export const SIMULATEUR_FINANCEMENT_CTA = 'Découvrir les possibilités de financement';

export const SIMULATEUR_MODALITE_INTRA = {
  label: 'Dans mon entreprise',
  detail:
    'Une formation organisée dans vos locaux pour vos collaborateurs, avec des exercices adaptés à vos métiers.',
} as const;

export const SIMULATEUR_MODALITE_COLLECTIVE = {
  label: 'Session collective',
  detail:
    'Une inscription individuelle ou en petit groupe sur une session disponible. Le nombre d’inscrits de votre entreprise n’est pas l’effectif total nécessaire pour maintenir une session.',
} as const;

export const SIMULATEUR_FAQ = [
  {
    q: 'Combien coûte une formation IA pour une entreprise ?',
    a: `Le catalogue public est tarifé par participant : ${formatNumberFr(TARIF_4H)} € HT pour 4 h (niveau débutant), ${formatNumberFr(TARIF_7H)} € HT pour 7 h (niveau avancé) et ${formatNumberFr(TARIF_14H)} € HT pour 14 h (niveau approfondi). Le tarif est identique en intra-entreprise et en session collective. Le devis précise le montant définitif.`,
  },
  {
    q: 'Quel budget prévoir pour 8 collaborateurs ?',
    a: `Pour une formation de 7 h à ${formatNumberFr(TARIF_7H)} € HT par participant, 8 collaborateurs représentent ${formatNumberFr(BUDGET_8_7H)} € HT de budget pédagogique, hors éventuels frais de déplacement. Pour 4 h à ${formatNumberFr(TARIF_4H)} € HT, le même effectif représente ${formatNumberFr(BUDGET_8_4H)} € HT. Pour 14 h à ${formatNumberFr(TARIF_14H)} € HT, ${formatNumberFr(BUDGET_8_14H)} € HT.`,
  },
  {
    q: 'Quelle différence entre intra-entreprise et session collective ?',
    a: 'En intra-entreprise, la formation se déroule dans vos locaux, pour vos collaborateurs. En session collective, un collaborateur ou un petit groupe rejoint une session disponible en Île-de-France. Le tarif catalogue par participant est identique. Une inscription individuelle en session collective n’est pas facturée au minimum de session.',
  },
  {
    q: 'Peut-on former plus de 12 personnes ?',
    a: 'Le format habituel d’une session catalogue est de 12 participants maximum. Au-delà, le simulateur calcule le nombre minimal de groupes. Si une répartition conforme aux seuils pédagogiques n’est pas possible, une organisation sur mesure est nécessaire. Aucune remise de volume n’est publiée : le budget se précise sur devis.',
  },
  {
    q: 'Les frais de déplacement sont-ils inclus ?',
    a: 'Non. L’estimation porte sur le budget pédagogique. Les éventuels frais de déplacement du formateur sont précisés sur devis, y compris pour une intra en Île-de-France ou, sur demande, à Bordeaux, Lyon, Nantes et Rennes.',
  },
  {
    q: 'Une prise en charge OPCO est-elle possible ?',
    a: 'Une prise en charge OPCO (Atlas, Constructys, OPCO EP) peut être envisagée selon éligibilité. Elle n’est pas automatique. Le montant affiché reste le budget pédagogique avant toute prise en charge éventuelle. Non éligible au CPF.',
  },
] as const;

export const SIMULATEUR_FAQ_SCHEMA = SIMULATEUR_FAQ.map((item) => ({
  q: item.q,
  a: item.a,
}));
