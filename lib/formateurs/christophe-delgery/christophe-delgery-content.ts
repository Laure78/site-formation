/**
 * Contenu éditorial — fiche `/formateurs/christophe-delgery`.
 */
import type { FormationNiveau } from '@/data/formations';
import type { FAQItem } from '@/lib/faq';
import { FINANCEMENT_FORMULATION_PRUDENTE } from '@/lib/financement-copy';
import type { FormateurIaPageContent } from '@/lib/formateurs/formateur-ia-page-content';
import { formateurNiveauResumeLabel } from '@/lib/formateurs/formateur-niveau-resume';
import { LINKS } from '@/lib/internal-links';

export const CHRISTOPHE_DELGERY_SLUG = 'christophe-delgery' as const;
export const CHRISTOPHE_DELGERY_PATH = `/formateurs/${CHRISTOPHE_DELGERY_SLUG}` as const;

export const CHRISTOPHE_FORMATIONS_SECTION_ID = 'christophe-formations' as const;

export const CHRISTOPHE_DELGERY_METADATA = {
  title: 'Christophe Delgery | Formateur IA BTP – conformité et grands projets',
  description:
    'Christophe Delgery, formateur IA BTP pour OFC : appels d’offres, conformité, chantier. Catalogue niveaux 1 à 3. Paris, Lyon, Nantes, Rennes, Bordeaux.',
} as const;

export const CHRISTOPHE_DELGERY_EN_BREF =
  'Christophe Delgery est formateur en intelligence artificielle appliquée au BTP pour OFC Création d’Entreprise (marque commerciale Laure Olivié), organisme certifié Qualiopi. Ingénieur Centrale Méditerranée, ancien manager logistique chez Vinci Construction et Bouygues Bâtiment, il peut animer l’ensemble des formations IA du catalogue publié (niveaux 1 à 3), en présentiel selon les zones et disponibilités.';

export const CHRISTOPHE_HERO_LEAD =
  'De la conformité des dossiers à l’automatisation métier : des méthodes vérifiables pour intégrer ChatGPT et Claude dans le quotidien BTP.';

export const CHRISTOPHE_PARCOURS_HERO =
  'Ingénieur (Centrale Méditerranée) et titulaire d’un master supply chain et systèmes d’information, Christophe Delgery aide les professionnels du BTP à intégrer l’intelligence artificielle de façon concrète et fiable. Coach certifié (RNCP), formé à l’automatisation et à l’IA, il partage des méthodes pragmatiques sur les appels d’offres, la conformité, les CCTP et le suivi de chantier — avec relecture humaine à chaque étape sensible.';

export const CHRISTOPHE_FORMATIONS_INTRO =
  'Christophe Delgery peut intervenir sur les dix formations en intelligence artificielle appliquée au BTP du catalogue publié, du niveau débutant au niveau approfondi (applications métier, agents IA et automatisation), selon les dates, les lieux et les disponibilités.';

export const CHRISTOPHE_OUTILS_IA = [
  { label: 'ChatGPT', hint: 'Analyse documentaire, prompts structurés (méthode CRAFT) et production assistée.' },
  { label: 'Claude AI', hint: 'Dossiers complexes, skills et projets sur pièces BTP.' },
] as const;

export const CHRISTOPHE_PEDAGOGIE = [
  'Cas tirés de grands projets et de dossiers commerciaux complexes.',
  'Méthodes vérifiables : citations sources, contrôles et relecture humaine.',
  '70 % de pratique sur documents métier anonymisés ou fournis par l’entreprise.',
  'Automatisation et agents IA (niveau 3) avec limites claires et validation avant envoi.',
  'Protection des données et conformité des pièces fournisseurs.',
] as const;

export const CHRISTOPHE_PUBLIC_CIBLE = [
  'Conducteurs de travaux et responsables travaux',
  'Chargés d’affaires et référents appels d’offres',
  'Équipes conformité et achats BTP',
  'Dirigeants et cadres de PME du bâtiment et des travaux publics',
  'Référents digitaux et profils AMO / MOE',
  'Fonctions support préparant devis, CR et reporting',
] as const;

export const CHRISTOPHE_INTERVENTION_CARDS = [
  {
    key: 'ao',
    title: 'Appels d’offres et conformité',
    body: 'DCE, conformité fournisseurs, dossiers commerciaux complexes et exigences contractuelles.',
  },
  {
    key: 'terrain',
    title: 'IA sur le terrain BTP',
    body: 'Intégration progressive de l’IA dans les pratiques chantier et logistique, sans survendre les gains.',
  },
  {
    key: 'cctp',
    title: 'CCTP et suivi de chantier',
    body: 'Analyse de pièces, comptes rendus et tableaux d’actions avec renvoi aux sources.',
  },
  {
    key: 'logistique',
    title: 'Logistique et supply chain',
    body: 'Pilotage de flux, coordination d’équipes et aide à la décision sur grands projets.',
  },
  {
    key: 'auto',
    title: 'Automatisation métier',
    body: 'Agents IA et scénarios d’automatisation (niveau 3) avec points de contrôle humains.',
  },
  {
    key: 'securite',
    title: 'Sécurité et hypervision',
    body: 'Expérience produit sur solutions de sécurité, hypervision et automatisation chantier.',
  },
] as const;

const CHRISTOPHE_MAILLAGE_ALL = [
  { href: LINKS.formateurs, label: 'Nos formateurs' },
  { href: LINKS.formations, label: 'Catalogue des formations IA BTP' },
  { href: LINKS.formationIaAppelsOffresBtp, label: 'Formation IA appels d’offres' },
  { href: LINKS.formationConduiteTravauxSuiviChantier, label: 'Formation IA conduite de travaux' },
  { href: LINKS.formationIaMaitriseOeuvre, label: 'Formation IA maîtrise d’œuvre' },
  { href: LINKS.financement, label: 'Financement OPCO' },
] as const;

export const CHRISTOPHE_MAILLAGE = CHRISTOPHE_MAILLAGE_ALL;

export function christopheFormationsNiveauResume(niveau: FormationNiveau): string {
  return formateurNiveauResumeLabel(niveau);
}

export function getChristopheDelgeryFaqItems(): readonly FAQItem[] {
  return [
    {
      q: 'Qui est Christophe Delgery ?',
      a: 'Ingénieur diplômé de Centrale Méditerranée, il a managé la logistique chez Vinci Construction et Bouygues Bâtiment, été référent appels d’offres chez Logisur et travaille sur conformité fournisseurs et automatisation. Il forme aujourd’hui les équipes BTP à l’usage fiable de l’IA.',
    },
    {
      q: 'Quelles formations IA BTP peut-il animer ?',
      a: 'Les dix formations du catalogue OFC publié : une session niveau 1 (4 h), six sessions niveau 2 (7 h) et trois parcours niveau 3 (14 h) — applications métier, agents IA et automatisation.',
    },
    {
      q: 'Intervient-il sur la conformité et les appels d’offres ?',
      a: 'Oui. C’est un de ses domaines d’expérience : conformité fournisseurs, dossiers commerciaux complexes et exigences des marchés de travaux, avec des ateliers fondés sur des pièces réelles et une validation humaine systématique.',
    },
    {
      q: 'Où intervient-il ?',
      a: 'En présentiel en Île-de-France, à Lyon, Nantes, Rennes ou Bordeaux, selon les programmes planifiés et ses disponibilités.',
    },
    {
      q: 'Financement des formations ?',
      a: FINANCEMENT_FORMULATION_PRUDENTE,
    },
    {
      q: 'Comment prendre contact ?',
      a: 'Réservez une visio découverte gratuite ou demandez un devis via la page contact — nous confirmons le programme, le lieu et le formateur en charge sans engagement sur une session tant que le planning n’est pas validé.',
    },
  ];
}

export const CHRISTOPHE_FORMATEUR_IA_PAGE_CONTENT: FormateurIaPageContent = {
  id: 'christophe-delgery',
  jsonLdId: 'schema-christophe-delgery-profile',
  h1Id: 'christophe-delgery-h1',
  enBrefId: 'christophe-en-bref',
  enBrefHero: CHRISTOPHE_DELGERY_EN_BREF,
  quiEstHeadingId: 'christophe-qui-est',
  quiEstTitle: 'Qui est Christophe Delgery ?',
  quiEstBody: CHRISTOPHE_PARCOURS_HERO,
  badge: 'Formateur IA — bâtiment et travaux publics',
  h1: 'Christophe Delgery — Formateur en intelligence artificielle pour le BTP',
  tagline: CHRISTOPHE_HERO_LEAD,
  introParagraphs: [
    'Christophe Delgery accompagne les équipes BTP pour intégrer ChatGPT et Claude dans les dossiers réels : appels d’offres, conformité, CCTP et suivi de chantier.',
    'Il peut animer les dix formations IA du catalogue publié, du niveau débutant au niveau approfondi, en présentiel selon les zones et disponibilités.',
  ],
  visioSrc: 'formateur-christophe-delgery-hero',
  reassuranceItems: [
    'Manager logistique — Vinci Construction et Bouygues Bâtiment',
    'Référent appels d’offres et conformité fournisseurs',
    'Niveaux 1 à 3 — catalogue IA BTP complet',
    'Présentiel — Île-de-France, Lyon, Nantes, Rennes, Bordeaux',
  ],
  expertiseHeadingId: 'christophe-expertise-heading',
  expertiseTitle: 'Domaines d’expertise professionnelle',
  expertiseCards: CHRISTOPHE_INTERVENTION_CARDS,
  parcoursHeadingId: 'christophe-parcours-heading',
  parcoursTitle: 'Parcours et expérience professionnelle',
  parcoursBody: CHRISTOPHE_PARCOURS_HERO,
  outilsHeadingId: 'christophe-outils-heading',
  outilsTitle: 'Outils IA enseignés',
  outils: CHRISTOPHE_OUTILS_IA,
  formationsSectionId: CHRISTOPHE_FORMATIONS_SECTION_ID,
  formationsHeadingId: 'christophe-formations-heading',
  formationsTitle: 'Les formations IA BTP dispensées par Christophe Delgery',
  formationsIntro: CHRISTOPHE_FORMATIONS_INTRO,
  pedagogieHeadingId: 'christophe-pedagogie-heading',
  pedagogieTitle: 'Approche pédagogique',
  pedagogieItems: CHRISTOPHE_PEDAGOGIE,
  publicHeadingId: 'christophe-public-heading',
  publicTitle: 'Publics accompagnés',
  publicItems: CHRISTOPHE_PUBLIC_CIBLE,
  zonesHeadingId: 'christophe-zones-heading',
  zonesTitle: 'Les zones d’intervention de Christophe Delgery',
  closingHeadingId: 'christophe-closing-cta',
  getFaqItems: getChristopheDelgeryFaqItems,
};