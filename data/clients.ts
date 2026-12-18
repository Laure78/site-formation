/**
 * Logos clients — bandeau accueil « Ils nous font confiance ».
 *
 * // À VALIDER PAR LAURE : uniquement des logos dont l'affichage est autorisé
 */

export type AccueilClientLogo = {
  id: string;
  name: string;
  alt: string;
  src: string;
  width: number;
  height: number;
  href?: string;
  linkTitle?: string;
};

/** Tableau vide = section masquée jusqu’à validation Laure. */
export const clients: readonly AccueilClientLogo[] = [];
