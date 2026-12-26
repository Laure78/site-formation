/**
 * Catalogue par défaut de la plateforme privée « Mes outils IA pour le BTP ».
 * Utilisé tant que la table `mes_outils_ia` n’est pas disponible, puis comme
 * filet de sécurité si la base est vide.
 */

export type MesOutilIaIcon =
  | 'search'
  | 'graduation-cap'
  | 'layout-grid'
  | 'clock'
  | 'calendar'
  | 'file-pen'
  | 'scan-text';

export type MesOutilIaSecondaryLink = {
  label: string;
  href: string;
};

export type MesOutilIa = {
  id: string;
  name: string;
  category: string;
  description: string;
  url: string;
  imageSrc: string;
  imageAlt: string;
  icon: MesOutilIaIcon;
  features: string[];
  sortOrder: number;
  isActive: boolean;
  ctaLabel: string;
  secondaryLinks: MesOutilIaSecondaryLink[];
};

export const MES_OUTILS_IA_DEFAULTS: readonly MesOutilIa[] = [
  {
    id: 'diagnostic-ia-btp',
    name: 'Diagnostic IA BTP',
    category: 'Diagnostic',
    description:
      'Neuf questions pour identifier les tâches à fort potentiel : devis, DCE, chantier, administratif et appels d’offres.',
    url: 'https://www.laureolivie.fr/diagnostic-ia-btp',
    imageSrc: '/images/mes-outils-ia/apercu-diagnostic-ia-btp.webp',
    imageAlt: 'Diagnostic IA BTP : questionnaire pour identifier les tâches prioritaires',
    icon: 'scan-text',
    features: [
      'Neuf questions métier',
      'Tâches prioritaires',
      'Parcours de formation adapté',
      'Gratuit, sans e-mail obligatoire',
    ],
    sortOrder: 5,
    isActive: true,
    ctaLabel: 'Ouvrir le diagnostic',
    secondaryLinks: [],
  },
  {
    id: 'appels-offres-btp',
    name: 'Moteur de recherche AO BTP',
    category: 'Marchés publics',
    description:
      'Identifiez les marchés publics de travaux et de maîtrise d’œuvre adaptés à votre activité.',
    url: 'https://www.laureolivie.fr/appels-offres',
    imageSrc: '/images/mes-outils-ia/apercu-appels-offres.webp',
    imageAlt: 'Moteur de recherche des appels d’offres BTP, filtres et consultations ouvertes',
    icon: 'search',
    features: [
      'Recherche par mots-clés',
      'Filtres géographiques',
      'Consultations ouvertes',
      'Sources BOAMP, TED et DECP',
    ],
    sortOrder: 10,
    isActive: true,
    ctaLabel: 'Explorer les marchés',
    secondaryLinks: [],
  },
  {
    id: 'plateforme-formation',
    name: 'Plateforme de formation IA BTP',
    category: 'Formation professionnelle',
    description:
      'Centralisez les parcours pédagogiques, les supports et les exercices pratiques.',
    url: 'https://www.laureolivie.fr/auth/connexion?portal=apprenant&next=%2Fespace-apprenant',
    imageSrc: '/images/mes-outils-ia/apercu-plateforme-formation.webp',
    imageAlt: 'Connexion à la plateforme de formation IA BTP, espace apprenant',
    icon: 'graduation-cap',
    features: [
      'Espace apprenant',
      'Espace formateur',
      'Supports pédagogiques',
      'Exercices pratiques',
      'Suivi des formations',
    ],
    sortOrder: 20,
    isActive: true,
    ctaLabel: 'Accéder à la plateforme',
    secondaryLinks: [],
  },
  {
    id: 'applications-metier-btp',
    name: 'Applications de gestion BTP',
    category: 'Applications développées avec l’IA',
    description:
      'Découvrez des applications métier adaptées aux besoins quotidiens des entreprises du bâtiment.',
    url: 'https://app.laureolivie.fr/',
    imageSrc: '/images/mes-outils-ia/apercu-applications-btp.webp',
    imageAlt: 'Applications de gestion BTP : relevé d’heures, planning, devis et documents',
    icon: 'layout-grid',
    features: [
      'Relevé d’heures',
      'Planning de chantier',
      'Création de devis',
      'Analyse de documents',
    ],
    sortOrder: 30,
    isActive: true,
    ctaLabel: 'Tester les applications',
    secondaryLinks: [],
  },
] as const;

export const MES_OUTILS_IA_ICONS: readonly MesOutilIaIcon[] = [
  'search',
  'graduation-cap',
  'layout-grid',
  'clock',
  'calendar',
  'file-pen',
  'scan-text',
];
