'use client';

import { useId } from 'react';
import { CatalogueComplementaryFilters } from '@/components/formations/catalogue-2027/CatalogueComplementaryFilters';
import { FormationsCatalogueNiveauPillFilters } from '@/components/formations/catalogue-2027/FormationsCatalogueNiveauPillFilters';
import { FormationsCatalogueResetFiltersButton } from '@/components/formations/catalogue-2027/FormationsCatalogueResetFiltersButton';
import { formationsIaHasActiveFilters } from '@/lib/catalogue-formations-ia-filter';
import type { FormationsCataloguePageFilters } from '@/lib/catalogue-filter-url';
import { CatalogueKeywordSearch } from '@/components/formations/catalogue-2027/CatalogueKeywordSearch';

type Props = {
  filters: FormationsCataloguePageFilters;
  onChange: (next: Partial<FormationsCataloguePageFilters>) => void;
};

/** Recherche visible ; filtres secondaires regroupés sur mobile. */
export function CatalogueSearchFilters({ filters, onChange }: Props) {
  const filtersId = useId();
  const hasActive = formationsIaHasActiveFilters(filters);

  return (
    <div className="space-y-4">
      <CatalogueKeywordSearch
        key={filters.q ?? 'sans-recherche'}
        filters={filters}
        onChange={onChange}
      />

      <div className="flex flex-wrap items-center gap-2">
        {hasActive ? <FormationsCatalogueResetFiltersButton /> : null}
      </div>

      <details className="group rounded-xl border border-[#E2E8F0] bg-white md:hidden">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between px-4 py-2 text-sm font-semibold text-[#101936] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]">
          Filtres
          <span className="text-xs font-medium text-slate-500 group-open:hidden">Niveau, métier, durée</span>
        </summary>
        <div id={filtersId} className="border-t border-[#E2E8F0] px-3 pb-4 pt-3">
          <FormationsCatalogueNiveauPillFilters filters={filters} onChange={onChange} />
          <CatalogueComplementaryFilters hideSearch filters={filters} onChange={onChange} />
        </div>
      </details>

      <div className="hidden md:block">
        <FormationsCatalogueNiveauPillFilters filters={filters} onChange={onChange} />
        <CatalogueComplementaryFilters hideSearch filters={filters} onChange={onChange} />
      </div>
    </div>
  );
}
