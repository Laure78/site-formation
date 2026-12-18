/**
 * Contenu éditorial — fiche `/formateurs/christophe-d` (maquette V2, déc. 2026).
 * Justificatifs Drive = sources internes uniquement ; rien n’est recopié dans le dépôt public.
 */
import type { FormationNiveau } from '@/data/formations';
import type { FAQItem } from '@/lib/faq';
import { FINANCEMENT_FORMULATION_PRUDENTE } from '@/lib/financement-copy';
import type { FormateurIaPageContent } from '@/lib/formateurs/formateur-ia-page-content';
import { formateurNiveauResumeLabel } from '@/lib/formateurs/formateur-niveau-resume';
import { CHRISTOPHE_DELGERY_PROFILE_SEO } from '@/lib/formateurs/formateur-profile-seo-metadata';
import type { FormateurExperienceStep } from '@/lib/formateurs/types';
import { LINKS } from '@/lib/internal-links';

export const CHRISTOPHE_DELGERY_SLUG = 'christophe-d' as const;
export const CHRISTOPHE_DELGERY_PATH = `/formateurs/${CHRISTOPHE_DELGERY_SLUG}` as const;

export const CHRISTOPHE_FORMATIONS_SECTION_ID = 'christophe-formations' as const;
export const CHRISTOPHE_EXPERTISE_SECTION_ID = 'christophe-expertises' as const;
export const CHRISTOPHE_PARCOURS_SECTION_ID = 'christophe-parcours' as const;
export const CHRISTOPHE_OUTILS_SECTION_ID = 'christophe-outils' as const;
export const CHRISTOPHE_REALISATIONS_SECTION_ID = 'christophe-realisations' as const;
export const CHRISTOPHE_PEDAGOGIE_SECTION_ID = 'christophe-pedagogie' as const;

/** Nom public affiché sur la fiche (validation Laure + formateur avant prod). */
export const CHRISTOPHE_DELGERY_DISPLAY_NAME = 'Christophe Delgery' as const;

export const CHRISTOPHE_DELGERY_METADATA = CHRISTOPHE_DELGERY_PROFILE_SEO;

export const CHRISTOPHE_HERO_BADGE = 'Formateur IA BTP' as const;

export const CHRISTOPHE_HERO_SUBTITLE =
  'Formateur IA BTP, automatisation et agents IA' as const;

export const CHRISTOPHE_HERO_INTRO =
  'Ingénieur diplômé, titulaire d’un master supply chain et systèmes d’information, et ancien ingénieur principal logistique, Christophe Delgery accompagne les équipes du bâtiment et des travaux publics dans l’intégration de l’intelligence artificielle à leurs processus métier : analyse des dossiers marchés, conformité documentaire, suivi de chantier et automatisation.';

/** Conservé pour compatibilité FormateurIaPageContent — non affiché (En bref désactivé). */
export const CHRISTOPHE_DELGERY_EN_BREF = CHRISTOPHE_HERO_INTRO;

export const CHRISTOPHE_PARCOURS_HERO = CHRISTOPHE_HERO_INTRO;

export const CHRISTOPHE_FORMATIONS_INTRO =
  'Christophe Delgery peut intervenir sur les formations IA BTP du catalogue publié (niveaux 1 à 3), selon les dates, les lieux et ses disponibilités. Chaque carte renvoie au programme officiel.';

export const CHRISTOPHE_EXPERTISE_INTRO =
  'Quatre compétences pour accélérer vos processus BTP.';

export type ChristopheExpertiseCard = {
  key: string;
  title: string;
  bullets: readonly string[];
  /** Exemple pédagogique — pas une référence client. */
  exemple: string;
};

export const CHRISTOPHE_EXPERTISE_CARDS: readonly ChristopheExpertiseCard[] = [
  {
    key: 'ao',
    title: 'Appels d’offres et conformité documentaire',
    bullets: [
      'Analyse des DCE, CCTP, CCAP et DPGF',
      'Identification des exigences',
      'Contrôle des pièces fournisseurs',
      'Structuration des réponses aux appels d’offres',
    ],
    exemple: 'Exemple pédagogique : créer une matrice de conformité du DCE.',
  },
  {
    key: 'logistique',
    title: 'IA et logistique chantier',
    bullets: [
      'Organisation des données chantier',
      'Reporting et tableaux de bord',
      'Suivi des approvisionnements',
      'Comptes rendus et plans d’action',
    ],
    exemple: 'Exemple pédagogique : créer un tableau de suivi des flux chantier.',
  },
  {
    key: 'auto',
    title: 'Automatisation et agents IA',
    bullets: [
      'Workflows n8n',
      'Extraction de données',
      'Automatisation de tâches répétitives',
      'Création d’assistants métiers',
      'Agents IA et RAG',
      'Contrôles humains',
    ],
    exemple: 'Exemple pédagogique : automatiser la collecte et le contrôle de justificatifs.',
  },
  {
    key: 'pedagogie',
    title: 'Formation et accompagnement',
    bullets: [
      'Ingénierie pédagogique',
      'Animation d’ateliers',
      'Accompagnement du changement',
      'Évaluation des acquis',
      'Gestion des conflits',
    ],
    exemple: 'Exemple pédagogique : créer un assistant IA adapté à une fonction métier BTP.',
  },
] as const;

/** Alias historique — cartes sans bullets (FormateurIaPageContent). */
export const CHRISTOPHE_INTERVENTION_CARDS = CHRISTOPHE_EXPERTISE_CARDS.map((card) => ({
  key: card.key,
  title: card.title,
  body: card.bullets.slice(0, 2).join(' · '),
}));

export const CHRISTOPHE_EXPERIENCES: readonly FormateurExperienceStep[] = [
  {
    periode: '2026',
    titre: 'Neoaxess — Tunnel de Fehmarn',
    detail:
      'Formation des équipes de sécurité à l’hyperviseur Gemos sur un grand chantier.',
  },
  {
    periode: '2013–2015 et 2024–2025',
    titre: 'Neoaxess',
    detail:
      'Formation aux solutions WISE et Visioaxess auprès d’opérateurs et d’agents de sécurité. Ces périodes ne constituent pas une activité continue.',
  },
  {
    periode: '2021–2023',
    titre: 'Once For All / Attestation Légale',
    detail:
      'Formation à la plateforme Sywa et expérience de la conformité documentaire des fournisseurs et sous-traitants.',
  },
  {
    periode: '2016–2021',
    titre: 'Logisur, Groupe Louange',
    detail:
      'Responsabilité produit et accompagnement des équipes logistiques et d’encadrement de chantier. Formation aux logiciels LSoft et à leur application mobile.',
  },
  {
    periode: '2010–2013',
    titre: 'Vinci Construction — BATEG',
    detail:
      'Ingénieur principal logistique. Expérience opérationnelle dans l’environnement des grands projets BTP.',
  },
  {
    periode: '2010',
    titre: 'Bouygues Bâtiment Île-de-France',
    detail: 'Expérience professionnelle documentée dans le secteur de la construction.',
  },
] as const;

export type ChristopheDiplomeItem = {
  annee: string;
  titre: string;
  detail: string;
  /** Points complémentaires (certificat Millenium). */
  points?: readonly string[];
};

export const CHRISTOPHE_DIPLOMES: readonly ChristopheDiplomeItem[] = [
  {
    annee: '1999',
    titre: 'Diplôme d’ingénieur',
    detail:
      'École supérieure de mécanique de Marseille (ESM2), l’une des écoles à l’origine de Centrale Méditerranée.',
  },
  {
    annee: '',
    titre: 'Master supply chain et systèmes d’information',
    detail: 'Master supply chain et systèmes d’information.',
  },
  {
    annee: '2019',
    titre: 'Formation de formateurs',
    detail: 'Certificat de réussite Unow. Obtention : 1er novembre 2019.',
  },
  {
    annee: '2020',
    titre: 'Titre de coach professionnel',
    detail: 'MHD Formation. Titre délivré le 26 juin 2020.',
  },
  {
    annee: '2021',
    titre: 'Gestion des conflits',
    detail:
      'Habilitation à animer les contenus ISFORM sur la gestion des conflits. Date : 3 mai 2021.',
  },
  {
    annee: '2026',
    titre: 'Automatisation et agents IA',
    detail:
      'Certificat de formation Millenium (15 décembre 2026). Parcours de formation — non présenté comme une certification OpenAI ou Anthropic.',
    points: [
      '120 heures de formation',
      'Parcours de 100 jours',
      'Prompt engineering',
      'Automatisation des processus métier',
      'Agents IA et RAG',
      'Création d’applications',
      'Livraison de projets clients',
    ],
  },
] as const;

/** Libellés courts pour le bloc profil (hub / schema). */
export const CHRISTOPHE_FORMATIONS_PRO_LABELS = [
  'Ingénieur — ESM2 / Centrale Méditerranée',
  'Master supply chain et systèmes d’information',
  'Formation de formateurs — Unow (2019)',
  'Coach professionnel — MHD Formation (2020)',
  'Gestion des conflits — ISFORM (2021)',
  'Automatisation et agents IA — Millenium (2026, 120 h)',
] as const;

export type ChristopheOutilItem = {
  label: string;
  hint: string;
};

/** Outils utilisés dans sa pratique (pas de certification officielle revendiquée). */
export const CHRISTOPHE_OUTILS_PRATIQUE: readonly ChristopheOutilItem[] = [
  { label: 'ChatGPT', hint: 'Analyse documentaire et production assistée.' },
  { label: 'Claude', hint: 'Dossiers complexes et contrôle de justificatifs.' },
  { label: 'Perplexity', hint: 'Recherche et synthèse documentaire.' },
  { label: 'NotebookLM', hint: 'Organisation de corpus et notes de travail.' },
  { label: 'n8n', hint: 'Workflows d’automatisation métier.' },
  { label: 'Canva', hint: 'Supports pédagogiques et visuels.' },
  { label: 'GitHub', hint: 'Versionnement de projets.' },
] as const;

/** Technologies abordées dans son parcours de formation (pas systématiquement enseignées). */
export const CHRISTOPHE_OUTILS_FORMATION: readonly ChristopheOutilItem[] = [
  { label: 'Claude Code', hint: 'Abordé en formation — non revendiqué comme certification officielle.' },
  { label: 'Gemini', hint: 'Abordé en formation.' },
  { label: 'Make', hint: 'Abordé en formation (automatisation).' },
  { label: 'Supabase', hint: 'Abordé en formation (données / apps).' },
  { label: 'Vercel', hint: 'Abordé en formation (déploiement).' },
] as const;

/** @deprecated Alias — liste plate pour FormateurIaPageContent.outils */
export const CHRISTOPHE_OUTILS_IA = [
  ...CHRISTOPHE_OUTILS_PRATIQUE,
  ...CHRISTOPHE_OUTILS_FORMATION,
] as const;

export type ChristopheRealisationCard = {
  key: string;
  title: string;
  body: string;
  noteTransfert: string;
};

export const CHRISTOPHE_REALISATIONS: readonly ChristopheRealisationCard[] = [
  {
    key: 'n8n',
    title: 'Automatisation n8n',
    body: 'Traitement de notes de frais pour un cabinet de conseil : workflow associant messagerie, n8n, Claude, Airtable et logiciel comptable pour lire et contrôler les justificatifs.',
    noteTransfert:
      'Réalisation hors BTP — méthodes transférables au contrôle documentaire et aux flux administratifs des entreprises de travaux.',
  },
  {
    key: 'site',
    title: 'Développement assisté par IA',
    body: 'Création et maintenance d’un site internet à l’aide d’outils IA, avec versionnement GitHub et déploiement automatisé.',
    noteTransfert:
      'Réalisation hors BTP — utile pour illustrer le cadrage d’un projet web assisté par IA en entreprise.',
  },
  {
    key: 'destiny',
    title: 'Ingénierie pédagogique',
    body: 'Conception et animation de deux formations IA pour Destiny Formations en 2026 : « Découverte de l’IA » (7 h) et « Maîtrise et Stratégie de l’IA » (14 h).',
    noteTransfert:
      'Interventions hors catalogue OFC — preuve d’ingénierie pédagogique réutilisable pour les ateliers BTP.',
  },
] as const;

export const CHRISTOPHE_PEDAGOGIE_PILIERS = [
  {
    key: 'atelier',
    title: 'Atelier sur cas réel',
    body: 'Travail sur documents professionnels autorisés, après analyse préalable des besoins et adaptation au niveau des participants.',
  },
  {
    key: 'progression',
    title: 'Progression pédagogique',
    body: 'Guides de prompting, évaluation des acquis et montée en compétence progressive sur les usages métier.',
  },
  {
    key: 'validation',
    title: 'Vérification humaine',
    body: 'Protection des données et validation humaine des résultats avant tout usage contractuel ou externe.',
  },
] as const;

/** Déclaratif attestation 16/12/2026 — utilisateurs de logiciels métiers, pas de stagiaires IA. */
export const CHRISTOPHE_UTILISATEURS_METIERS = {
  totalLabel: 'Près de 500 utilisateurs de logiciels métiers formés',
  detail:
    'Selon son attestation du 16 décembre 2026 : environ 300 utilisateurs Logisur, 100 Neoaxess, 60 Sywa et 30 Gemos (Fehmarn). Ces chiffres concernent des utilisateurs de logiciels métiers, et non des stagiaires formés à l’intelligence artificielle.',
  breakdown: [
    { label: 'Logisur', approx: '≈ 300 utilisateurs' },
    { label: 'Neoaxess', approx: '≈ 100 utilisateurs' },
    { label: 'Sywa', approx: '≈ 60 utilisateurs' },
    { label: 'Gemos (Fehmarn)', approx: '≈ 30 utilisateurs' },
  ],
} as const;

export const CHRISTOPHE_STAT_HEURES_AUTO =
  '120 heures de formation suivie en automatisation et agents IA' as const;

export const CHRISTOPHE_PEDAGOGIE = [
  'Analyse préalable des besoins et adaptation au niveau des participants.',
  'Ateliers sur documents professionnels autorisés ou anonymisés.',
  'Évaluation des acquis et guides de prompting.',
  'Protection des données et validation humaine des résultats.',
] as const;

export const CHRISTOPHE_PUBLIC_CIBLE = [
  'PME et majors du BTP',
  'Dirigeants et responsables formation',
  'Conducteurs de travaux',
  'Chargés d’affaires',
  'Responsables logistique et achats',
  'Équipes appels d’offres',
  'Maîtres d’œuvre (MOE), maîtres d’ouvrage (MOA) et AMO bâtiment / construction',
  'Fonctions support',
] as const;

export const CHRISTOPHE_FINANCEMENT_MENTION =
  'Prise en charge OPCO possible selon éligibilité et accord du financeur.' as const;

export const CHRISTOPHE_ANCHOR_NAV = [
  { href: `#${CHRISTOPHE_EXPERTISE_SECTION_ID}`, label: 'Expertises' },
  { href: `#${CHRISTOPHE_PARCOURS_SECTION_ID}`, label: 'Parcours & diplômes' },
  { href: `#${CHRISTOPHE_OUTILS_SECTION_ID}`, label: 'Outils & pédagogie' },
  { href: `#${CHRISTOPHE_FORMATIONS_SECTION_ID}`, label: 'Formations' },
] as const;

const CHRISTOPHE_MAILLAGE_ALL = [
  { href: LINKS.formateurs, label: 'Nos formateurs' },
  { href: LINKS.formateurLouisNdam, label: 'Fiche Louis N.' },
  { href: LINKS.formations, label: 'Catalogue des formations IA BTP' },
  { href: LINKS.formationIaAppelsOffresBtp, label: 'Formation IA appels d’offres' },
  { href: LINKS.formationAgentsIaAutonomesBtp, label: 'Formation agents IA BTP' },
  { href: LINKS.formationAutomatiserTachesIaBtp, label: 'Formation automatisation IA BTP' },
  { href: LINKS.casClients, label: 'Cas clients' },
  { href: LINKS.financement, label: 'Financement OPCO' },
  { href: LINKS.prendreRdv, label: 'Prendre rendez-vous' },
] as const;

export const CHRISTOPHE_MAILLAGE = CHRISTOPHE_MAILLAGE_ALL;

export function christopheFormationsNiveauResume(niveau: FormationNiveau): string {
  return formateurNiveauResumeLabel(niveau);
}

export function getChristopheDelgeryFaqItems(): readonly FAQItem[] {
  return [
    {
      q: 'Pour quels publics Christophe Delgery intervient-il ?',
      a: 'PME et majors du BTP, dirigeants et responsables formation, conducteurs de travaux, chargés d’affaires, responsables logistique et achats, équipes appels d’offres, MOE, MOA, AMO bâtiment / construction et fonctions support.',
    },
    {
      q: 'Sur quels sujets peut-il intervenir ?',
      a: 'Appels d’offres et conformité documentaire, IA appliquée à la logistique chantier, automatisation (n8n) et agents IA, ainsi que l’accompagnement pédagogique des équipes. Les exemples d’ateliers présentés sur la page sont pédagogiques, pas des références clients inventées.',
    },
    {
      q: 'Travaille-t-il sur les documents de l’entreprise ?',
      a: 'Oui, lorsque l’entreprise autorise l’usage de ses documents professionnels. Les ateliers privilégient la protection des données et la validation humaine des productions avant tout usage externe.',
    },
    {
      q: 'Quelles formations IA BTP peut-il animer ?',
      a: 'Les programmes IA BTP du catalogue publié aux niveaux 1, 2 et 3, selon les dates, les lieux et ses disponibilités. Le nombre exact de programmes est celui du catalogue, affiché sur cette fiche.',
    },
    {
      q: 'Où intervient-il ?',
      a: 'En présentiel en Île-de-France (inter et intra). Intra sur demande à Bordeaux, Lyon, Nantes et Rennes, dans le cadre des partenariats et disponibilités annoncés par l’organisme.',
    },
    {
      q: 'Financement des formations ?',
      a: `${CHRISTOPHE_FINANCEMENT_MENTION} ${FINANCEMENT_FORMULATION_PRUDENTE}`,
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
  badge: CHRISTOPHE_HERO_BADGE,
  h1: CHRISTOPHE_DELGERY_DISPLAY_NAME,
  tagline: CHRISTOPHE_HERO_SUBTITLE,
  introParagraphs: [CHRISTOPHE_HERO_INTRO],
  visioSrc: 'formateur-christophe-delgery-hero',
  reassuranceItems: [
    CHRISTOPHE_UTILISATEURS_METIERS.totalLabel,
    CHRISTOPHE_STAT_HEURES_AUTO,
    'Catalogue IA BTP — niveaux 1 à 3',
    'Présentiel — Île-de-France et intra métropoles',
  ],
  expertiseHeadingId: 'christophe-expertise-heading',
  expertiseTitle: CHRISTOPHE_EXPERTISE_INTRO,
  expertiseIntro: CHRISTOPHE_EXPERTISE_INTRO,
  expertiseCards: CHRISTOPHE_INTERVENTION_CARDS,
  parcoursHeadingId: 'christophe-parcours-heading',
  parcoursTitle: 'Parcours et expérience professionnelle',
  parcoursBody: CHRISTOPHE_PARCOURS_HERO,
  outilsHeadingId: 'christophe-outils-heading',
  outilsTitle: 'Outils IA et technologies',
  outils: CHRISTOPHE_OUTILS_IA,
  formationsSectionId: CHRISTOPHE_FORMATIONS_SECTION_ID,
  formationsHeadingId: 'christophe-formations-heading',
  formationsTitle: 'Choisir une formation IA BTP',
  formationsIntro: CHRISTOPHE_FORMATIONS_INTRO,
  pedagogieHeadingId: 'christophe-pedagogie-heading',
  pedagogieTitle: 'Une pédagogie ancrée dans vos documents métier',
  pedagogieItems: CHRISTOPHE_PEDAGOGIE,
  publicHeadingId: 'christophe-public-heading',
  publicTitle: 'Publics accompagnés',
  publicItems: CHRISTOPHE_PUBLIC_CIBLE,
  zonesHeadingId: 'christophe-zones-heading',
  zonesTitle: 'Interventions en présentiel',
  closingHeadingId: 'christophe-closing-cta',
  audienceModaliteLine: `Présentiel en Île-de-France (inter ou intra). Intra sur demande à Bordeaux, Lyon, Nantes et Rennes. ${CHRISTOPHE_FINANCEMENT_MENTION} Qualiopi est la certification de l’organisme de formation Laure Olivié.`,
  getFaqItems: getChristopheDelgeryFaqItems,
};
