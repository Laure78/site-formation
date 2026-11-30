/**
 * Intervenants catalogue parcours métiers 2027 — profils publics confirmés.
 * Biographies et codes module : source unique pour la page /formateurs.
 */
import type { ModuleCode } from '@/data/catalogue-2027';
import type { FormateurExperienceStep, FormateurPortrait, FormateurProfile } from '@/lib/formateurs/types';
import { PHOTOS } from '@/lib/photos';

function moduleCodes(codes: ModuleCode[]): readonly ModuleCode[] {
  return codes;
}

function photoPortrait(
  photo: {
    src: string;
    alt: string;
    width: number;
    height: number;
    objectPosition?: string;
  },
): FormateurPortrait {
  return {
    kind: 'photo',
    src: photo.src,
    alt: photo.alt,
    width: photo.width,
    height: photo.height,
    objectPosition: photo.objectPosition,
  };
}

const MANUEL_GOMEZ: FormateurProfile = {
  id: 'manuel-gomez',
  slug: 'manuel-gomez',
  prenom: 'Manuel',
  nom: 'Gomez',
  intitule: 'Formateur en intelligence artificielle appliquée au BTP',
  parcours:
    'Manuel Gomez accompagne les PME du BTP dans l’utilisation opérationnelle de l’intelligence artificielle. Il intervient sur l’ensemble du catalogue de formations, de l’initiation aux agents IA et à l’automatisation.',
  specialites: [
    'IA appliquée au BTP',
    'Appels d’offres',
    'Conduite de travaux',
    'Assistants et agents IA',
    'Automatisation',
  ],
  domaineIds: ['numerique-ia', 'commercial', 'travaux', 'direction'],
  formationCodes: [],
  animatesAllPublished: true,
  formationsHubLabel: 'Formations IA BTP animées',
  modalite: 'Formations en présentiel en Île-de-France.',
  profileDraft: true,
  portrait: photoPortrait(PHOTOS.formateurManuelGomez),
  status: 'confirmed',
  publie: true,
};

const THOMAS_GARNIER: FormateurProfile = {
  id: 'thomas-garnier',
  slug: 'thomas-garnier',
  prenom: 'Thomas',
  nom: 'Garnier',
  intitule: 'Ancien chargé d’affaires BTP',
  parcours:
    'Issu de la gestion d’affaires, Thomas intervient sur la préparation des offres et la structuration des réponses commerciales. Il privilégie des exercices fondés sur les devis et les dossiers de consultation.',
  specialites: ['Devis et chiffrage', 'Mémoires techniques', 'Offres commerciales'],
  domaineIds: ['commercial'],
  formationCodes: [],
  moduleCodes: moduleCodes(['COM-01', 'COM-04']),
  experiences: [
    {
      periode: '12 ans',
      titre: 'Chargé d’affaires — entreprises du bâtiment',
      detail: 'Analyse DCE, chiffrage, rédaction de mémoires techniques et suivi client.',
    },
    {
      titre: 'Réponses aux appels d’offres',
      detail: 'Structuration des dossiers commerciaux et contrôle des pièces obligatoires.',
    },
  ] satisfies readonly FormateurExperienceStep[],
  formationsProfessionnelles: [
    'Formation chargé d’affaires BTP',
    'Modules marchés publics et analyse de DCE',
  ],
  portrait: photoPortrait(PHOTOS.formateurThomasGarnier),
  status: 'confirmed',
  publie: true,
};

const MARC_DELCOURT: FormateurProfile = {
  id: 'marc-delcourt',
  slug: 'marc-delcourt',
  prenom: 'Marc',
  nom: 'Delcourt',
  intitule: 'Ancien dirigeant d’entreprise de travaux publics',
  parcours:
    'Issu de la direction d’entreprise, Marc intervient sur les décisions de gestion quotidiennes. Il propose une approche concrète du calcul des prix et de l’anticipation des besoins de trésorerie.',
  specialites: ['Gestion de PME', 'Prix de revient', 'Trésorerie'],
  domaineIds: ['direction'],
  formationCodes: [],
  moduleCodes: moduleCodes(['DIR-01', 'DIR-03']),
  experiences: [
    {
      periode: '15 ans',
      titre: 'Dirigeant — entreprise de travaux publics',
      detail: 'Pilotage commercial, organisation des équipes et suivi financier.',
    },
    {
      titre: 'Pilotage des marges et de la trésorerie',
      detail: 'Arbitrages de prix, plan de trésorerie et relations avec les financeurs.',
    },
  ] satisfies readonly FormateurExperienceStep[],
  formationsProfessionnelles: [
    'Formation à la direction d’entreprise BTP',
    'Modules gestion financière et pilotage PME',
  ],
  portrait: photoPortrait(PHOTOS.formateurMarcDelcourt),
  status: 'confirmed',
  publie: true,
};

/**
 * Hub /formateurs — intervenants catalogue parcours métiers 2027.
 * `publie: false` ou `affichageHub: 'a-confirmer'` masque un profil sur /formateurs en production.
 */
export const CATALOGUE_FORMATEURS: readonly FormateurProfile[] = [
  MANUEL_GOMEZ,
  THOMAS_GARNIER,
  MARC_DELCOURT,
];
