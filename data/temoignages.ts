/**
 * Témoignages / avis clients — grille accueil.
 *
 * // À VALIDER PAR LAURE : uniquement de vrais avis Google, recopiés avec leur date
 */

export type TemoignageAccueil = {
  id: string;
  /** Note sur 5. */
  note: number;
  /** Date d’affichage, ex. « mars 2026 ». */
  date: string;
  /** Titre court en gras. */
  titre: string;
  /** Extrait de l’avis. */
  extrait: string;
  /** Prénom. */
  prenom: string;
  /** Initiale du nom (sans nom complet). */
  initiale: string;
};

/** Tableau vide = section masquée jusqu’à validation Laure. */
export const temoignages: readonly TemoignageAccueil[] = [];

/** En-tête de section — visible uniquement si `temoignages` n’est pas vide. */
export const TEMOIGNAGES_SECTION = {
  // À VALIDER PAR LAURE
  eyebrow: 'Avis clients',
  // À VALIDER PAR LAURE
  title: 'Ce que disent les professionnels formés',
} as const;
