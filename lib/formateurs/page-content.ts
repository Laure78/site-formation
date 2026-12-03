import { LINKS } from '@/lib/internal-links';

/** Contenu éditorial — page institutionnelle /formateurs. */
export const FORMATEURS_PAGE_HERO = {
  eyebrow: 'NOTRE ÉQUIPE · FORMATION IA BTP',
  titleBefore: '',
  titleHighlight: '',
  titleAfter: 'Nos formateurs IA et experts métiers du BTP',
  intro:
    'Notre équipe de formateurs accompagne les entreprises du bâtiment et des travaux publics dans l’intégration de l’intelligence artificielle à leurs pratiques professionnelles. Nos interventions se déroulent en présentiel en Île-de-France, à Lyon, Nantes, Rennes et Bordeaux, selon les formations et les disponibilités de nos intervenants.',
  badges: [
    { key: 'expertise', label: 'Expertise BTP' },
    { key: 'ia', label: 'IA appliquée aux métiers' },
    { key: 'idf', label: 'Présentiel multi-villes' },
  ] as const,
  primaryCtaLabel: 'Découvrir les formateurs',
  primaryCtaHash: '#notre-equipe',
  secondaryCtaLabel: 'Trouver ma formation',
  imageBadge: 'IA + expertise terrain',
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
