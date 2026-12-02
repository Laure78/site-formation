/**
 * Registre « Retours de formation » — interventions et ateliers publiés.
 */
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { LINKS } from '@/lib/internal-links';

export type RetourFormationCategoryId =
  | 'formations-entreprise'
  | 'organisations-professionnelles'
  | 'ecoles-ingenieurs'
  | 'conferences-ateliers';

export type RetourFormationCategory = {
  readonly id: RetourFormationCategoryId;
  readonly label: string;
};

export const RETOURS_FORMATION_CATEGORIES: readonly RetourFormationCategory[] = [
  { id: 'formations-entreprise', label: 'Formations en entreprise' },
  { id: 'organisations-professionnelles', label: 'Organisations professionnelles' },
  { id: 'ecoles-ingenieurs', label: 'Écoles d’ingénieurs' },
  { id: 'conferences-ateliers', label: 'Conférences et ateliers' },
] as const;

export type RetourFormationAsset = {
  readonly href: string;
  readonly fileName: string;
  readonly label: string;
  readonly format: string;
  readonly bytes: number;
  readonly pages?: number;
};

export type RetourFormationEntry = {
  readonly slug: string;
  readonly published: boolean;
  readonly categoryId: RetourFormationCategoryId;
  readonly title: string;
  readonly cardTitle: string;
  readonly description: string;
  readonly dateIso: string;
  readonly dateLabelFr: string;
  readonly location: string;
  readonly organization: string;
  readonly durationLabel: string;
  readonly logoSrc: string;
  readonly logoAlt: string;
  readonly coverSrc?: string;
  readonly coverAlt?: string;
  readonly href: string;
  readonly keyFacts: readonly string[];
  readonly metadata: Metadata;
  readonly ogImage: { url: string; width: number; height: number; alt: string };
  readonly dateModifiedIso: string;
  /** Date ISO de première publication de la page (≠ date de l’intervention si différente). */
  readonly datePublishedIso: string;
};

export const RETOURS_FORMATIONS_HUB_PATH = '/retours-formations' as const;

export const RETOURS_FORMATIONS_HUB_SEO = {
  title: 'Retours de formation IA BTP',
  description:
    'Découvrez les formations IA BTP de Laure Olivié auprès des entreprises, fédérations professionnelles et écoles d’ingénieurs. Expertise et cas pratiques.',
  openGraphTitle: 'Retours de formation et interventions IA BTP',
  openGraphDescription:
    'Découvrez nos interventions professionnelles et nos cas pratiques d’intelligence artificielle appliquée aux métiers du bâtiment et des travaux publics.',
  image: {
    url: '/images/retours-formations/edubim-2026/og-estp-edubim-2026.webp',
    width: 1200,
    height: 630,
    alt: 'Retours de formation et interventions IA BTP — Laure Olivié',
  },
} as const;

/** Taille lisible (octets réels des fichiers statiques). */
export function formatRetourFormationFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} o`;
  if (bytes < 1024 * 1024) {
    const ko = bytes / 1024;
    return `${ko < 10 ? ko.toFixed(1).replace('.', ',') : Math.round(ko)} Ko`;
  }
  const mo = bytes / (1024 * 1024);
  return `${mo.toFixed(2).replace('.', ',')} Mo`;
}

const ESTP_SLUG = 'estp-edubim-2026';
const ESTP_PATH = `${RETOURS_FORMATIONS_HUB_PATH}/${ESTP_SLUG}`;

const ESTP_DATE_PUBLISHED = '2026-12-02';
const ESTP_DATE_MODIFIED = '2026-12-02';

const ESTP_METADATA = createPageMetadata({
  title: 'ESTP EduBIM 2026 : IA et gestion de chantier',
  description:
    'Atelier IA BTP à l’ESTP Cachan : comptes rendus de chantier, CCTP et devis avec ChatGPT et Claude. Téléchargez les supports, prompts et skills métier.',
  descriptionFinal: true,
  path: ESTP_PATH,
  openGraphType: 'article',
  openGraphTitle: 'EduBIM 2026 : IA au service du chantier',
  openGraphDescription:
    'Retour sur l’atelier de Laure Olivié à l’ESTP Cachan : trois démonstrations métier, ChatGPT, Claude, prompts et skills pour le conducteur de travaux.',
  article: {
    publishedTime: ESTP_DATE_PUBLISHED,
    modifiedTime: ESTP_DATE_MODIFIED,
    author: 'Laure Olivié',
    section: 'Retours de formation',
  },
  appendAuthorSuffix: false,
  image: {
    url: '/images/retours-formations/edubim-2026/og-estp-edubim-2026.webp',
    width: 1200,
    height: 630,
    alt: 'Atelier EduBIM 2026 — intelligence artificielle et gestion de chantier',
  },
});

const RETOURS_FORMATIONS_REGISTRY: readonly RetourFormationEntry[] = [
  {
    slug: ESTP_SLUG,
    published: true,
    categoryId: 'ecoles-ingenieurs',
    title: 'ESTP — EduBIM 2026 : l’IA au service de la gestion de chantier',
    cardTitle: 'ESTP — EduBIM 2026 : l’IA au service de la gestion de chantier',
    description:
      'Un atelier pratique consacré à l’utilisation de ChatGPT et Claude pour rédiger des comptes rendus de chantier, analyser des CCTP et comparer des devis fournisseurs.',
    dateIso: '2026-12-02',
    dateLabelFr: '2 décembre 2026',
    location: 'ESTP Cachan',
    organization: 'ESTP · EduBIM 2026',
    durationLabel: '1 h 30',
    logoSrc: '/images/retours-formations/edubim-2026/logo-estp.webp',
    logoAlt: 'Logo ESTP — École d’ingénieurs accueillant EduBIM 2026 à Cachan',
    coverSrc: '/images/retours-formations/edubim-2026/carrousel-cover.webp',
    coverAlt: 'Atelier EduBIM 2026 de Laure Olivié : intelligence artificielle et gestion de chantier',
    href: ESTP_PATH,
    keyFacts: [
      'ESTP Cachan',
      '1 h 30',
      '3 démonstrations métier',
      'Supports pédagogiques',
    ],
    metadata: ESTP_METADATA,
    ogImage: {
      url: '/images/retours-formations/edubim-2026/og-estp-edubim-2026.webp',
      width: 1200,
      height: 630,
      alt: 'EduBIM 2026 — IA et gestion de chantier — Laure Olivié et ESTP',
    },
    datePublishedIso: ESTP_DATE_PUBLISHED,
    dateModifiedIso: ESTP_DATE_MODIFIED,
  },
];

export function getRetoursFormationsAll(): readonly RetourFormationEntry[] {
  return RETOURS_FORMATIONS_REGISTRY;
}

export function getPublishedRetoursFormations(): readonly RetourFormationEntry[] {
  return RETOURS_FORMATIONS_REGISTRY.filter((r) => r.published);
}

export function getRetourFormationBySlug(slug: string): RetourFormationEntry | undefined {
  return RETOURS_FORMATIONS_REGISTRY.find((r) => r.slug === slug);
}

export function getRetoursFormationCategoriesWithContent(): readonly RetourFormationCategory[] {
  const published = getPublishedRetoursFormations();
  const ids = new Set(published.map((p) => p.categoryId));
  return RETOURS_FORMATION_CATEGORIES.filter((c) => ids.has(c.id));
}

export const EDUBIM_2026_ASSETS = {
  supportPdf: {
    href: '/documents/retours-formations/edubim-2026/support-de-formation.pdf',
    fileName: 'support-de-formation-edubim-2026.pdf',
    label: 'Support de formation',
    format: 'PDF',
    pages: 34,
    bytes: 1_099_599,
  },
  livretPdf: {
    href: '/documents/retours-formations/edubim-2026/livret-participant.pdf',
    fileName: 'livret-participant-edubim-2026.pdf',
    label: 'Livret du participant',
    format: 'PDF',
    pages: 11,
    bytes: 273_370,
  },
  dossierZip: {
    href: '/documents/retours-formations/edubim-2026/dossier-chantier-jean-moulin.zip',
    fileName: 'dossier-chantier-jean-moulin.zip',
    label: 'Dossier chantier Jean-Moulin',
    format: 'ZIP',
    bytes: 293_203,
  },
  carrouselPdf: {
    href: '/documents/retours-formations/edubim-2026/carrousel-pedagogique.pdf',
    fileName: 'carrousel-ia-chantier-edubim-2026.pdf',
    label: 'Carrousel pédagogique',
    format: 'PDF',
    pages: 10,
    bytes: 367_816,
  },
  chantierFiles: [
    {
      href: '/documents/retours-formations/edubim-2026/chantier/01_Fiche_chantier.pdf',
      fileName: '01_Fiche_chantier.pdf',
      label: 'Fiche chantier',
      format: 'PDF',
      bytes: 69_695,
    },
    {
      href: '/documents/retours-formations/edubim-2026/chantier/02_Notes_reunion_17_mars_2026.pdf',
      fileName: '02_Notes_reunion_17_mars_2026.pdf',
      label: 'Notes de réunion du 17 mars 2026',
      format: 'PDF',
      bytes: 64_365,
    },
    {
      href: '/documents/retours-formations/edubim-2026/chantier/03_CCTP_Lot02_Gros_oeuvre.pdf',
      fileName: '03_CCTP_Lot02_Gros_oeuvre.pdf',
      label: 'CCTP du lot 02 Gros œuvre',
      format: 'PDF',
      bytes: 122_043,
    },
    {
      href: '/documents/retours-formations/edubim-2026/chantier/04_Devis_A_LocaPro_Materiel.pdf',
      fileName: '04_Devis_A_LocaPro_Materiel.pdf',
      label: 'Devis A — location de matériel',
      format: 'PDF',
      bytes: 47_899,
    },
    {
      href: '/documents/retours-formations/edubim-2026/chantier/05_Devis_B_Etai_Services.pdf',
      fileName: '05_Devis_B_Etai_Services.pdf',
      label: 'Devis B — location de matériel',
      format: 'PDF',
      bytes: 47_631,
    },
  ],
  skills: [
    {
      href: '/documents/retours-formations/edubim-2026/skills/compte-rendu-chantier.zip',
      fileName: 'compte-rendu-chantier.zip',
      id: 'cr',
      title: 'Skill Compte rendu de chantier',
      example: '« Fais le CR de la réunion n° 11. »',
      description: 'Préparer un compte rendu structuré à partir de notes de réunion.',
      bytes: 1_318,
    },
    {
      href: '/documents/retours-formations/edubim-2026/skills/synthese-cctp.zip',
      fileName: 'synthese-cctp.zip',
      id: 'cctp',
      title: 'Skill Synthèse CCTP',
      example: '« Synthèse de ce CCTP pour l’équipe chantier. »',
      description: 'Produire une synthèse opérationnelle des exigences du CCTP.',
      bytes: 995,
    },
    {
      href: '/documents/retours-formations/edubim-2026/skills/comparatif-devis.zip',
      fileName: 'comparatif-devis.zip',
      id: 'devis',
      title: 'Skill Comparatif de devis',
      example: '« Compare ces devis d’étais sur 28 jours. »',
      description: 'Comparer et recalculer les offres fournisseurs.',
      bytes: 1_119,
    },
  ],
} as const;

export const RETOURS_FORMATIONS_HUB_LINKS = {
  hub: RETOURS_FORMATIONS_HUB_PATH,
  estp: ESTP_PATH,
  formations: LINKS.formations,
  guideConducteur: LINKS.guideConducteurTravauxIaBtp,
  guideChatgpt: LINKS.guideChatgptBtpConducteur,
  guideClaude: LINKS.guideClaudeBtpConducteur,
  ressources: LINKS.ressources,
  aPropos: LINKS.aPropos,
  avisClients: LINKS.avisClients,
  financement: LINKS.financement,
  parcoursConducteur: LINKS.parcoursConducteurDeTravaux,
  formationCdt: '/formations/ia-conduite-travaux-suivi-chantier',
} as const;