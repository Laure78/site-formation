/**
 * Métadonnées catalogue légères — utilisables dans le chrome client (Header / Footer)
 * sans importer `data/formations` (évite le graphe tarifs côté navigateur).
 *
 * Aligner `CATALOGUE_PUBLIC_COUNT` sur `getCatalogueFormationsCount()` quand le
 * catalogue public change (formations publiées hors NIV masqués).
 */

/** Formations réellement publiées au catalogue public (11/12/2026). */
export const CATALOGUE_PUBLIC_COUNT = 10 as const;

/** Plage de codes catalogue (affichage chrome / libellés). */
export const CATALOGUE_PUBLIC_NIV_RANGE = 'NIV-01 à NIV-14' as const;
