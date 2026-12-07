'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import {
  buildFormationsCataloguePageHref,
  parseFormationsCataloguePageFilters,
  type FormationsCataloguePageFilters,
} from '@/lib/catalogue-filter-url';

type CatalogueFiltersContextValue = {
  filters: FormationsCataloguePageFilters;
  applyFilterChange: (next: Partial<FormationsCataloguePageFilters>) => void;
};

const CatalogueFiltersContext = createContext<CatalogueFiltersContextValue | null>(null);

const CATALOGUE_FILTERS_URL_EVENT = 'catalogue-filters-url';

function subscribeToCatalogueFiltersUrl(onStoreChange: () => void) {
  window.addEventListener('popstate', onStoreChange);
  window.addEventListener(CATALOGUE_FILTERS_URL_EVENT, onStoreChange);
  return () => {
    window.removeEventListener('popstate', onStoreChange);
    window.removeEventListener(CATALOGUE_FILTERS_URL_EVENT, onStoreChange);
  };
}

function getCatalogueFiltersSearchSnapshot(): string {
  return window.location.search;
}

function getCatalogueFiltersSearchServerSnapshot(): string {
  return '';
}

function pushFiltersToUrl(next: FormationsCataloguePageFilters) {
  const href = buildFormationsCataloguePageHref(next);
  const url = new URL(href, window.location.origin);
  window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`);
  window.dispatchEvent(new Event(CATALOGUE_FILTERS_URL_EVENT));
}

export function CatalogueFiltersProvider({ children }: { children: ReactNode }) {
  const search = useSyncExternalStore(
    subscribeToCatalogueFiltersUrl,
    getCatalogueFiltersSearchSnapshot,
    getCatalogueFiltersSearchServerSnapshot,
  );

  const filters = useMemo(
    () => parseFormationsCataloguePageFilters(new URLSearchParams(search)),
    [search],
  );

  const applyFilterChange = useCallback(
    (next: Partial<FormationsCataloguePageFilters>) => {
      const merged: FormationsCataloguePageFilters = { ...filters, ...next };
      const clearIfUndefined = (key: keyof FormationsCataloguePageFilters) => {
        if (key in next && next[key] === undefined) {
          delete merged[key];
        }
      };
      clearIfUndefined('niveau');
      clearIfUndefined('duree');
      clearIfUndefined('thematique');
      clearIfUndefined('metier');
      clearIfUndefined('disponibilite');
      clearIfUndefined('q');
      clearIfUndefined('segment');
      pushFiltersToUrl(merged);
    },
    [filters],
  );

  const value = useMemo(
    () => ({ filters, applyFilterChange }),
    [filters, applyFilterChange],
  );

  return (
    <CatalogueFiltersContext.Provider value={value}>{children}</CatalogueFiltersContext.Provider>
  );
}

export function useCatalogueFilters(): CatalogueFiltersContextValue {
  const ctx = useContext(CatalogueFiltersContext);
  if (!ctx) {
    throw new Error('useCatalogueFilters doit être utilisé dans CatalogueFiltersProvider');
  }
  return ctx;
}