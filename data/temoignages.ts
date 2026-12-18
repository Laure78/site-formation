/**
 * Témoignages / avis clients.
 *
 * - Grille accueil (`AccueilTemoignagesSection`) : `temoignages` / `TEMOIGNAGES_SECTION`
 * - Composant historique (`Temoignages`, `GoogleReviewsSection`) : `TEMOIGNAGES` / `getTemoignagesRemplis`
 *
 * Uniquement de vrais avis, recopiés avec leur date. Ne pas inventer d’avis.
 * Tableaux vides = sections masquées jusqu’à validation Laure.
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

/** Forme historique consommée par `components/Temoignages.tsx`. */
export type Temoignage = {
  prenom: string;
  fonction: string;
  entreprise: string;
  secteur: string;
  verbatim: string;
  formation: string;
  /** ISO `YYYY-MM-DD` ou libellé court (ex. `mars 2026`). */
  date: string;
};

/** Tableau vide volontairement — ne pas inventer d’avis. */
export const TEMOIGNAGES: Temoignage[] = [];

/** Entrées affichables (champs essentiels non vides). */
export function getTemoignagesRemplis(list: readonly Temoignage[] = TEMOIGNAGES): Temoignage[] {
  return list.filter(
    (t) =>
      t.prenom.trim().length > 0 &&
      t.verbatim.trim().length > 0 &&
      t.fonction.trim().length > 0,
  );
}
