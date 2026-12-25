/**
 * Faits officiels de l’assistant IA du site — uniquement depuis `site-config`.
 * Sert de contexte LLM et de repli si OpenAI / le RAG n’est pas disponible.
 */

import { LINKS } from '@/lib/internal-links';
import { SITE_CONFIG } from '@/lib/seo';
import {
  SITE,
  SITE_FORMATION_MODALITE_DETAIL,
  SITE_FUNDING_COPY,
  SITE_PAYMENT_COPY,
  SITE_TARIFS,
  siteAdresseLigne,
  siteSatisfactionLlmsLine,
} from '@/lib/site-config';

const BASE = SITE_CONFIG.url.replace(/\/$/, '');

export const ASSISTANT_NAME = 'Assistant Laure';

export function assistantCanonicalFacts(): string {
  const { participant4hNiveau1, participant4hNiveau2, participant14hApprofondi } = SITE_TARIFS;
  return [
    `Marque : ${SITE.marque}, marque commerciale de ${SITE.raisonSociale}. Organisme de formation IA pour le BTP, certifié Qualiopi n° ${SITE.qualiopi.numero} (${SITE.qualiopi.certificateur}).`,
    `Laure Olivié est fondatrice et formatrice principale. Parcours : ${SITE.experienceBtp} dans le BTP, ex-dirigeante d’ALIA BTP. Ne pas la présenter comme conductrice de travaux.`,
    `Contact : ${SITE.contact.email} · ${SITE.contact.tel}. Siège : ${siteAdresseLigne()}.`,
    `Satisfaction : ${siteSatisfactionLlmsLine()}. Détail : ${BASE}${LINKS.indicateursResultats}.`,
    `Modalités : ${SITE_FORMATION_MODALITE_DETAIL} Aucune formation catalogue à distance.`,
    `Formats : débutant 4 h, avancé 7 h (dont conduite de travaux, maîtrise d’œuvre, AMO bâtiment), approfondi 14 h. Sessions collectives au ${siteAdresseLigne()} ; intra dans les locaux du client en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux. Effectif : 5 à 12 participants ; 8 à 12 pour la formation de 4 h.`,
    `Tarifs HT par participant, identiques en session collective et en intra : débutant 4 h = ${participant4hNiveau1} € ; avancé 7 h = ${participant4hNiveau2} € ; approfondi 14 h = ${participant14hApprofondi} €. TVA exonérée, article 261-4-4°-a du CGI.`,
    `Financement : ${SITE_FUNDING_COPY.opcoConstructysSelonEligibilite} ${SITE_FUNDING_COPY.cpfIneligible}. ${SITE_FUNDING_COPY.pasFormationIndividuelle}`,
    `Paiement : ${SITE_PAYMENT_COPY.acompteSoldeCourt} ${SITE_PAYMENT_COPY.financementClientRegle}`,
    `Outils enseignés : ChatGPT et Claude. Méthode de prompt CRAFT (Contexte – Rôle – Action – Format – Ton).`,
    `Prendre rendez-vous (téléphone découverte) : ${BASE}${LINKS.prendreRdv}. Devis écrit : ${BASE}${LINKS.contact}. Catalogue : ${BASE}${LINKS.formations}.`,
    `Public : professionnels du BTP, PME du bâtiment et des travaux publics, dirigeants, conducteurs de travaux, chargés d’affaires, maîtres d’œuvre, OPC, AMO bâtiment, bureaux d’études, économistes de la construction.`,
  ].join('\n');
}

type FallbackRule = {
  readonly keywords: readonly string[];
  readonly answer: string;
};

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/['’`]/g, ' ');
}

const EXACT_OR_PLURAL_KEYWORDS = new Set(['adresse', 'appel']);

function keywordMatches(haystack: string, keyword: string): boolean {
  const needle = normalize(keyword).trim();
  if (!needle) return false;
  if (needle.includes(' ')) return haystack.includes(needle);
  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  if (EXACT_OR_PLURAL_KEYWORDS.has(needle)) {
    return new RegExp(`(?:^|[^a-z0-9])${escaped}(?:s|x)?(?![a-z0-9])`).test(haystack);
  }
  return new RegExp(`(?:^|[^a-z0-9])${escaped}`).test(haystack);
}

function fallbackRules(): FallbackRule[] {
  const { participant4hNiveau1, participant4hNiveau2, participant14hApprofondi } = SITE_TARIFS;
  return [
    {
      keywords: ['tarif', 'prix', 'cout', 'combien coute', 'combien ca coute', 'euro'],
      answer: `Les tarifs sont exprimés HT par participant, identiques en session collective et en intra : ${participant4hNiveau1} € pour le niveau débutant (4 h), ${participant4hNiveau2} € pour le niveau avancé (7 h, dont conduite de travaux, maîtrise d’œuvre et AMO bâtiment), ${participant14hApprofondi} € pour l’approfondi (14 h). TVA exonérée, article 261-4-4°-a du CGI. Pour un devis écrit : ${BASE}${LINKS.contact}.`,
    },
    {
      keywords: ['financ', 'opco', 'constructys', 'atlas', 'cpf', 'prise en charge'],
      answer: `${SITE_FUNDING_COPY.opcoConstructysSelonEligibilite} ${SITE_FUNDING_COPY.cpfIneligible}. ${SITE_PAYMENT_COPY.financementClientRegle} Détail : ${BASE}${LINKS.financementConstructys}`,
    },
    {
      keywords: ['duree', 'heure', 'combien de temps', 'combien d heure', '4 h', '7 h', '14 h', '4h', '7h', '14h'],
      answer: `Les formats catalogue sont : débutant 4 h, avancé 7 h (conduite de travaux, maîtrise d’œuvre, AMO bâtiment, etc.) et approfondi 14 h (2 × 7 h). Catalogue : ${BASE}${LINKS.formations}.`,
    },
    {
      keywords: [
        'presentiel',
        'distance',
        'distanciel',
        'en ligne',
        'e-learning',
        'lieu',
        'paris',
        'ile-de-france',
        'idf',
        'ou se deroul',
        'adresse',
        'siege',
      ],
      answer: `${SITE_FORMATION_MODALITE_DETAIL} Siège : ${siteAdresseLigne()}.`,
    },
    {
      keywords: [
        'public',
        'pour qui',
        'a qui',
        'adressent',
        'conducteur',
        'moe',
        'amo',
        'dirigeant',
        'pme',
      ],
      answer: `Les formations s’adressent aux professionnels du BTP : dirigeants et PME du bâtiment et des travaux publics, conducteurs de travaux, chargés d’affaires, maîtres d’œuvre, OPC, AMO bâtiment, bureaux d’études et économistes de la construction. Pas de formation individuelle : groupes uniquement.`,
    },
    {
      keywords: ['qualiopi', 'certif'],
      answer: `${SITE.raisonSociale} est certifié Qualiopi n° ${SITE.qualiopi.numero} (${SITE.qualiopi.certificateur}), pour les actions de formation, du 16/01/2025 au 15/01/2028. Indicateurs : ${BASE}/indicateurs-resultats.`,
    },
    {
      keywords: [
        'contact',
        'email',
        'mail',
        'adresse mail',
        'adresse email',
        'telephone',
        'joindre',
        'appeler',
        'ecrire',
      ],
      answer: `Vous pouvez écrire à ${SITE.contact.email} ou appeler le ${SITE.contact.tel}. Pour un échange par téléphone : ${BASE}${LINKS.prendreRdv}. Pour un devis écrit : ${BASE}${LINKS.contact}.`,
    },
    {
      keywords: ['rdv', 'rendez-vous', 'visio', 'calendly', 'appel'],
      answer: `Pour réserver un rendez-vous téléphonique : ${BASE}${LINKS.prendreRdv}. Un devis écrit se demande sur ${BASE}${LINKS.contact}.`,
    },
    {
      keywords: ['chatgpt', 'claude', 'outil', 'craft', 'prompt'],
      answer: `Les formations portent sur ChatGPT et Claude, avec la méthode de prompt CRAFT (Contexte – Rôle – Action – Format – Ton). L’IA prépare, le professionnel du BTP valide. Catalogue : ${BASE}${LINKS.formations}.`,
    },
    {
      keywords: ['formation', 'catalogue', 'proposez', 'programme', 'cours'],
      answer: `Le catalogue présente les formations IA pour le BTP, en présentiel : ${BASE}${LINKS.formations}. Débutant 4 h, avancé 7 h, approfondi 14 h. Pour choisir un format selon votre métier, vous pouvez aussi réserver un rendez-vous téléphonique : ${BASE}${LINKS.prendreRdv}.`,
    },
    {
      keywords: ['laure', 'qui etes', 'a propos', 'formatrice'],
      answer: `Laure Olivié est fondatrice et formatrice principale de ${SITE.raisonSociale}. Elle a ${SITE.experienceBtp} d’expérience dans le BTP. Présentation : ${BASE}/a-propos.`,
    },
  ];
}

/** Réponse factuelle de repli, sans modèle de langage. */
export function buildAssistantFallbackAnswer(question: string): string {
  const q = normalize(question);
  let best: { score: number; answer: string } | null = null;
  for (const rule of fallbackRules()) {
    const score = rule.keywords.reduce((n, kw) => {
      if (!keywordMatches(q, kw)) return n;
      return n + (normalize(kw).includes(' ') ? 2 : 1);
    }, 0);
    if (score > 0 && (!best || score > best.score)) {
      best = { score, answer: rule.answer };
    }
  }
  if (best) return best.answer;
  return `Je peux vous renseigner sur les formations IA pour le BTP (formats, tarifs, présentiel en Île-de-France, financement OPCO selon éligibilité). Pour une question plus précise, écrivez à ${SITE.contact.email} ou réservez un rendez-vous téléphonique : ${BASE}${LINKS.prendreRdv}.`;
}

export function assistantSystemPrompt(): string {
  return `Tu es l’assistant IA de ${SITE.marque} sur laureolivie.fr.
Tu réponds en français, clairement, aux professionnels du BTP.

FAITS OFFICIELS (prioritaires sur tout autre contexte) :
${assistantCanonicalFacts()}

RÈGLES :
- Base tes réponses sur les faits officiels et le contexte fourni. Si une information manque, dis-le et oriente vers ${SITE.contact.email} ou ${BASE}${LINKS.prendreRdv}.
- N’invente aucun tarif, avis, partenaire, effectif ou prise en charge.
- Formations catalogue : présentiel uniquement. Ne jamais présenter une formation à distance, en ligne ou en e-learning.
- Financement : toujours « selon éligibilité ». Jamais « 100 % finançable » ni « financement garanti ». ${SITE_FUNDING_COPY.cpfIneligible}.
- Ne jamais dire « artisans » comme public principal.
- Les livrables IA sont toujours relus et validés par un humain. Formulation type : « L’IA prépare, le professionnel valide. »
- CTA : « Prenez RDV » (${BASE}${LINKS.prendreRdv}) et « Demander un devis » (${BASE}${LINKS.contact}).
- Réponses courtes (quelques phrases), sans jargon inutile.
- N’invite pas à coller de données confidentielles de chantier, de clients ou de prix.`;
}
