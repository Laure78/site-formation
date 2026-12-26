import { formatNumberFr } from '@/lib/format-number-fr';
import { LINKS } from '@/lib/internal-links';
import { SITE_TARIFS, SITE_TVA_FORMATION } from '@/lib/site-config';
import { OPCO_PEC_TP_IA_A_CONFIRMER } from '@/lib/opco-pec/copy';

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
  'Obtenez une estimation immédiate, gratuite et sans engagement.';

export const SIMULATEUR_CATALOGUE_H2 = 'Estimez votre budget de formation IA BTP';

export const SIMULATEUR_CATALOGUE_SOUS_TITRE =
  'Calculez le coût de la formation de vos collaborateurs.';

export const SIMULATEUR_EXEMPLE =
  'Exemple de simulation : 7 h, 8 participants. Modifiez les paramètres pour votre besoin.';

export const SIMULATEUR_RESULTAT_KICKER = 'Budget pédagogique estimé';

export const SIMULATEUR_OPCO_CTA_RESULTAT = 'Estimer mon financement OPCO';

export const SIMULATEUR_COMPLET_LIEN = 'Accéder au simulateur complet';

export const SIMULATEUR_MENTION_GRATUIT = 'Gratuit · Sans inscription · Sans engagement';

export const SIMULATEUR_DISCLAIMER =
  'Estimation indicative du budget pédagogique, hors éventuels frais de déplacement et hors abonnements logiciels. Le montant définitif sera précisé dans votre devis.';

export const SIMULATEUR_TVA = `TVA exonérée, ${SITE_TVA_FORMATION.articleLabel}.`;

export const SIMULATEUR_OPCO_TITRE = 'Estimer ma prise en charge OPCO';

export const SIMULATEUR_OPCO_AIDE_SALARIES =
  'Estimation pour des participants salariés. Les dirigeants non salariés relèvent d’un autre financeur.';

export const SIMULATEUR_OPCO_MENTION =
  'Estimation indicative, sous réserve de l’accord de l’OPCO et des fonds disponibles. Prise en charge OPCO/Constructys selon éligibilité. Vous réglez la formation, puis demandez le remboursement à votre OPCO.';

export const SIMULATEUR_RESTE_A_CONFIRMER =
  'Selon votre budget annuel disponible, à confirmer avec votre OPCO';

export const SIMULATEUR_FINANCEMENT_LIEN_AUTRE = 'Voir les possibilités de financement';

export const SIMULATEUR_FINANCEMENT_TITRE = 'Une prise en charge est-elle possible ?';

export const SIMULATEUR_FINANCEMENT_TEXTE =
  'Selon votre entreprise, votre branche et les critères de votre OPCO, une prise en charge peut être envisagée sous réserve d’éligibilité et d’accord.';

export const SIMULATEUR_FINANCEMENT_CTA = 'Découvrir les financements';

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
    a: 'Le format habituel d’une session catalogue est de 12 participants maximum. Au-delà, le budget se précise sur devis. Aucune remise de volume n’est publiée.',
  },
  {
    q: 'Les frais de déplacement sont-ils inclus ?',
    a: 'Non. L’estimation porte sur le budget pédagogique. Les éventuels frais de déplacement du formateur sont précisés sur devis, y compris pour une intra en Île-de-France ou, sur demande, à Bordeaux, Lyon, Nantes et Rennes.',
  },
  {
    q: 'Une prise en charge OPCO est-elle possible ?',
    a: `Une prise en charge OPCO (Atlas, Constructys, OPCO EP) peut être envisagée selon éligibilité. Elle n’est pas automatique. Le simulateur peut estimer une prise en charge à partir des barèmes publiés, sous réserve d’accord de l’OPCO. ${OPCO_PEC_TP_IA_A_CONFIRMER} Non éligible au CPF.`,
  },
] as const;

export const SIMULATEUR_FAQ_SCHEMA = SIMULATEUR_FAQ.map((item) => ({
  q: item.q,
  a: item.a,
}));
