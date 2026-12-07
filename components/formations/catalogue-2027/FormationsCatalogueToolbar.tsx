'use client';

import { CatalogueSearchFilters } from '@/components/formations/catalogue-2027/CatalogueSearchFilters';
import { useCatalogueFilters } from '@/components/formations/catalogue-2027/CatalogueFiltersProvider';

export function FormationsCatalogueToolbar() {
  const { filters, applyFilterChange } = useCatalogueFilters();

  return (
    <CatalogueSearchFilters filters={filters} onChange={applyFilterChange} />
  );
}
