/**
 * Contenu éditorial — fiche `/formateurs/louis-ndam` (source : CV Louis Ndam, déc. 2026).
 */
import type { FormationNiveau } from '@/data/formations';
import type { FAQItem } from '@/lib/faq';
import type { FormateurIaPageContent } from '@/lib/formateurs/formateur-ia-page-content';
import { formateurNiveauResumeLabel } from '@/lib/formateurs/formateur-niveau-resume';
import { FINANCEMENT_FORMULATION_PRUDENTE } from '@/lib/financement-copy';
import { LINKS } from '@/lib/internal-links';

export const LOUIS_NDAM_SLUG = 'louis-ndam' as const;
export const LOUIS_NDAM_PATH = `/formateurs/${LOUIS_NDAM_SLUG}` as const;

export const LOUIS_NDAM_FORMATIONS_SECTION_ID = 'louis-formations' as const;

export const LOUIS_NDAM_METADATA = {
  title: 'Louis Ndam | Formateur IA BTP – management de projet',
  description:
    'Louis Ndam, formateur IA et management de projet (CNFPT). Pilotage grands projets, Grand Paris Express. Formations IA BTP niveaux 1 et 2 — présentiel Île-de-France, Lyon, Nantes, Rennes, Bordeaux.',
} as const;

/** Biographie officielle — bloc « Qui est » et source hub. */
export const LOUIS_BIOGRAPHIE =
  'Formateur en intelligence artificielle et en management de projet auprès des entreprises et des collectivités. Il accompagne les équipes dans la prise en main de l’IA générative, par des ateliers pratiques construits sur leurs cas réels : gagner du temps, fiabiliser leurs productions et protéger leurs données. Formateur du CNFPT, il met au service des organisations plus de 10 ans d’expérience du pilotage de projets complexes (Grand Paris Express, énergie, industrie, BTP), de la maîtrise des risques et du reporting de performance. Ses interventions s’adaptent à chaque secteur et à chaque niveau de maturité.';

export const LOUIS_NDAM_EN_BREF = `Louis Ndam est formateur en intelligence artificielle et en management de projet pour l’organisme de formation Laure Olivié, certifié Qualiopi. Formateur du CNFPT, il transpose plus de dix ans de pilotage de projets complexes (Grand Paris Express, énergie, industrie, BTP) en ateliers IA sur cas réels. Il peut animer les formations IA BTP de niveaux 1 et 2 du catalogue en présentiel selon les zones et disponibilités.`;

/** Synthèse carte hub /formateurs — ne pas dépasser ~4 lignes. */
export const LOUIS_PARCOURS_COURT =
  'Formateur en IA et management de projet (CNFPT) : ateliers sur cas réels, fiabilisation des productions et protection des données. Plus de dix ans en pilotage de projets complexes — Grand Paris Express, énergie, industrie, BTP. Pour Laure Olivié, il anime les formations IA BTP de niveaux 1 et 2 en présentiel.';

export const LOUIS_HERO_LEAD =
  'IA générative et management de projet : des ateliers sur vos cas réels, pour gagner du temps sans compromettre la fiabilité ni les données.';

export const LOUIS_FORMATIONS_INTRO =
  'Louis Ndam peut intervenir sur les sept formations IA BTP de niveaux 1 et 2 du catalogue publié : initiation, appels d’offres, conduite de travaux, Claude, maîtrise d’œuvre, assistance à maîtrise d’ouvrage et assistants IA. Les ateliers s’appuient sur des documents métier et la méthode CRAFT, avec vérification des productions avant tout usage.';

export const LOUIS_OUTILS_IA = [
  { label: 'ChatGPT', hint: 'Synthèses, structuration de demandes et production documentaire — méthode CRAFT.' },
  { label: 'Claude AI', hint: 'Analyse de pièces, comptes rendus et projets sur documents métier.' },
] as const;

export const LOUIS_PEDAGOGIE = [
  'Ateliers à partir de cas réels ou de documents anonymisés.',
  'Repérage des erreurs de l’IA et protection des données sensibles.',
  'Formulation de demandes efficaces et reproductibles.',
  'Transposition vers devis, CCTP, comptes rendus et reporting.',
  'Relecture et validation humaine avant tout usage contractuel ou externe.',
] as const;

export const LOUIS_PUBLIC_CIBLE = [
  'Conducteurs de travaux et chefs de chantier',
  'Chargés d’affaires et responsables d’études',
  'Assistants travaux et fonctions support',
  'Agents territoriaux et équipes MOA',
  'Dirigeants et cadres de PME du BTP',
  'Référents digitaux en phase d’industrialisation IA',
] as const;

const LOUIS_MAILLAGE_ALL = [
  { href: LINKS.formateurs, label: 'Nos formateurs' },
  { href: LINKS.formations, label: 'Catalogue des formations IA BTP' },
  { href: LINKS.formationConduiteTravauxSuiviChantier, label: 'Formation IA conduite de travaux' },
  { href: LINKS.formationIaAppelsOffresBtp, label: 'Formation IA appels d’offres' },
  { href: LINKS.ressources, label: 'Guides IA BTP' },
  { href: LINKS.financement, label: 'Financement OPCO' },
] as const;

export const LOUIS_MAILLAGE = LOUIS_MAILLAGE_ALL;

export function louisFormationsNiveauResume(niveau: 1 | 2): string {
  return formateurNiveauResumeLabel(niveau as FormationNiveau);
}

export const LOUIS_EXPERTISE_CARDS = [
  {
    key: 'reporting',
    title: 'Reporting et pilotage de la performance',
    body: 'Tableaux de bord, coûts, délais et aide à la décision sur des projets d’infrastructure.',
  },
  {
    key: 'moa',
    title: 'Maîtrise d’ouvrage et ingénierie',
    body: 'Suivi des entreprises de travaux, vocabulaire chantier et contraintes des dossiers marchés.',
  },
  {
    key: 'ia',
    title: 'IA générative au quotidien',
    body: 'Synthèses, comptes rendus et analyses de données — ChatGPT et Claude, données autorisées uniquement.',
  },
  {
    key: 'risques',
    title: 'Management des risques',
    body: 'Évaluation des risques techniques et organisationnels sur des systèmes complexes.',
  },
  {
    key: 'pedagogie',
    title: 'Formation d’adultes',
    body: 'CNFPT, GRETA : ateliers sur cas réels, repérage des erreurs de l’IA et formulation de demandes efficaces.',
  },
] as const;

export function getLouisNdamFaqItems(): readonly FAQItem[] {
  return [
    {
      q: 'Quel est le parcours de Louis Ndam ?',
      a: 'Formateur en intelligence artificielle et en management de projet auprès des entreprises et des collectivités, il est formateur du CNFPT et cumule plus de dix ans de pilotage de projets complexes (Grand Paris Express, énergie, industrie, BTP), avec une expertise en maîtrise des risques et en reporting de performance.',
    },
    {
      q: 'Quelles formations IA BTP peut-il animer ?',
      a: 'Les sept programmes de niveaux 1 et 2 du catalogue IA BTP publié (initiation, appels d’offres, conduite de travaux, Claude, MOE, AMO, assistants IA). Les formations de niveau 3 ne font pas partie de son périmètre annoncé.',
    },
    {
      q: 'Vient-il du BTP ?',
      a: 'Son expérience est celle de la maîtrise d’ouvrage et de l’ingénierie : il suit la performance des entreprises de travaux et connaît leurs documents et contraintes, sans être issu d’une entreprise de bâtiment ou de travaux publics.',
    },
    {
      q: 'Où intervient-il ?',
      a: 'En présentiel en Île-de-France, Lyon, Nantes, Rennes ou Bordeaux, selon les programmes planifiés et ses disponibilités. Base : Carrières-sous-Poissy (78).',
    },
    {
      q: 'Financement des formations ?',
      a: FINANCEMENT_FORMULATION_PRUDENTE,
    },
    {
      q: 'Comment prendre contact ?',
      a: `Réservez une visio découverte gratuite ou demandez un devis via la page contact du site — nous cadrons le programme et le calendrier avec vous.`,
    },
  ];
}

export const LOUIS_FORMATEUR_IA_PAGE_CONTENT: FormateurIaPageContent = {
  id: 'louis-ndam',
  jsonLdId: 'schema-louis-ndam-profile',
  h1Id: 'louis-ndam-h1',
  enBrefId: 'louis-en-bref',
  enBrefHero: LOUIS_NDAM_EN_BREF,
  quiEstHeadingId: 'louis-qui-est',
  quiEstTitle: 'Qui est Louis Ndam ?',
  quiEstBody: LOUIS_BIOGRAPHIE,
  badge: 'Formateur IA et management de projet',
  h1: 'Louis Ndam — Formateur IA et management de projet',
  tagline: LOUIS_HERO_LEAD,
  introParagraphs: [
    'Louis Ndam forme les équipes des entreprises et des collectivités à l’IA générative et au management de projet, avec des ateliers construits sur leurs cas réels.',
    'Pour l’organisme de formation Laure Olivié, il peut animer les formations IA BTP de niveaux 1 et 2 du catalogue publié, en présentiel selon les zones et disponibilités.',
  ],
  visioSrc: 'formateur-louis-ndam-hero',
  reassuranceItems: [
    'Formateur CNFPT — IA générative et management de projet',
    'Plus de 10 ans — pilotage de projets complexes (GPE, énergie, BTP)',
    'Niveaux 1 et 2 — sept formations catalogue IA BTP',
    'Présentiel — Île-de-France, Lyon, Nantes, Rennes, Bordeaux',
  ],
  expertiseHeadingId: 'louis-expertise-heading',
  expertiseTitle: 'Domaines d’expertise professionnelle',
  expertiseCards: LOUIS_EXPERTISE_CARDS,
  outilsHeadingId: 'louis-outils-heading',
  outilsTitle: 'Outils IA enseignés',
  outils: LOUIS_OUTILS_IA,
  formationsSectionId: LOUIS_NDAM_FORMATIONS_SECTION_ID,
  formationsHeadingId: 'louis-formations-heading',
  formationsTitle: 'Les formations IA BTP dispensées par Louis Ndam',
  formationsIntro: LOUIS_FORMATIONS_INTRO,
  pedagogieHeadingId: 'louis-pedagogie-heading',
  pedagogieTitle: 'Approche pédagogique',
  pedagogieItems: LOUIS_PEDAGOGIE,
  publicHeadingId: 'louis-public-heading',
  publicTitle: 'Publics accompagnés',
  publicItems: LOUIS_PUBLIC_CIBLE,
  zonesHeadingId: 'louis-zones-heading',
  zonesTitle: 'Les zones d’intervention de Louis Ndam',
  closingHeadingId: 'louis-closing-cta',
  getFaqItems: getLouisNdamFaqItems,
};