/**
 * Contenu fiche `/formateurs/laure-olivie` — aligné sur `/a-propos` (faits vérifiés).
 */
import type { FormationNiveau } from '@/data/formations';
import type { FAQItem } from '@/lib/faq';
import type { FormateurIaPageContent } from '@/lib/formateurs/formateur-ia-page-content';
import { A_PROPOS_REFERENCES_LOGOS } from '@/lib/a-propos-page-config';
import { FINANCEMENT_FORMULATION_PRUDENTE } from '@/lib/financement-copy';
import { formateurNiveauResumeLabel } from '@/lib/formateurs/formateur-niveau-resume';
import { LAURE_OLIVIE_LINKEDIN_LEARNING_COURSES } from '@/lib/laure-olivie-profile';
import { LINKEDIN_LEARNING_INSTRUCTOR_HREF } from '@/lib/linkedin-learning-a-propos-embeds';
import { PARTNER_WEBSITES } from '@/lib/client-logos';
import { LINKS } from '@/lib/internal-links';
import { SCHEMA_LINKEDIN_LEARNING_INSTRUCTOR_URL } from '@/lib/schema-constants';

export const LAURE_OLIVIE_SLUG = 'laure-olivie' as const;
export const LAURE_OLIVIE_PATH = `/formateurs/${LAURE_OLIVIE_SLUG}` as const;

export const LAURE_OLIVIE_METADATA = {
  title: 'Laure Olivié | Formatrice IA BTP – Île-de-France',
  description:
    'Laure Olivié, formatrice IA BTP en Île-de-France. Fondatrice OFC (Qualiopi). Ex-dirigeante ALIA BTP, instructrice LinkedIn Learning. Formations présentiel.',
} as const;

export const LAURE_OLIVIE_EN_BREF =
  'Laure Olivié est fondatrice et formatrice principale d’OFC Création d’Entreprise (marque commerciale Laure Olivié), organisme certifié Qualiopi. Formatrice en intelligence artificielle appliquée au BTP, elle coordonne l’équipe, anime les formations de niveaux 1 et 2 du catalogue IA en présentiel en Île-de-France et est instructrice LinkedIn Learning.';

export const LAURE_FORMATIONS_SECTION_ID = 'laure-formations' as const;

export const LAURE_EXPERTISE_CARDS = [
  {
    key: 'ao',
    title: 'Appels d’offres BTP',
    body: 'Analyse des DCE, CCTP, CCAP, DPGF et rédaction des mémoires techniques.',
  },
  {
    key: 'travaux',
    title: 'Conduite de travaux',
    body: 'Comptes rendus de chantier, plannings, PPSPS, DOE et suivi des réserves.',
  },
  {
    key: 'devis',
    title: 'Devis et chiffrage',
    body: 'Structuration des devis et assistance à la préparation des offres commerciales.',
  },
  {
    key: 'gestion',
    title: 'Direction et gestion de PME',
    body: 'Simplification des tâches administratives, commerciales et organisationnelles.',
  },
  {
    key: 'assistants',
    title: 'Assistants et agents IA',
    body: 'Création d’assistants personnalisés adaptés aux documents et processus métier.',
  },
  {
    key: 'auto',
    title: 'Automatisation et applications métier',
    body: 'Automatisation des tâches répétitives et création d’outils numériques adaptés aux entreprises du BTP.',
  },
] as const;

export type LaureTimelineStep = {
  periode: string;
  titre: string;
  intro?: string;
  bullets?: readonly string[];
  detail?: string;
};

/** Antéchronologique — source : page À propos / brief validé. */
export const LAURE_TIMELINE: readonly LaureTimelineStep[] = [
  {
    periode: 'Depuis 2022',
    titre: 'Formatrice IA BTP — OFC Création d’Entreprise',
    intro: 'Laure Olivié (marque commerciale et formatrice principale).',
    bullets: [
      'Conception et animation de formations IA BTP.',
      'Création de supports pédagogiques et de ressources métier.',
      'Accompagnement des PME du bâtiment et des travaux publics.',
      'Coordination pédagogique des formateurs.',
    ],
  },
  {
    periode: '2024 – 2026',
    titre: 'LinkedIn Learning et réseaux professionnels BTP',
    bullets: [
      'Publication de deux cours LinkedIn Learning.',
      'Interventions auprès de fédérations professionnelles et d’organismes de formation.',
    ],
  },
  {
    periode: '2017 – 2024',
    titre: 'Dirigeante d’ALIA BTP',
    intro: 'Entreprise francilienne de travaux publics et revêtements.',
    bullets: [
      'Direction et gestion de l’entreprise.',
      'Conduite et coordination de chantiers.',
      'Devis, chiffrage et appels d’offres.',
      'Organisation des équipes.',
      'Développement commercial.',
      'Pilotage de l’activité.',
    ],
  },
  {
    periode: '2019 – 2022',
    titre: 'Formatrice indépendante',
    bullets: [
      'Formation en création d’entreprise.',
      'Formation en marketing digital.',
      'Accompagnement des entrepreneurs.',
    ],
  },
  {
    periode: '2009 – 2019',
    titre: 'Chargée de formation — CNFPT Grande Couronne',
    bullets: [
      'Gestion et coordination de formations pour les agents publics.',
      'Organisation des parcours de formation.',
      'Logistique et suivi administratif.',
    ],
  },
];

export const LAURE_DIPLOMES = [
  {
    id: 'cnam',
    title: 'Master Stratégie d’entreprise',
    body: 'CNAM Paris — 2021.',
  },
  {
    id: 'linkedin',
    title: 'Instructrice LinkedIn Learning',
    body: 'Deux cours publiés sur l’intelligence artificielle appliquée au BTP et aux TPE/PME.',
    href: SCHEMA_LINKEDIN_LEARNING_INSTRUCTOR_URL,
    external: true,
  },
  {
    id: 'francenum',
    title: 'Activateur France Num',
    body: 'Accompagnement numérique des entreprises.',
    href: PARTNER_WEBSITES.franceNumActivateur,
    external: true,
  },
] as const;

export const LAURE_REFERENCES_LOGOS = A_PROPOS_REFERENCES_LOGOS;

export const LAURE_LINKEDIN_COURSES = LAURE_OLIVIE_LINKEDIN_LEARNING_COURSES;
export const LAURE_LINKEDIN_INSTRUCTOR_HREF = LINKEDIN_LEARNING_INSTRUCTOR_HREF;

export const LAURE_PEDAGOGIE = [
  'Exercices sur des documents métier.',
  'Environ 70 % de pratique.',
  'Méthodes et ressources réutilisables.',
  'Confidentialité et vérification humaine des productions IA.',
] as const;

export const LAURE_FORMATIONS_INTRO =
  'Laure Olivié coordonne l’équipe pédagogique et anime les sept formations IA BTP de niveaux 1 et 2 du catalogue publié (initiation à maîtrise d’œuvre et assistants IA), en présentiel en Île-de-France.';

export const LAURE_QUI_EST_BODY =
  'Laure Olivié est fondatrice et coordinatrice pédagogique d’OFC Création d’Entreprise (marque Laure Olivié), organisme certifié Qualiopi. Après sept années dans le BTP dont la direction d’ALIA BTP, et dix années au CNFPT, elle forme les équipes du secteur à l’usage professionnel de ChatGPT et Claude. Elle anime les formations catalogue de niveaux 1 et 2 en présentiel en Île-de-France, pilote l’équipe de formateurs et publie des cours LinkedIn Learning sur l’IA appliquée au BTP.';

export const LAURE_PUBLIC_CIBLE = [
  'Dirigeants de PME du bâtiment et des travaux publics',
  'Conducteurs de travaux et chefs de chantier',
  'Chargés d’affaires et fonctions commerciales',
  'Maîtres d’œuvre et bureaux d’études',
  'Assistants travaux et équipes administratives',
  'Référents digitaux en phase de déploiement IA',
] as const;

const LAURE_MAILLAGE_ALL = [
  { href: LINKS.formateurs, label: 'Nos formateurs' },
  { href: LINKS.formations, label: 'Catalogue des formations IA BTP' },
  { href: LINKS.aPropos, label: 'Organisme OFC Création d’Entreprise' },
  { href: LINKS.ressources, label: 'Guides IA BTP' },
  { href: LINKS.financement, label: 'Financement OPCO' },
] as const;

export const LAURE_MAILLAGE = LAURE_MAILLAGE_ALL;

export function laureFormationsNiveauResume(niveau: FormationNiveau): string {
  return formateurNiveauResumeLabel(niveau);
}

export function getLaureOlivieFaqItems(): readonly FAQItem[] {
  return [
    {
      q: 'Qui est Laure Olivié ?',
      a: 'Laure Olivié est une formatrice spécialisée en intelligence artificielle appliquée au bâtiment et aux travaux publics. Ancienne dirigeante d’ALIA BTP, elle est fondatrice d’OFC Création d’Entreprise, organisme certifié Qualiopi.',
    },
    {
      q: 'Quelle est son expérience dans le BTP ?',
      a: 'Elle dispose de sept années d’expérience dans le BTP, notamment à la direction d’ALIA BTP entre 2017 et 2024.',
    },
    {
      q: 'Quelle est son expérience dans la formation professionnelle ?',
      a: 'Elle a exercé pendant dix ans au CNFPT Grande Couronne dans la gestion et la coordination de formations professionnelles, avant de devenir formatrice indépendante puis de se spécialiser dans l’intelligence artificielle appliquée au BTP.',
    },
    {
      q: 'Quelles formations dispense-t-elle ?',
      a: 'Elle anime les sept formations IA BTP de niveaux 1 et 2 du catalogue publié (de l’initiation au perfectionnement métier, dont conduite de travaux, appels d’offres, Claude et maîtrise d’œuvre), et coordonne l’équipe pour les autres programmes.',
    },
    {
      q: 'Où intervient-elle ?',
      a: 'En présentiel, exclusivement en Île-de-France, auprès des dirigeants et collaborateurs des PME du bâtiment et des travaux publics.',
    },
    {
      q: 'Quel est le lien entre Laure Olivié et OFC Création d’Entreprise ?',
      a: 'Laure Olivié est la fondatrice et la formatrice principale d’OFC Création d’Entreprise. Son nom constitue également la marque commerciale de l’organisme.',
    },
    {
      q: 'Les formations sont-elles finançables par Constructys ?',
      a: `${FINANCEMENT_FORMULATION_PRUDENTE} Voir le <a href="${LINKS.financement}">guide financement Constructys</a>.`,
    },
  ];
}

export const LAURE_FORMATEUR_IA_PAGE_CONTENT: FormateurIaPageContent = {
  id: 'laure-olivie',
  jsonLdId: 'schema-laure-olivie-profile',
  h1Id: 'laure-olivie-h1',
  enBrefId: 'laure-en-bref',
  enBrefHero: LAURE_OLIVIE_EN_BREF,
  quiEstHeadingId: 'laure-qui-est',
  quiEstTitle: 'Qui est Laure Olivié ?',
  quiEstBody: LAURE_QUI_EST_BODY,
  badge: 'Fondatrice · formatrice IA BTP · coordinatrice pédagogique',
  h1: 'Laure Olivié — Formatrice en intelligence artificielle pour le BTP',
  tagline:
    'De la direction d’entreprise BTP à la formation IA : une expertise terrain au service des équipes du bâtiment et des travaux publics.',
  introParagraphs: [
    'Ancienne dirigeante d’ALIA BTP (travaux publics, Île-de-France, 2017-2024), Laure Olivié s’appuie sur sept années d’expérience dans le BTP et dix années au CNFPT en gestion de formations professionnelles.',
    'Fondatrice d’OFC Création d’Entreprise, organisme certifié Qualiopi, elle conçoit et anime des formations en intelligence artificielle adaptées aux métiers du bâtiment et des travaux publics.',
    'Instructrice LinkedIn Learning, elle coordonne l’équipe pédagogique et intervient sur les programmes de niveaux 1 et 2 du catalogue en présentiel en Île-de-France.',
  ],
  visioSrc: 'formateur-laure-olivie-hero',
  reassuranceItems: [
    '7 ans d’expérience dans le BTP',
    '10 ans au CNFPT — formation professionnelle',
    '2 cours LinkedIn Learning publiés',
    'Formations IA BTP depuis 2022 — présentiel Île-de-France',
  ],
  expertiseHeadingId: 'laure-expertise-heading',
  expertiseTitle: 'Expertise BTP et intelligence artificielle',
  expertiseCards: LAURE_EXPERTISE_CARDS,
  formationsSectionId: LAURE_FORMATIONS_SECTION_ID,
  formationsHeadingId: 'laure-formations-heading',
  formationsTitle: 'Les formations IA BTP dispensées par Laure Olivié',
  formationsIntro: LAURE_FORMATIONS_INTRO,
  pedagogieHeadingId: 'laure-pedagogie-heading',
  pedagogieTitle: 'Des formations conçues pour les réalités du terrain',
  pedagogieItems: LAURE_PEDAGOGIE,
  publicHeadingId: 'laure-public-heading',
  publicTitle: 'Publics accompagnés',
  publicItems: LAURE_PUBLIC_CIBLE,
  zonesHeadingId: 'laure-zones-heading',
  zonesTitle: 'Les zones d’intervention de Laure Olivié',
  closingHeadingId: 'laure-closing-cta',
  audienceModaliteLine:
    'Formations en présentiel en Île-de-France — inter ou intra, prise en charge OPCO selon éligibilité.',
  getFaqItems: getLaureOlivieFaqItems,
};