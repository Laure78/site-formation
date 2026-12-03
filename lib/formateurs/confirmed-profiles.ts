/**
 * Intervenants confirmés — Laure Olivié (IA) + source hub /formateurs.
 */
import { PHOTOS } from '@/lib/photos';
import {
  IA_FORMATION_CODES_NIV_1_2,
} from '@/lib/formateurs/ia-formateurs-config';
import type { FormateurProfile } from '@/lib/formateurs/types';

const LAURE_PORTRAIT = PHOTOS.formateurLaureOlivieHub;

/** Profil public confirmé — Laure Olivié (OFC). */
export const FORMATEUR_LAURE_OLIVIE: FormateurProfile = {
  id: 'laure-olivie',
  slug: 'laure-olivie',
  prenom: 'Laure',
  nom: 'Olivié',
  intitule:
    'Formatrice en intelligence artificielle appliquée au BTP — fondatrice et coordinatrice pédagogique',
  parcours:
    'Fondatrice d’OFC Création d’Entreprise, Laure Olivié accompagne les PME du BTP dans l’utilisation opérationnelle de l’IA. Elle coordonne l’équipe de formateurs, anime les formations de niveaux 1 et 2 du catalogue IA et intervient comme instructrice LinkedIn Learning.',
  specialites: [
    'Intelligence artificielle appliquée au bâtiment et aux travaux publics',
    'Analyse des DCE, CCTP et CCAP',
    'Rédaction de mémoires techniques et de comptes rendus',
    'Création d’assistants IA métiers',
    'Création d’outils de gestion avec l’IA, sans coder',
  ],
  domaineIds: ['numerique-ia'],
  formationCodes: [...IA_FORMATION_CODES_NIV_1_2],
  interventionNiveaux: [1, 2],
  zonesIntervention: ['idf'],
  formationsHubLabel: 'Formations IA BTP animées',
  featuredOnHub: true,
  modalite:
    'Formations en présentiel — Paris et Île-de-France, selon les programmes et disponibilités.',
  portrait: {
    kind: 'photo',
    src: LAURE_PORTRAIT.src,
    alt: 'Laure Olivié, formatrice en intelligence artificielle appliquée au BTP',
    width: LAURE_PORTRAIT.width,
    height: LAURE_PORTRAIT.height,
    objectPosition: LAURE_PORTRAIT.objectPosition,
  },
  status: 'confirmed',
  publie: true,
  affichageHub: 'actif',
};

/** Intervenante IA — fiches NIV et hub formateurs. */
export const CONFIRMED_FORMATEURS: readonly FormateurProfile[] = [FORMATEUR_LAURE_OLIVIE];