import { LINKS } from '@/lib/internal-links';
import { RESSOURCES_MINIATURES } from '@/lib/ressources-miniatures';

/** Métadonnées du guide AO BTP — source unique (page, catalogue, recherche, JSON-LD). */
export const GUIDE_REPONDRE_AO_BTP_OFC_2026 = {
  id: 'guide-repondre-ao-btp-ofc-2026',
  path: LINKS.guideRepondreAoBtpOfc2026,
  title: 'Répondre à un appel d’offres dans le BTP',
  titleShort: 'Répondre à un appel d’offres BTP avec l’IA',
  h1: 'Répondre à un appel d’offres dans le BTP. Une méthode en cinq étapes.',
  editionLabel: 'Édition 2026 · version 4',
  heroSubtitle:
    'Guide gratuit · PDF de 24 pages · Édition 2026, version 4 · avec Claude et ChatGPT',
  /** PDF servi au téléchargement (`public/ressources/pdf/`). */
  pdfPublic: {
    href: LINKS.pdfGuideRepondreAoBtpOfc2026,
    fileName: 'guide-repondre-ao-btp-ofc-2026.pdf',
    version: 4,
    pageCount: 24,
    regulatoryVerifiedAt: '2026-12-05' as const,
    toolsHelpVerifiedAt: '2026-12-06' as const,
    publishedAt: '2026-12-06' as const,
  },
  promptCount: 6,
  bonusPromptCount: 2,
  tutorialCount: 3,
  vigilancePointCount: 7,
  goNoGoCriteriaCount: 9,
  stepCount: 5,
  controlCount: 6,
  cover: RESSOURCES_MINIATURES.guideRepondreAo,
  datePublished: '2026-07-29' as const,
  /** Dernière mise à jour du contenu web (pas du PDF bloqué). */
  dateModified: '2026-12-06' as const,
  metaTitle: 'Guide AO BTP 2026 : Claude et ChatGPT',
  metaDescription:
    'Guide PDF gratuit 2026 : répondre à un appel d’offres BTP avec Claude et ChatGPT. Méthode en 5 étapes, 6 prompts, tutos Projets et Skills, check-list.',
  ogTitle: 'Guide AO BTP 2026 : Claude et ChatGPT',
  catalogPromise:
    'Une méthode en 5 étapes pour analyser le DCE, décider de répondre et préparer une offre complète — avec contrôle humain.',
  catalogDescription:
    'Version 4 (24 p.) : Claude et ChatGPT, DCE, Go/No-Go, chiffrage, mémoire, 6 prompts, tutos Projets et Skills, 6 contrôles IA.',
  catalogHighlights: ['Version 4 · 24 p.', '6 prompts IA', 'Claude et ChatGPT'] as const,
  hubDescription:
    'Méthode en 5 étapes pour répondre à un AO BTP (PDF v4, 24 p.) : DCE, Go/No-Go, chiffrage, mémoire technique, 6 prompts Claude et ChatGPT, contrôles sur les sorties IA.',
} as const;

export type GuideRepondreAoCaptureStep = {
  readonly step: string;
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
  readonly caption: string;
};

export type GuideRepondreAoPasAPas = {
  readonly tool: 'Claude' | 'ChatGPT';
  readonly steps: readonly GuideRepondreAoCaptureStep[];
};

/** Pas-à-pas écran par écran (DCE fictif, 6 décembre 2026) — version 4 du guide. */
export const GUIDE_REPONDRE_AO_PAS_A_PAS: readonly GuideRepondreAoPasAPas[] = [
  {
    tool: 'Claude',
    steps: [
      {
        step: '1',
        src: '/images/ressources/guide-ao/guide-ao-claude-01-nouveau-projet.webp',
        width: 1020,
        height: 860,
        alt: 'Capture Claude : création d’un projet personnel nommé AO — École Jules Ferry — Lot 03',
        caption: 'Nouveau projet : un projet par consultation, objectif et coordinateur désactivé.',
      },
      {
        step: '2',
        src: '/images/ressources/guide-ao/guide-ao-claude-02-instructions-projet.webp',
        width: 1024,
        height: 776,
        alt: 'Capture Claude : instructions du projet avec le kit modèle AO et les règles de citation des pièces',
        caption: 'Instructions : collez le kit modèle (page 15 du guide), crochets remplis.',
      },
      {
        step: '3',
        src: '/images/ressources/guide-ao/guide-ao-claude-03-pieces-dce.webp',
        width: 1024,
        height: 809,
        alt: 'Capture Claude : contexte du projet avec RC, CCAP, CCTP, DPGF et fiches références',
        caption: 'Contexte : déposez uniquement les pièces du lot (RC, CCAP, CCTP, DPGF, références).',
      },
      {
        step: '4',
        src: '/images/ressources/guide-ao/guide-ao-claude-04-reponse-prompt-1-sourcee.webp',
        width: 1024,
        height: 536,
        alt: 'Capture Claude : fiche de synthèse DCE avec pondération des critères et source RC art. 7.2 p. 6',
        caption: 'Prompt 1 : fiche des 8 informations — chaque donnée sourcée (pièce, article, page).',
      },
    ],
  },
  {
    tool: 'ChatGPT',
    steps: [
      {
        step: '1',
        src: '/images/ressources/guide-ao/guide-ao-chatgpt-01-nouveau-projet.webp',
        width: 1016,
        height: 558,
        alt: 'Capture ChatGPT : création d’un projet AO — École Jules Ferry — Lot 03',
        caption: 'Projets › Nouveau projet : nommez la consultation comme sur le DCE.',
      },
      {
        step: '2',
        src: '/images/ressources/guide-ao/guide-ao-chatgpt-02-instructions-projet.webp',
        width: 961,
        height: 1024,
        alt: 'Capture ChatGPT : paramètres du projet avec instructions métier et règles de citation',
        caption: 'Paramètres › Instructions : même kit que pour Claude, puis Enregistrer.',
      },
      {
        step: '3',
        src: '/images/ressources/guide-ao/guide-ao-chatgpt-03-sources-dce.webp',
        width: 1024,
        height: 862,
        alt: 'Capture ChatGPT : onglet Sources avec RC, CCAP, CCTP et DPGF du lot',
        caption: 'Sources : ajoutez RC, CCAP, CCTP et DPGF (.xlsx de préférence).',
      },
      {
        step: '4',
        src: '/images/ressources/guide-ao/guide-ao-chatgpt-04-reponse-prompt-2-dpgf-cctp.webp',
        width: 1024,
        height: 687,
        alt: 'Capture ChatGPT : audit CCTP et DPGF avec références CCTP et correspondance DPGF à vérifier',
        caption:
          'Prompt 2 : croisement CCTP / DPGF — références Excel (poste, ligne) ; qualifiez chaque écart avant de chiffrer.',
      },
    ],
  },
] as const;

/** Aplatit les captures pour scripts ou aperçus (2 vignettes max : réponses prompts 1 et 2). */
export const GUIDE_REPONDRE_AO_CAPTURES = [
  GUIDE_REPONDRE_AO_PAS_A_PAS[0]!.steps[3]!,
  GUIDE_REPONDRE_AO_PAS_A_PAS[1]!.steps[3]!,
] as const;

/** Réponse FAQ « Que contient le guide… » — alignée PDF v4 en ligne. */
export function guideRepondreAoPdfPublicSummary(): string {
  const { promptCount, controlCount, stepCount, pdfPublic } = GUIDE_REPONDRE_AO_BTP_OFC_2026;
  const { pageCount } = pdfPublic;
  return `Un PDF gratuit de ${pageCount} pages : la méthode en ${stepCount} étapes, ${promptCount} prompts pour Claude et ChatGPT, les fonctions utiles de chaque outil, 3 tutos Projets et Skills, le cadre réglementaire 2026, ${controlCount} contrôles et une check-list.`;
}

function formatFrDate(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${Number(d)} ${monthFr(Number(m))} ${y}`;
}

function monthFr(m: number): string {
  return (
    [
      'janvier',
      'février',
      'mars',
      'avril',
      'mai',
      'juin',
      'juillet',
      'août',
      'septembre',
      'octobre',
      'novembre',
      'décembre',
    ][m - 1] ?? ''
  );
}

/** Date réglementaire formatée pour l’affichage (ex. FAQ version en ligne). */
export function guideRepondreAoRegulatoryVerifiedLabel(): string {
  return formatFrDate(GUIDE_REPONDRE_AO_BTP_OFC_2026.pdfPublic.regulatoryVerifiedAt);
}