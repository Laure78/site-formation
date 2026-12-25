'use client';

import { useMemo } from 'react';
import {
  getCataloguePageCoreFormations,
  CATALOGUE_GRILLE_MODALITES_LIGNE,
} from '@/lib/formations-catalogue-page-config';
import { getUpcomingCatalogueFormationEntries } from '@/lib/catalogue-formation-schedule';
import { FormationsCatalogueGrid } from '@/components/formations/catalogue-2027/FormationsCatalogueGrid';
import {
  buildFormationsCatalogueGridRows,
  countFormationsCatalogueGridResults,
} from '@/lib/catalogue-page-grid';
import { formationsIaHasActiveFilters } from '@/lib/catalogue-formations-ia-filter';
import { useCatalogueFilters } from '@/components/formations/catalogue-2027/CatalogueFiltersProvider';

/** Grille catalogue filtrée côté client (évite le rendu dynamique serveur sur `/formations`). */
export function FormationsCatalogueFilteredGrid({
  prochaineDateParSlug = {},
}: {
  prochaineDateParSlug?: Record<string, string>;
}) {
  const { filters } = useCatalogueFilters();

  const { rows, totalVisible, hasActiveFilters } = useMemo(() => {
    const availableEntries = getCataloguePageCoreFormations();
    const upcomingEntries = getUpcomingCatalogueFormationEntries();
    const rows = buildFormationsCatalogueGridRows(availableEntries, upcomingEntries, filters);
    const totalVisible = countFormationsCatalogueGridResults(
      availableEntries,
      upcomingEntries,
      filters,
    );
    return {
      rows,
      totalVisible,
      hasActiveFilters: formationsIaHasActiveFilters(filters),
    };
  }, [filters]);

  return (
    <>
      <p className="mt-4 text-center text-xs text-slate-500 sm:text-sm">{CATALOGUE_GRILLE_MODALITES_LIGNE}</p>
      <FormationsCatalogueGrid
        rows={rows}
        totalVisible={totalVisible}
        hasActiveFilters={hasActiveFilters}
        prochaineDateParSlug={prochaineDateParSlug}
      />
    </>
  );
}