'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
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

function readFiltersFromWindow(): FormationsCataloguePageFilters {
  if (typeof window === 'undefined') return {};
  return parseFormationsCataloguePageFilters(new URLSearchParams(window.location.search));
}

function pushFiltersToUrl(next: FormationsCataloguePageFilters) {
  const href = buildFormationsCataloguePageHref(next);
  const url = new URL(href, window.location.origin);
  window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`);
  window.dispatchEvent(new CustomEvent('catalogue-filters-url'));
}

export function CatalogueFiltersProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<FormationsCataloguePageFilters>({});

  useEffect(() => {
    setFilters(readFiltersFromWindow());
    const sync = () => setFilters(readFiltersFromWindow());
    window.addEventListener('popstate', sync);
    window.addEventListener('catalogue-filters-url', sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('catalogue-filters-url', sync);
    };
  }, []);

  const applyFilterChange = useCallback(
    (next: Partial<FormationsCataloguePageFilters>) => {
      setFilters((current) => {
        const merged: FormationsCataloguePageFilters = { ...current, ...next };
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
        return merged;
      });
    },
    [],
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