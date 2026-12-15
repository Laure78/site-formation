/**
 * Guide IA BTP — page `/ressources/guide-ia-btp` + PDF `public/guides/`.
 * Édition décembre 2026 · 27 pages · 9 cas · 31 consignes.
 */
import { LINKS } from '@/lib/internal-links';

export const GUIDE_IA_BTP_PATH = '/ressources/guide-ia-btp' as const;

export const GUIDE_IA_BTP_PDF_PATH = '/guides/guide-ia-btp-laure-olivie.pdf' as const;

export const GUIDE_IA_BTP_COVER_PATH = '/guides/guide-ia-btp-couverture.webp' as const;

export const GUIDE_IA_BTP_OG_PATH = '/guides/guide-ia-btp-og.jpg' as const;

export const GUIDE_IA_BTP = {
  path: GUIDE_IA_BTP_PATH,
  pdfPath: GUIDE_IA_BTP_PDF_PATH,
  coverPath: GUIDE_IA_BTP_COVER_PATH,
  ogPath: GUIDE_IA_BTP_OG_PATH,
  titleShort: 'Guide IA BTP',
  documentName: "L'intelligence artificielle dans le BTP — Guide pratique",
  pages: 27,
  casPratiques: 9,
  consignes: 31,
  tutoriels: 3,
  pdfSizeLabel: '1,2 Mo',
  datePublished: '2026-12-15',
  dateModified: '2026-12-15',
  editionLabel: 'Édition décembre 2026',
  coverAlt:
    "Couverture du guide L'intelligence artificielle dans le BTP par Laure Olivié",
  ogAlt: 'Guide IA BTP gratuit de Laure Olivié',
  coverWidth: 600,
  coverHeight: 849,
  ogWidth: 1200,
  ogHeight: 630,
  downloadFileName: 'guide-ia-btp-laure-olivie.pdf',
  ctaSrc: 'guide-ia-btp',
} as const;

export const GUIDE_IA_BTP_H1 =
  'Guide IA BTP gratuit : 9 cas pratiques et 31 prompts ChatGPT et Claude pour vos documents de chantier' as const;

export const GUIDE_IA_BTP_META_TITLE =
  'Guide IA BTP gratuit : 31 prompts ChatGPT | Laure Olivié' as const;

export const GUIDE_IA_BTP_META_DESCRIPTION =
  'Guide gratuit de 27 pages : 9 cas pratiques BTP (DCE, compte rendu, mémoire technique, PPSPS) et 31 prompts ChatGPT et Claude prêts à copier.' as const;

export const GUIDE_IA_BTP_CHAPO =
  "Appels d'offres, comptes rendus, mémoires techniques, réception, relances : dans une PME du BTP, l'écrit prend des heures. Ce guide gratuit montre, cas par cas, comment un assistant d'IA comme ChatGPT ou Claude prépare une première version de ces documents en quelques minutes, et ce que vous devez vérifier avant de les signer ou de les diffuser." as const;

export type GuideIaBtpFaqItem = {
  readonly question: string;
  readonly answer: string;
};

export const GUIDE_IA_BTP_FAQ: readonly GuideIaBtpFaqItem[] = [
  {
    question: 'Le guide IA BTP est-il vraiment gratuit ?',
    answer:
      'Oui. Le PDF de 27 pages se télécharge sans inscription depuis cette page.',
  },
  {
    question:
      'Faut-il un abonnement payant à ChatGPT ou Claude pour utiliser le guide ?',
    answer:
      "Non. La version gratuite suffit pour un premier essai. Un abonnement payant accepte des documents plus longs ; pour une entreprise, une offre équipe donne des réglages d'administration et des engagements sur l'usage des données.",
  },
  {
    question: 'ChatGPT peut-il analyser un DCE ?',
    answer:
      "Oui, il peut produire une fiche de synthèse d'une page à partir des pièces en PDF, avec la page d'origine de chaque information. Dates, pondérations et pénalités se vérifient ensuite sur les pièces, et les quantités lues sur plans se recomptent.",
  },
  {
    question: "L'IA peut-elle rédiger un mémoire technique ?",
    answer:
      'Elle peut proposer un plan calé sur les critères de jugement et rédiger chaque partie à partir de vos documents. Les moyens, qualifications et références engagent l’entreprise et se vérifient un par un.',
  },
  {
    question: "L'IA va-t-elle remplacer les conducteurs de travaux ?",
    answer:
      'Non. Elle prend en charge une partie de l’écrit, pas la décision ni le chantier. Plus de 90 % des professionnels des travaux publics ne lui font pas confiance pour décider (enquête FNTP, mai 2026).',
  },
  {
    question: 'Mes données de chantier sont-elles protégées avec l’IA ?',
    answer:
      "Cela dépend de l'outil et de l'offre. Vérifiez si vos contenus servent à entraîner le modèle, n'envoyez pas de données personnelles inutiles et fixez une règle interne d'une page.",
  },
  {
    question: 'Une formation à l’IA pour le BTP peut-elle être prise en charge ?',
    answer:
      "Oui, par l'OPCO de l'entreprise selon éligibilité : Constructys pour les entreprises du BTP, OPCO Atlas pour les bureaux d'études et la maîtrise d'œuvre. L'entreprise règle la formation puis se fait rembourser. Les formations ne sont pas éligibles au CPF.",
  },
] as const;

export const GUIDE_IA_BTP_SOMMAIRE = [
  {
    label: 'Pourquoi utiliser l’IA pour les documents du BTP ?',
    anchor: 'pourquoi-ia-documents-btp',
  },
  {
    label: 'Que contient le guide IA BTP ?',
    anchor: 'contenu-guide-ia-btp',
  },
  {
    label: 'Quels documents de chantier l’IA peut-elle préparer ?',
    anchor: 'documents-chantier-ia',
  },
  {
    label: 'Comment écrire un bon prompt pour le BTP ?',
    anchor: 'bon-prompt-btp',
  },
  {
    label: 'Quelles précautions prendre avec l’IA dans une entreprise du BTP ?',
    anchor: 'precautions-ia-btp',
  },
  {
    label: 'Qui a écrit ce guide ?',
    anchor: 'auteur-guide',
  },
  {
    label: 'Comment former vos équipes à l’IA dans le BTP ?',
    anchor: 'former-equipes-ia-btp',
  },
  {
    label: 'Questions fréquentes',
    anchor: 'faq-guide-ia-btp',
  },
] as const;

/** Liens internes autorisés dans le corps (vérifiés). */
export const GUIDE_IA_BTP_BODY_LINKS = {
  analyseDce: LINKS.iaAnalyseDce,
  compteRendu: LINKS.iaCompteRenduChantier,
  devisBatiment: LINKS.iaDevis,
  formateurs: LINKS.formateurs,
  formations: LINKS.formations,
  formationNiv01: LINKS.formationIaBtpNiveau1BatimentTp,
  aPropos: LINKS.aPropos,
} as const;
