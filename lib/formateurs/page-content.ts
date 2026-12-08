import { LINKS } from '@/lib/internal-links';

/** Contenu éditorial — page institutionnelle /formateurs. */
export const FORMATEURS_PAGE_HERO = {
  titleBefore: 'Les formateurs IA ',
  titleHighlight: 'du BTP',
  titleAfter: '',
  intro:
    'Des professionnels du bâtiment pour former vos équipes sur leurs dossiers de chantier.',
  enBref:
    'Laure Olivié, marque commerciale d’OFC Création d’Entreprise, réunit une équipe de six formateurs certifiés Qualiopi : intelligence artificielle appliquée au BTP et experts métiers terrain. Interventions en présentiel en Île-de-France et, selon les programmes, à Lyon, Nantes, Rennes ou Bordeaux.',
  catalogueLinkLabel: 'Voir le catalogue de formations',
} as const;

export const FORMATEURS_LAURE_FORMATRICE_BAND = {
  heading: 'Votre formatrice',
  nameDisplay: 'Laure OLIVIÉ',
  bodyAfterName:
    ', fondatrice et coordinatrice pédagogique, 7 ans d’expérience dans le BTP, ancienne dirigeante d’une entreprise de travaux publics.',
  profileHref: `${LINKS.formateurs}/laure-olivie`,
} as const;

export const FORMATEURS_TEAM_EXPERTS_BAND = {
  heading:
    'Une équipe de formateurs experts de l’IA, du bâtiment et des travaux publics',
  profilesCtaLabel: 'Découvrez leurs profils :',
  profilesCtaHref: `${LINKS.formateurs}#notre-equipe`,
} as const;

export const FORMATEURS_DIRECTORY_SECTION = {
  heading: 'Trouver un formateur',
  moreFiltersLabel: 'Plus de filtres',
  formationFilterLabel: 'Formation',
  resetLabel: 'Réinitialiser les filtres',
  emptyMessage: 'Aucun formateur ne correspond à ces critères.',
} as const;

export const FORMATEURS_NAVY_CTA = {
  heading: 'Quelle formation pour votre équipe ?',
  buttonLabel: 'Prendre rendez-vous',
  visioSrc: 'formateurs-bandeau-rdv',
  catalogueLinkLabel: 'Parcourir les programmes',
} as const;

export const FORMATEURS_INFO_STRIP = [
  { key: 'metier', label: 'Formations métier' },
  { key: 'cas', label: 'Cas concrets' },
  { key: 'presentiel', label: 'Présentiel' },
  { key: 'idf', label: 'IDF · Lyon · Atlantique' },
] as const;

export const FORMATEURS_IA_TEAM_SECTION = {
  id: 'formateurs-ia-btp',
  heading: 'Nos formateurs en intelligence artificielle appliquée au BTP',
  intro:
    'Quatre intervenants couvrent le catalogue IA : niveaux débutant à approfondi, avec des zones d’intervention selon les profils. Les affectations à une session précise sont confirmées au cas par cas.',
} as const;

export const FORMATEURS_METIER_TEAM_SECTION = {
  id: 'formateurs-metiers-btp',
  heading: 'Nos formateurs spécialisés dans les métiers du BTP',
  intro:
    'Des profils terrain pour les parcours métiers du catalogue : appels d’offres, direction et gestion de PME.',
} as const;

export const FORMATEURS_METIERS_SECTION = {
  heading: 'Des formations ancrées dans vos métiers',
  items: [
    {
      key: 'devis',
      title: 'Devis et chiffrage',
      href: LINKS.formationIaEtudesPrixChiffrageBtp,
    },
    {
      key: 'dce',
      title: 'DCE et appels d’offres',
      href: LINKS.formationAO,
    },
    {
      key: 'conduite',
      title: 'Conduite de travaux',
      href: LINKS.formationConduiteTravauxSuiviChantier,
    },
    {
      key: 'doc',
      title: 'Gestion documentaire',
      href: LINKS.formationIaAssistanteBtp,
    },
    {
      key: 'ia',
      title: 'IA appliquée au BTP',
      href: LINKS.formationIaBtp,
    },
  ],
} as const;

export const FORMATEURS_PEDAGOGIE_SECTION = {
  heading: 'Une pédagogie concrète, adaptée au terrain',
  body:
    'Les participants travaillent sur des cas pratiques liés à leurs fonctions : devis, DCE, CCTP, comptes rendus, planning, DOE ou PPSPS — selon le programme choisi, avec relecture et vérification des productions de l’IA.',
  points: [
    'Exercices sur documents métier',
    'Vérification des résultats produits avec l’IA',
    'Formations en présentiel — Île-de-France, Lyon, Nantes, Rennes ou Bordeaux selon les formations',
  ] as const,
} as const;

export const FORMATEURS_PRIMARY_CTA = {
  heading: 'Trouvons la formation adaptée à votre équipe',
  body: 'Un échange pour définir vos besoins, vos objectifs et le format le plus adapté.',
  visioSrc: 'formateurs-cta-bandeau',
} as const;

export const FORMATEURS_RECRUTEMENT_BAND = {
  heading: 'Vous êtes professionnel du BTP et souhaitez former ?',
  body: 'Découvrez comment rejoindre notre réseau de formateurs et partager votre expertise.',
  ctaLabel: 'Rejoindre notre réseau',
} as const;
