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
  dateModified: '2026-12-18',
  editionLabel: 'Guide pratique · Décembre 2026',
  coverAlt:
    "Couverture du guide L'intelligence artificielle dans le BTP par Laure Olivié",
  ogAlt: 'Guide IA BTP gratuit de Laure Olivié',
  coverWidth: 600,
  coverHeight: 849,
  ogWidth: 1200,
  ogHeight: 630,
  downloadFileName: 'guide-ia-btp-laure-olivie.pdf',
  readingMinutes: 25,
  ctaSrc: 'guide-ia-btp',
} as const;

export const GUIDE_IA_BTP_SCHEMA_NAME = 'Guide IA BTP gratuit' as const;

export const GUIDE_IA_BTP_H1 = 'Un guide IA BTP gratuit. Des cas concrets pour vos documents.' as const;

export const GUIDE_IA_BTP_SUBTITLE =
  '31 prompts ChatGPT et Claude pour vos documents de chantier' as const;

export const GUIDE_IA_BTP_ACCROCHE =
  'Analysez un DCE, préparez un compte rendu, un mémoire technique ou un DOE. Découvrez des méthodes concrètes, à adapter à vos dossiers et à contrôler avant diffusion.' as const;

export const GUIDE_IA_BTP_META_TITLE =
  'Guide IA BTP gratuit : 31 prompts ChatGPT | Laure Olivié' as const;

export const GUIDE_IA_BTP_META_DESCRIPTION =
  'Téléchargez le guide IA BTP gratuit : 9 cas pratiques, 31 prompts ChatGPT et Claude et 3 tutoriels pour vos documents de chantier. PDF sans inscription.' as const;

export const GUIDE_IA_BTP_CHAPO =
  "Appels d'offres, comptes rendus, mémoires techniques, réception, relances : dans une PME du BTP, l'écrit prend des heures. Ce guide gratuit montre, cas par cas, comment un assistant d'IA comme ChatGPT ou Claude prépare une première version de ces documents en quelques minutes, et ce que vous devez vérifier avant de les signer ou de les diffuser." as const;

export const GUIDE_IA_BTP_DOWNLOAD_LABEL = 'Télécharger le guide gratuit' as const;

export const GUIDE_IA_BTP_DOWNLOAD_ARIA =
  `Télécharger le guide IA BTP gratuit (PDF, ${GUIDE_IA_BTP.pages} pages, ${GUIDE_IA_BTP.pdfSizeLabel})` as const;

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

export type GuideIaBtpCasPratique = {
  readonly category: string;
  readonly title: string;
  readonly benefit: string;
  readonly detail: string;
  readonly href?: string;
  readonly linkLabel?: string;
};

/** Neuf cas du PDF, dans l’ordre du guide. Liens uniquement vers des pages vérifiées. */
export const GUIDE_IA_BTP_CAS: readonly GuideIaBtpCasPratique[] = [
  {
    category: 'Appels d’offres',
    title: 'Analyse de DCE',
    benefit: 'Une fiche d’une page, avec la page d’origine de chaque information.',
    detail:
      'Objet, lot, date limite, visite obligatoire, critères et pondération, pénalités. Dates, pondérations et pénalités se vérifient ensuite sur les pièces.',
    href: GUIDE_IA_BTP_BODY_LINKS.analyseDce,
    linkLabel: 'Analyse de DCE avec l’IA',
  },
  {
    category: 'Suivi de chantier',
    title: 'Compte rendu de chantier',
    benefit: 'Un tableau par lot, à partir de notes dictées.',
    detail:
      'Reprend la trame habituelle, les actions non soldées et la liste des points ambigus. Noms, dates et attribution des actions se relisent avant diffusion.',
    href: GUIDE_IA_BTP_BODY_LINKS.compteRendu,
    linkLabel: 'Compte rendu de chantier avec l’IA',
  },
  {
    category: 'Appels d’offres',
    title: 'Mémoire technique',
    benefit: 'Un plan calé sur les critères de jugement.',
    detail:
      'Rédaction à partir de vos seules références. Moyens, qualifications et références engagent l’entreprise et se vérifient un par un.',
  },
  {
    category: 'Prévention',
    title: 'PPSPS',
    benefit: 'Adapter la trame et repérer les exigences encore sans réponse.',
    detail:
      'À partir de votre trame, du plan général de coordination et de vos modes opératoires. L’analyse des risques reste de la responsabilité de l’entreprise.',
  },
  {
    category: 'Réception',
    title: 'DOE et réception',
    benefit: 'Un suivi pièce par pièce avant la remise du dossier.',
    detail:
      'Tableau des pièces exigées, relances et sommaire. La remise du DOE conditionne souvent le solde du marché.',
  },
  {
    category: 'Intervention',
    title: 'Rapport d’intervention',
    benefit: 'Constats, travaux réalisés et priorités, pour un gestionnaire d’immeuble.',
    detail:
      'Rapport de visite ou d’entretien à partir de vos notes et de vos photos, avec le risque si l’on attend.',
  },
  {
    category: 'Commercial',
    title: 'Relance de devis',
    benefit: 'Trois relances progressives, sans engagement non validé.',
    detail:
      'Rappel courtois, valeur ajoutée, puis proposition d’échange. Aucune remise ni délai que vous n’avez pas validé.',
    href: GUIDE_IA_BTP_BODY_LINKS.devisBatiment,
    linkLabel: 'Devis de bâtiment avec l’IA',
  },
  {
    category: 'Maîtrise d’œuvre',
    title: 'Ordre de service',
    benefit: 'Toutes les mentions obligatoires, prêtes à relire.',
    detail:
      'Numéro, date d’effet, destinataire, incidence sur le délai et le prix. La décision de prolonger ou de mettre en demeure reste la vôtre.',
  },
  {
    category: 'Clôture',
    title: 'Rapport de fin de chantier',
    benefit: 'Écarts de délai et de coût, réserves, enseignements.',
    detail:
      'Synthèse pour l’archivage, le retour d’expérience et la relation client. Chaque chiffre se vérifie contre vos documents.',
  },
] as const;

export const GUIDE_IA_BTP_CRAFT = [
  {
    label: 'Contexte',
    hint: 'Votre entreprise, le chantier, le document',
    example: 'Maçonnerie, 12 salariés, réhabilitation d’une école',
  },
  {
    label: 'Rôle',
    hint: 'Le point de vue à adopter',
    example: 'Conducteur de travaux expérimenté',
  },
  {
    label: 'Action',
    hint: 'Ce que vous attendez',
    example: 'Rédiger le compte rendu de la réunion',
  },
  {
    label: 'Format',
    hint: 'La forme du résultat',
    example: 'Tableau par lot : constat, action, responsable, échéance',
  },
  {
    label: 'Ton',
    hint: 'Le style attendu',
    example: 'Factuel, phrases courtes',
  },
] as const;

/** Consigne DCE extraite du PDF (cas pratique 1). */
export const GUIDE_IA_BTP_PROMPT_DCE =
  'Tu es chargé d’études dans une entreprise de [métier] de [nombre] salariés. À partir des pièces jointes du dossier de consultation, rédige une fiche de synthèse d’une page, en tableau information / contenu / pièce et page : objet du marché, lot, date et heure limite de remise, visite obligatoire, critères de jugement et pondération, pièces à remettre, pénalités, exigences techniques inhabituelles. Termine par les 3 points qui pourraient nous faire renoncer. N’invente rien : si une information est absente, écris « non trouvé ».';

export const GUIDE_IA_BTP_PRECAUTIONS = [
  {
    title: 'Confidentialité',
    text: 'Ni données personnelles inutiles, ni documents confidentiels d’un client sans son accord. Vérifiez si vos contenus servent à entraîner l’outil.',
  },
  {
    title: 'Relecture humaine',
    text: 'Un assistant d’IA peut inventer un chiffre, une date ou une référence. Vous restez responsable du document que vous signez.',
  },
  {
    title: 'Contrôle des sources',
    text: 'Quantités, prix, délais, références techniques : chaque élément se vérifie sur la pièce d’origine.',
  },
  {
    title: 'Règles internes',
    text: 'Une page suffit : qui utilise l’IA, pour quels documents, quelles données sont interdites, qui relit.',
  },
] as const;
