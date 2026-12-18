/**
 * Contenu éditorial — fiche `/formateurs/louis-n` (source : CV Louis N., déc. 2026).
 * Nom public : « Louis N. » (initiale) — ne pas publier le nom complet sans autorisation écrite.
 */
import type { FormationNiveau } from '@/data/formations';
import type { FAQItem } from '@/lib/faq';
import type { FormateurIaPageContent } from '@/lib/formateurs/formateur-ia-page-content';
import { formateurNiveauResumeLabel } from '@/lib/formateurs/formateur-niveau-resume';
import { FINANCEMENT_FORMULATION_PRUDENTE } from '@/lib/financement-copy';
import { LOUIS_NDAM_PROFILE_SEO } from '@/lib/formateurs/formateur-profile-seo-metadata';
import { LINKS } from '@/lib/internal-links';

export const LOUIS_NDAM_SLUG = 'louis-n' as const;
export const LOUIS_NDAM_PATH = `/formateurs/${LOUIS_NDAM_SLUG}` as const;

export const LOUIS_NDAM_FORMATIONS_SECTION_ID = 'louis-formations' as const;
export const LOUIS_NDAM_EXPERTISE_SECTION_ID = 'louis-expertises' as const;
export const LOUIS_NDAM_PARCOURS_SECTION_ID = 'louis-parcours' as const;
export const LOUIS_NDAM_OUTILS_SECTION_ID = 'louis-outils-pedagogie' as const;

export const LOUIS_NDAM_METADATA = LOUIS_NDAM_PROFILE_SEO;

/** Biographie officielle — hub et synthèse. */
export const LOUIS_BIOGRAPHIE =
  'Formateur en intelligence artificielle et en management de projet auprès des entreprises et des collectivités. Il accompagne les équipes dans la prise en main de l’IA générative, par des ateliers pratiques construits sur leurs cas réels : gagner du temps, fiabiliser leurs productions et protéger leurs données. Formateur du CNFPT, il met au service des organisations plus de 10 ans d’expérience du pilotage de projets complexes (Grand Paris Express, énergie, industrie, BTP), de la maîtrise des risques et du reporting de performance. Ses interventions s’adaptent à chaque secteur et à chaque niveau de maturité.';

export const LOUIS_NDAM_EN_BREF = `Louis N. est formateur en intelligence artificielle et en management de projet pour l’organisme de formation Laure Olivié, certifié Qualiopi. Formateur du CNFPT, il transpose plus de dix ans de pilotage de projets complexes (Grand Paris Express, énergie, industrie, BTP) en ateliers IA sur cas réels. Il peut animer les formations IA BTP de niveaux 1 et 2 du catalogue en présentiel selon les zones et disponibilités.`;

/** Synthèse carte hub /formateurs — ne pas dépasser ~4 lignes. */
export const LOUIS_PARCOURS_COURT =
  'Formateur en IA et management de projet (CNFPT) : ateliers sur cas réels, fiabilisation des productions et protection des données. Plus de dix ans en pilotage de projets complexes — Grand Paris Express, énergie, industrie, BTP. Pour Laure Olivié, il anime les formations IA BTP de niveaux 1 et 2 en présentiel.';

export const LOUIS_HERO_BADGE = 'Formateur IA BTP' as const;

export const LOUIS_HERO_SUBTITLE = 'Formateur IA BTP & Management de projet' as const;

export const LOUIS_HERO_LEAD =
  'Du Grand Paris Express à la formation IA : Louis accompagne les équipes du BTP, de la maîtrise d’œuvre et de la maîtrise d’ouvrage dans l’exploitation de leurs documents métier, le pilotage de leurs projets et l’amélioration de leurs pratiques professionnelles.';

export const LOUIS_PORTRAIT_CAPTION = {
  role: 'Consultant-formateur',
  detail: 'Responsable reporting — Société des Grands Projets',
} as const;

export const LOUIS_REASSURANCE = [
  {
    key: 'experience',
    value: 'Plus de 10 ans',
    label: 'd’expérience professionnelle',
  },
  {
    key: 'masters',
    value: '2 diplômes',
    label: 'Master 2 en ingénierie et management',
  },
  {
    key: 'claude',
    value: '2 badges',
    label: 'Claude Academy',
  },
] as const;

export const LOUIS_SECTION_NAV = [
  { href: `#${LOUIS_NDAM_EXPERTISE_SECTION_ID}`, label: 'Expertises' },
  { href: `#${LOUIS_NDAM_PARCOURS_SECTION_ID}`, label: 'Parcours & diplômes' },
  { href: `#${LOUIS_NDAM_OUTILS_SECTION_ID}`, label: 'Outils & pédagogie' },
  { href: `#${LOUIS_NDAM_FORMATIONS_SECTION_ID}`, label: 'Formations' },
] as const;

export const LOUIS_FORMATIONS_INTRO =
  'Louis N. peut intervenir sur les sept formations IA BTP de niveaux 1 et 2 du catalogue publié : initiation, appels d’offres, conduite de travaux, Claude, maîtrise d’œuvre, assistance à maîtrise d’ouvrage et assistants IA. Les ateliers s’appuient sur des documents métier et la méthode CRAFT, avec vérification des productions avant tout usage.';

/** Exemples pédagogiques — ne pas présenter comme missions clients réalisées. */
export const LOUIS_EXPERTISE_CARDS = [
  {
    key: 'reporting',
    title: 'Pilotage de projet et reporting',
    body: 'Suivi des coûts et délais, tableaux de bord, analyse des écarts, chemin critique et synthèses décisionnelles pour fiabiliser le pilotage.',
    example: 'Préparer un reporting hebdomadaire de chantier avec l’IA.',
  },
  {
    key: 'risques',
    title: 'Management des risques',
    body: 'Identification et hiérarchisation des risques techniques et organisationnels, aide à la décision et suivi des actions correctives.',
    example: 'Structurer une matrice des risques projet.',
  },
  {
    key: 'ao',
    title: 'IA et appels d’offres BTP',
    body: 'Analyse de DCE, synthèse des CCTP, extraction des exigences, structuration des mémoires techniques et contrôle documentaire des réponses.',
    example: 'Créer une grille de conformité à partir d’un DCE.',
  },
  {
    key: 'pedagogie',
    title: 'Formation et conduite du changement',
    body: 'Formation d’adultes, ateliers sur documents métier, usage responsable de l’IA, vérification des productions et adaptation aux niveaux.',
    example: 'Construire un assistant IA adapté à un processus métier.',
  },
] as const;

export const LOUIS_PARCOURS_STEPS = [
  {
    periode: 'Depuis septembre 2026',
    org: 'CNFPT Île-de-France',
    titre: 'Formateur en management de projet et IA',
    detail:
      'Conception de modules à destination des agents territoriaux. Sessions documentées et programmées en février et mars 2027.',
  },
  {
    periode: 'Depuis août 2021',
    org: 'Société des Grands Projets',
    titre: 'Responsable reporting',
    detail:
      'Grand Paris Express — lignes 15 Est et 15 Ouest. Pilotage de la performance, suivi des coûts et délais, coordination multi-acteurs.',
  },
  {
    periode: '2018 – 2021',
    org: 'GRETA des Yvelines',
    titre: 'Enseignant et formateur',
    detail: 'Formation continue d’adultes, transmission des compétences et évaluation des acquis.',
  },
  {
    periode: '2013 – 2016',
    org: 'EDF — Centre d’ingénierie thermique',
    titre: 'Ingénieur projets et risques',
    detail:
      'Évaluation des risques techniques, ingénierie et audits d’entreprises de travaux.',
  },
] as const;

export const LOUIS_ENTREPRENEURIAT_NOTE =
  'Parcours entrepreneurial industriel : distinction MEET AFRICA 2 obtenue en 2021. Les employeurs et distinctions cités décrivent le parcours de Louis N. — ce ne sont pas des clients de l’organisme Laure Olivié.';

/**
 * Diplômes et certifications.
 * À confirmer via dossier Drive (IAE Nice vs Paris, badges Claude Academy, LearningShelter, PMP).
 */
export const LOUIS_DIPLOMES = [
  {
    label: 'Master 2 — Management et administration des entreprises',
    detail: 'IAE Nice (2017)',
  },
  {
    label: 'Master 2 — Maintenance et maîtrise des risques industriels',
    detail: 'Université Paris-Est Créteil (2015)',
  },
  {
    label: 'Claude Academy',
    detail: 'Anthropic — 2 badges',
  },
  {
    label: 'Certification LearningShelter — RS6110',
    detail: 'No-code & automation',
  },
  {
    label: 'Préparation PMP',
    detail: 'Project Management Professional',
  },
] as const;

/** Outils présentés comme usages professionnels — ChatGPT/Claude = enseignés OFC. Pas de Copilot. */
export const LOUIS_OUTILS = [
  { label: 'ChatGPT', hint: 'Synthèses, structuration et production documentaire — méthode CRAFT.' },
  { label: 'Claude', hint: 'Analyse de pièces longues, CR et projets sur documents métier.' },
  { label: 'Perplexity', hint: 'Veille et recherche documentaire cadrée.' },
  { label: 'Excel', hint: 'Tableaux de bord, écarts coûts/délais et reporting.' },
  { label: 'MS Project', hint: 'Planification et suivi de chemin critique.' },
  { label: 'Primavera P6', hint: 'Pilotage de planning sur grands projets.' },
  { label: 'No-code', hint: 'Automatisations légères et assistants métier.' },
] as const;

export const LOUIS_PEDAGOGIE_CARDS = [
  {
    key: 'atelier',
    title: 'Atelier sur cas réel',
    body: 'Les exercices partent de documents métier (anonymisés si besoin) pour ancrer l’apprentissage dans le quotidien des équipes.',
  },
  {
    key: 'craft',
    title: 'Méthode CRAFT',
    body: 'Contexte – Rôle – Action – Format – Ton : une grille simple pour formuler des demandes IA reproductibles et contrôlables.',
  },
  {
    key: 'verif',
    title: 'Vérification humaine',
    body: 'Chaque production IA est relue et validée avant usage contractuel ou externe. L’IA prépare, le professionnel décide.',
  },
] as const;

export const LOUIS_PEDAGOGIE = [
  'Ateliers à partir de cas réels ou de documents anonymisés.',
  'Méthode CRAFT (Contexte – Rôle – Action – Format – Ton).',
  'Repérage des erreurs de l’IA et protection des données sensibles.',
  'Transposition vers reporting, CCTP, comptes rendus et analyses de marché.',
  'Relecture et validation humaine avant tout usage contractuel ou externe.',
] as const;

export const LOUIS_PUBLIC_CIBLE = [
  'PME et majors du BTP',
  'Entreprises de travaux publics',
  'Bureaux d’études et économistes de la construction',
  'Conducteurs de travaux et chargés d’affaires',
  'Maîtres d’œuvre (MOE / MOEX), OPC',
  'Maîtrise d’ouvrage et AMO bâtiment / construction',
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

export function getLouisNdamFaqItems(): readonly FAQItem[] {
  return [
    {
      q: 'Pour quels publics Louis N. forme-t-il ?',
      a: 'PME et majors du BTP, entreprises de travaux publics, bureaux d’études, conducteurs de travaux, chargés d’affaires, maîtres d’œuvre (MOE / MOEX), OPC, équipes MOA et AMO bâtiment / construction — en présentiel, selon les programmes et disponibilités.',
    },
    {
      q: 'Quel est le lien de Louis N. avec le BTP ?',
      a: 'Son expérience est celle de la maîtrise d’ouvrage et de l’ingénierie de grands projets (dont le Grand Paris Express) : il suit la performance des entreprises de travaux et connaît leurs documents et contraintes, sans être issu d’une entreprise de bâtiment ou de travaux publics.',
    },
    {
      q: 'Les documents d’entreprise restent-ils confidentiels ?',
      a: 'Oui. Les ateliers s’appuient sur des cas réels ou des documents anonymisés. Seules les données autorisées sont utilisées, et chaque production IA doit être relue et validée par un humain avant usage contractuel ou externe.',
    },
    {
      q: 'Quelles formations IA BTP peut-il animer ?',
      a: 'Les sept programmes de niveaux 1 et 2 du catalogue IA BTP publié (initiation, appels d’offres, conduite de travaux, Claude, MOE, AMO, assistants IA). Les formations de niveau 3 ne font pas partie de son périmètre annoncé.',
    },
    {
      q: 'Où intervient-il ?',
      a: 'En présentiel en Île-de-France, Lyon, Nantes, Rennes ou Bordeaux, selon les programmes planifiés et ses disponibilités. Base : Carrières-sous-Poissy (78).',
    },
    {
      q: 'Financement des formations ?',
      a: FINANCEMENT_FORMULATION_PRUDENTE,
    },
  ];
}

/** Contenu compatible template générique (schéma / fallback) — la page premium utilise les exports dédiés. */
export const LOUIS_FORMATEUR_IA_PAGE_CONTENT: FormateurIaPageContent = {
  id: 'louis-ndam',
  jsonLdId: 'schema-louis-ndam-profile',
  h1Id: 'louis-ndam-h1',
  enBrefId: 'louis-en-bref',
  enBrefHero: LOUIS_NDAM_EN_BREF,
  quiEstHeadingId: 'louis-qui-est',
  quiEstTitle: 'Qui est Louis N. ?',
  quiEstBody: LOUIS_BIOGRAPHIE,
  badge: LOUIS_HERO_BADGE,
  h1: 'Louis N.',
  tagline: LOUIS_HERO_SUBTITLE,
  introParagraphs: [LOUIS_HERO_LEAD],
  visioSrc: 'formateur-louis-ndam-hero',
  reassuranceItems: LOUIS_REASSURANCE.map((item) => `${item.value} ${item.label}`),
  expertiseHeadingId: 'louis-expertise-heading',
  expertiseTitle: 'Quatre compétences pour vos projets BTP',
  expertiseCards: LOUIS_EXPERTISE_CARDS.map(({ key, title, body }) => ({ key, title, body })),
  outilsHeadingId: 'louis-outils-heading',
  outilsTitle: 'Des outils choisis selon vos usages',
  outils: LOUIS_OUTILS,
  formationsSectionId: LOUIS_NDAM_FORMATIONS_SECTION_ID,
  formationsHeadingId: 'louis-formations-heading',
  formationsTitle: 'Choisir une formation IA BTP',
  formationsIntro: LOUIS_FORMATIONS_INTRO,
  pedagogieHeadingId: 'louis-pedagogie-heading',
  pedagogieTitle: 'Une pédagogie ancrée dans vos documents métier',
  pedagogieItems: LOUIS_PEDAGOGIE,
  publicHeadingId: 'louis-public-heading',
  publicTitle: 'Publics accompagnés',
  publicItems: LOUIS_PUBLIC_CIBLE,
  zonesHeadingId: 'louis-zones-heading',
  zonesTitle: 'Zones d’intervention',
  closingHeadingId: 'louis-closing-cta',
  getFaqItems: getLouisNdamFaqItems,
};
