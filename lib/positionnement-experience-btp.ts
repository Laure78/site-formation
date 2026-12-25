/**
 * Positionnement différenciant — expérience terrain BTP × expertise pédagogique IA.
 * Source unique pour accueil, a-propos, formateurs et encarts fiches formation.
 * Ne jamais inventer de référence ; Eiffage / VINCI / Bouygues = parcours des formateurs uniquement.
 */
import { formatAnneesExperienceBTP } from '@/lib/data/indicateurs-resultats';
import { LINKS } from '@/lib/internal-links';
import { PHOTOS } from '@/lib/photos';

/** Formulation courte — fiches formation (réassurance). */
export const FORMATION_FORMATEURS_BTP_ENCART =
  'Une formation animée par des professionnels issus du BTP, qui connaissent vos métiers, vos documents et vos contraintes de chantier.' as const;

export const POSITIONNEMENT_TERRAIN_LAURE = {
  surtitre: 'Notre expérience du terrain',
  h2: 'Avant de former les entreprises du BTP à l’intelligence artificielle, j’en ai dirigé une.',
  paragraphs: [
    'J’ai dirigé ALIA BTP, une entreprise artisanale de travaux publics dans les Yvelines.',
    'Pendant sept ans dans le BTP, j’ai connu les réalités du terrain et les responsabilités d’une cheffe d’entreprise.',
    'Les devis à préparer après une journée de chantier, les appels d’offres à remettre dans les délais, les imprévus qui bouleversent le planning, les équipes à coordonner et la rentabilité des chantiers à préserver.',
    'Je connais ces contraintes pour les avoir vécues.',
    'C’est cette expérience qui guide aujourd’hui ma façon de concevoir les formations en intelligence artificielle destinées aux professionnels du bâtiment et des travaux publics.',
    'Mon objectif est de vous transmettre des méthodes directement applicables dans votre entreprise, dès votre retour de formation.',
  ] as const,
  signatureName: 'Laure Olivié',
  signatureRole:
    'Fondatrice et formatrice en intelligence artificielle appliquée au BTP',
  ctaLabel: 'Découvrir mon parcours',
  ctaHref: LINKS.formateurLaureOlivie,
  photo: PHOTOS.formateurLaureOlivieHub,
} as const;

export type PositionnementFormateurCard = {
  readonly id: string;
  readonly prenom: string;
  readonly nom: string;
  readonly expertise: string;
  readonly bullets: readonly string[];
  readonly href: string;
  readonly photo: {
    readonly src: string;
    readonly alt: string;
    readonly width: number;
    readonly height: number;
    readonly objectPosition?: string;
  };
};

/** Expertises de l’équipe publiée — portraits réels, faits vérifiés. */
export const POSITIONNEMENT_EQUIPE_FORMATEURS: readonly PositionnementFormateurCard[] = [
  {
    id: 'laure-olivie',
    prenom: 'Laure',
    nom: 'Olivié',
    expertise: 'Direction d’entreprise et travaux publics',
    bullets: [
      `${formatAnneesExperienceBTP()}.`,
      'Ancienne dirigeante d’ALIA BTP dans les Yvelines.',
      'Ancienne chargée de formation au CNFPT.',
    ],
    href: LINKS.formateurLaureOlivie,
    photo: PHOTOS.formateurLaureOlivieHub,
  },
  {
    id: 'manuel-gomez',
    prenom: 'Manuel',
    nom: 'G.',
    expertise: 'Conduite de travaux et travaux publics',
    bullets: [
      'Dirigeant d’une entreprise de travaux publics.',
      'Ancien conducteur de travaux chez Eiffage.',
    ],
    href: LINKS.formateurManuelGomez,
    photo: PHOTOS.formateurManuelGomez,
  },
  {
    id: 'christophe-delgery',
    prenom: 'Christophe',
    nom: 'D.',
    expertise: 'IA BTP, automatisation et agents IA',
    bullets: [
      'Ingénieur diplômé (ESM2 / Centrale Méditerranée).',
      'Ancien ingénieur principal logistique chez Vinci Construction (BATEG).',
    ],
    href: LINKS.formateurChristopheDelgery,
    photo: PHOTOS.formateurChristopheDelgery,
  },
  {
    id: 'louis-ndam',
    prenom: 'Louis',
    nom: 'N.',
    expertise: 'Pilotage de projets et maîtrise des risques',
    bullets: [
      'Plus de 10 ans d’expérience dans le pilotage de projets complexes.',
      'Expérience sur le Grand Paris Express.',
    ],
    href: LINKS.formateurLouisNdam,
    photo: PHOTOS.formateurLouisNdam,
  },
  {
    id: 'marc-delcourt',
    prenom: 'Marc',
    nom: 'D.',
    expertise: 'Gestion de PME, prix de revient et trésorerie',
    bullets: [
      'Ancien dirigeant d’entreprise de travaux publics.',
      'Pilotage des marges et de la trésorerie.',
    ],
    href: LINKS.formateurMarcDelcourt,
    photo: PHOTOS.formateurMarcDelcourt,
  },
] as const;

export const POSITIONNEMENT_EQUIPE_SECTION = {
  h2: 'Des professionnels du BTP avant d’être formateurs en IA',
  paragraphs: [
    'Pour former vos équipes, j’ai choisi de m’entourer de professionnels qui connaissent les métiers de la construction.',
    'Dirigeants d’entreprise, conducteurs de travaux, ingénieurs, experts en logistique de chantier et en pilotage de projets, nos formateurs ont exercé des responsabilités opérationnelles dans le BTP, notamment au sein de grands groupes du secteur.',
    'Ils connaissent vos documents, votre vocabulaire technique, vos contraintes de délais et vos enjeux de rentabilité.',
    'Cette expérience leur permet de construire des formations adaptées aux réalités de vos métiers.',
  ] as const,
  ctaLabel: 'Découvrir notre équipe de formateurs',
  ctaHref: LINKS.formateurs,
} as const;

export const POSITIONNEMENT_BENEFICES = {
  h2: 'Des formations qui partent de vos réalités de chantier',
  items: [
    {
      num: '01',
      title: 'Nous parlons votre langage',
      body: 'DCE, CCTP, CCAP, DPGF, DOE, situations de travaux, réserves et mémoires techniques font partie de notre vocabulaire métier.',
    },
    {
      num: '02',
      title: 'Nous travaillons sur vos documents',
      body: 'Vos équipes apprennent à utiliser l’IA à partir de leurs propres devis, dossiers de consultation, comptes rendus et documents de chantier, dans le respect de leur confidentialité.',
    },
    {
      num: '03',
      title: 'Nous connaissons vos contraintes',
      body: 'Délais de réponse aux appels d’offres, charge administrative, coordination des intervenants et rentabilité des opérations orientent le choix de nos exercices.',
    },
    {
      num: '04',
      title: 'Nous vous apprenons à contrôler les résultats',
      body: 'Une quantité erronée dans un chiffrage, une prescription oubliée dans un CCTP ou une date inventée dans un compte rendu peuvent avoir des conséquences importantes. Nos formations intègrent systématiquement la vérification des productions de l’IA.',
    },
  ] as const,
} as const;

/** Variante courte — page /a-propos (voix « nous », sans reprise intégrale). */
export const A_PROPOS_POSITIONNEMENT_HOOK =
  'Avant de former les entreprises du BTP à l’intelligence artificielle, notre fondatrice en a dirigé une. Aujourd’hui, une équipe de formateurs issus du terrain conçoit des formations IA applicables dès le retour en entreprise.' as const;

/** Variante courte — hub /formateurs. */
export const FORMATEURS_POSITIONNEMENT_INTRO =
  'Formation IA par des professionnels du BTP : direction d’entreprise, conduite de travaux, ingénierie chantier et pilotage de projets. Des formateurs qui connaissent vos documents et vos contraintes — en présentiel en Île-de-France.' as const;
