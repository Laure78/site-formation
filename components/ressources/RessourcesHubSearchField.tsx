'use client';

import { useId } from 'react';
import { Search, X } from 'lucide-react';
import {
  RESSOURCES_HUB_SEARCH_INPUT_ID,
  useRessourcesHubQuery,
} from '@/components/ressources/RessourcesHubQueryContext';

type Props = {
  variant?: 'hero' | 'bar';
  id?: string;
};

export function RessourcesHubSearchField({ variant = 'bar', id }: Props) {
  const generatedId = useId();
  const inputId = id ?? (variant === 'hero' ? RESSOURCES_HUB_SEARCH_INPUT_ID : generatedId);
  const { query, setQuery } = useRessourcesHubQuery();

  const isHero = variant === 'hero';

  return (
    <div
      className={
        isHero
          ? 'flex items-center gap-3 rounded-2xl border border-[#DAE3F0] bg-white px-4 py-3 shadow-sm focus-within:border-[#377CF3] focus-within:ring-2 focus-within:ring-[#377CF3]/20'
          : 'flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm focus-within:border-[#377CF3] focus-within:ring-2 focus-within:ring-[#377CF3]/20'
      }
    >
      <Search
        className={`h-5 w-5 shrink-0 ${isHero ? 'text-[#0755E8]' : 'text-slate-400'}`}
        aria-hidden
      />
      <label htmlFor={inputId} className="sr-only">
        Rechercher une ressource IA BTP
      </label>
      <input
        id={inputId}
        type="search"
        name="q"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Rechercher : DCE, DOE, devis, CR chantier, prompt…"
        autoComplete="off"
        enterKeyHint="search"
        className="min-w-0 flex-1 bg-transparent text-base text-slate-900 outline-none placeholder:text-slate-400"
      />
      {query ? (
        <button
          type="button"
          onClick={() => setQuery('')}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-50 hover:text-slate-800"
          aria-label="Effacer la recherche"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>
      ) : null}
    </div>
  );
}