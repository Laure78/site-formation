'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { Loader2, Search } from 'lucide-react';
import type { SiteSearchScope } from '@/lib/site-search-labels';
import { siteSearchKindLabel } from '@/lib/site-search-labels';
import { LINKS } from '@/lib/internal-links';
import { loadSiteSearchEngine } from '@/lib/site-search/load-client';
import { clampSearchQuery, SITE_SEARCH_MIN_QUERY_LENGTH } from '@/lib/site-search/normalize';
import type { SiteSearchHit } from '@/lib/site-search/types';
import { SiteSearchHitAnchor } from '@/components/search/SiteSearchHitAnchor';

type SiteSearchBarProps = {
  scope?: SiteSearchScope;
  placeholder?: string;
  className?: string;
};

export function SiteSearchBar({
  scope = 'all',
  placeholder = 'Rechercher une formation, un besoin…',
  className = '',
}: SiteSearchBarProps) {
  const inputId = useId();
  const listId = `${inputId}-results`;
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SiteSearchHit[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { query: clamped } = clampSearchQuery(query);
    if (clamped.length < SITE_SEARCH_MIN_QUERY_LENGTH) {
      return;
    }

    let cancelled = false;
    const timer = window.setTimeout(async () => {
      setLoading(true);
      try {
        const { engine } = await loadSiteSearchEngine();
        if (cancelled) return;
        const outcome = engine.search(clamped, { scope, limit: 8 });
        setResults(outcome.results);
        setOpen(true);
      } catch {
        if (!cancelled) setResults([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 80);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [query, scope]);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, []);

  const showPanel = open && query.trim().length >= SITE_SEARCH_MIN_QUERY_LENGTH;
  const visibleResults =
    query.trim().length >= SITE_SEARCH_MIN_QUERY_LENGTH ? results : [];

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm focus-within:border-[#377CF3] focus-within:ring-2 focus-within:ring-[#377CF3]/20">
        <Search className="h-5 w-5 shrink-0 text-[#377CF3]" aria-hidden />
        <label htmlFor={inputId} className="sr-only">
          Rechercher une formation, un besoin ou une ressource
        </label>
        <input
          id={inputId}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => {
            if (query.trim().length >= SITE_SEARCH_MIN_QUERY_LENGTH) setOpen(true);
          }}
          placeholder={placeholder}
          autoComplete="off"
          role="combobox"
          aria-expanded={showPanel}
          aria-controls={showPanel ? listId : undefined}
          className="min-w-0 flex-1 bg-transparent text-base text-slate-900 outline-none placeholder:text-slate-400"
        />
        {loading ? <Loader2 className="h-4 w-4 shrink-0 animate-spin text-slate-400" aria-hidden /> : null}
      </div>

      {showPanel ? (
        <div
          id={listId}
          role="listbox"
          className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-30 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl"
        >
          {visibleResults.length === 0 && !loading ? (
            <div className="px-4 py-5 text-center">
              <p className="text-sm text-slate-500">
                Aucun résultat pour « {clampSearchQuery(query).query} ». Essayez un autre mot-clé.
              </p>
              <Link
                href={LINKS.formations}
                onClick={() => setOpen(false)}
                className="mt-3 inline-flex text-sm font-semibold text-[#377CF3] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
              >
                Voir le catalogue des formations
              </Link>
            </div>
          ) : (
            <ul className="max-h-72 overflow-y-auto p-2">
              {visibleResults.map((item) => (
                <li key={item.id} role="option" aria-selected={false}>
                  <SiteSearchHitAnchor
                    href={item.href}
                    id={item.id}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2.5 hover:bg-[#EFF6FF]"
                  >
                    <span className="block text-sm font-semibold text-slate-900">{item.title}</span>
                    <span className="mt-0.5 block text-xs text-slate-500 line-clamp-1">
                      {siteSearchKindLabel(item.kind)} · {item.description}
                    </span>
                  </SiteSearchHitAnchor>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}
