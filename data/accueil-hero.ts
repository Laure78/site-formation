import { GOOGLE_PROFILE_PUBLIC_CONSULTATION } from '@/lib/avis-clients-google-public';

/**
 * Données hero accueil — textes / chiffres provisoires.
 * // À VALIDER PAR LAURE
 */

/** Pilules métiers au-dessus du H1 — libellés provisoires. */
export const ACCUEIL_HERO_METIER_PILLS = [
  'Maîtrise d’œuvre',
  'Conduite de travaux',
  'Appels d’offres',
  'Devis',
  'Fonctions support',
] as const;
// À VALIDER PAR LAURE

/**
 * Note Google Business + nombre d’avis.
 * Source : consultation publique documentée (`GOOGLE_PROFILE_PUBLIC_CONSULTATION`).
 */
export const ACCUEIL_HERO_GOOGLE_RATING: {
  note: number | null;
  avisCount: number | null;
} = {
  note: GOOGLE_PROFILE_PUBLIC_CONSULTATION.rating,
  avisCount: GOOGLE_PROFILE_PUBLIC_CONSULTATION.userRatingsTotal,
};

/**
 * Volume « professionnels formés ».
 * Interdit de publier un cumul inventé ; rester null tant que Laure n’a pas tranché
 * (cf. interdiction du cumul personnes formées dans .cursorrules).
 */
export const ACCUEIL_HERO_PROFESSIONNELS_FORMES: number | null = null;
// À VALIDER PAR LAURE : uniquement si un chiffre sourcé et autorisé remplace le null
