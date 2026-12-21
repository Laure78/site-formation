'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useTransition,
  type ReactNode,
} from 'react';

export const RESSOURCES_HUB_SEARCH_INPUT_ID = 'ressources-hub-search';

type RessourcesHubQueryContextValue = {
  query: string;
  setQuery: (value: string) => void;
  focusSearchInput: () => void;
};

const RessourcesHubQueryContext = createContext<RessourcesHubQueryContextValue | null>(null);

export function useRessourcesHubQuery(): RessourcesHubQueryContextValue {
  const ctx = useContext(RessourcesHubQueryContext);
  if (!ctx) {
    throw new Error('useRessourcesHubQuery doit être utilisé dans RessourcesHubQueryProvider');
  }
  return ctx;
}

export function RessourcesHubQueryProvider({
  children,
  initialQuery = '',
}: {
  children: ReactNode;
  initialQuery?: string;
}) {
  const [, startTransition] = useTransition();
  const [query, setQueryState] = useState(initialQuery);

  const setQuery = useCallback((value: string) => {
    startTransition(() => setQueryState(value));
  }, []);

  const focusSearchInput = useCallback(() => {
    const el = document.getElementById(RESSOURCES_HUB_SEARCH_INPUT_ID);
    if (!(el instanceof HTMLInputElement)) return;
    el.focus({ preventScroll: false });
    try {
      el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    } catch {
      el.scrollIntoView();
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      const trimmed = query.trim();
      if (trimmed) {
        params.set('q', trimmed);
      } else {
        params.delete('q');
      }
      const qs = params.toString();
      const hash = window.location.hash;
      const next = `${qs ? `${window.location.pathname}?${qs}` : window.location.pathname}${hash}`;
      const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (next !== current) {
        window.history.replaceState(null, '', next);
      }
    }, 280);
    return () => window.clearTimeout(timer);
  }, [query]);

  const value = useMemo(
    () => ({ query, setQuery, focusSearchInput }),
    [query, setQuery, focusSearchInput],
  );

  return (
    <RessourcesHubQueryContext.Provider value={value}>{children}</RessourcesHubQueryContext.Provider>
  );
}