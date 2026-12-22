'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  FileText,
  GraduationCap,
  Loader2,
  MapPin,
  Newspaper,
  Route,
  Search,
  UserRound,
  Wallet,
  LayoutGrid,
  Wrench,
  X,
} from 'lucide-react';
import { isAppDemoHref } from '@/lib/external-site-urls';
import type { SiteSearchKind, SiteSearchScope } from '@/lib/site-search-labels';
import { siteSearchKindLabel } from '@/lib/site-search-labels';
import { loadSiteSearchEngine } from '@/lib/site-search/load-client';
import {
  clampSearchQuery,
  SITE_SEARCH_MAX_QUERY_LENGTH,
  SITE_SEARCH_MIN_QUERY_LENGTH,
} from '@/lib/site-search/normalize';
import { SITE_SEARCH_SUGGESTIONS } from '@/lib/site-search/suggestions';
import type { SiteSearchEngine } from '@/lib/site-search/engine';
import { SiteSearchHitAnchor } from '@/components/search/SiteSearchHitAnchor';

const KIND_ICON: Record<SiteSearchKind, typeof Search> = {
  tuto: FileText,
  guide: FileText,
  formation: GraduationCap,
  article: Newspaper,
  page: Search,
  parcours: Route,
  evenement: FileText,
  formateur: UserRound,
  'cas-client': Briefcase,
  financement: Wallet,
  outil: Wrench,
  demo: LayoutGrid,
};

const PAGE_SIZE = 8;
const SEARCH_PLACEHOLDER = 'Rechercher une formation, un métier, un outil IA...';

type SiteSearchDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  scope?: SiteSearchScope;
  initialQuery?: string;
};

export function SiteSearchDialog({
  open,
  onOpenChange,
  scope = 'all',
  initialQuery = '',
}: SiteSearchDialogProps) {
  const titleId = useId();
  const statusId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const openedPathRef = useRef(pathname);

  const [query, setQuery] = useState(initialQuery);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [loadingIndex, setLoadingIndex] = useState(true);
  const [indexError, setIndexError] = useState(false);
  const [engine, setEngine] = useState<SiteSearchEngine | null>(null);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [reloadToken, setReloadToken] = useState(0);

  const close = useCallback(() => onOpenChange(false), [onOpenChange]);
  const trimmed = query.trim();
  const showSuggestions = trimmed.length < SITE_SEARCH_MIN_QUERY_LENGTH;

  const outcome = useMemo(() => {
    if (!engine || showSuggestions) {
      return { results: [], total: 0, suggestions: [] as string[] };
    }
    return engine.search(clampSearchQuery(query).query, { scope, limit: 48 });
  }, [engine, query, scope, showSuggestions]);

  const visibleResults = outcome.results.slice(0, visibleCount);

  useEffect(() => {
    if (!open) return;
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    if (pathname !== openedPathRef.current) close();
  }, [open, pathname, close]);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    loadSiteSearchEngine()
      .then(({ engine: loaded }) => {
        if (cancelled) return;
        setEngine(loaded);
        setLoadingIndex(false);
        setIndexError(false);
      })
      .catch(() => {
        if (cancelled) return;
        setLoadingIndex(false);
        setIndexError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [open, reloadToken]);

  useEffect(() => {
    if (!open) return;
    const node = dialogRef.current;
    if (!node) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
        return;
      }

      if (event.key === 'Tab') {
        const focusableSelector =
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';
        const focusable = Array.from(node.querySelectorAll<HTMLElement>(focusableSelector)).filter(
          (el) => !el.hasAttribute('disabled') && el.offsetParent !== null,
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
        return;
      }

      const listLength = showSuggestions ? SITE_SEARCH_SUGGESTIONS.length : visibleResults.length;
      if (listLength === 0) return;

      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex((index) => (index + 1) % listLength);
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((index) => (index <= 0 ? listLength - 1 : index - 1));
      }
      if (event.key === 'Enter' && activeIndex >= 0) {
        event.preventDefault();
        if (showSuggestions) {
          const suggestion = SITE_SEARCH_SUGGESTIONS[activeIndex];
          if (suggestion) {
            setQuery(suggestion);
            setVisibleCount(PAGE_SIZE);
            setActiveIndex(0);
          }
          return;
        }
        const target = visibleResults[activeIndex];
        if (target) {
          close();
          if (isAppDemoHref(target.href)) {
            window.open(target.href, '_blank', 'noopener,noreferrer');
          } else {
            router.push(target.href);
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, close, showSuggestions, visibleResults, activeIndex, router]);

  useEffect(() => {
    if (!open) return;
    const viewport = window.visualViewport;
    const node = dialogRef.current;
    if (!viewport || !node) return;
    const sync = () => {
      node.style.maxHeight = `${Math.max(280, viewport.height - 24)}px`;
    };
    sync();
    viewport.addEventListener('resize', sync);
    viewport.addEventListener('scroll', sync);
    return () => {
      viewport.removeEventListener('resize', sync);
      viewport.removeEventListener('scroll', sync);
    };
  }, [open]);

  const statusText = useMemo(() => {
    if (loadingIndex) return 'Chargement de la recherche.';
    if (indexError) return 'La recherche est indisponible pour le moment.';
    if (showSuggestions) return 'Suggestions de recherche.';
    if (outcome.total === 0) return 'Aucun résultat.';
    if (outcome.total === 1) return '1 résultat.';
    return `${outcome.total} résultats.`;
  }, [loadingIndex, indexError, showSuggestions, outcome.total]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-start justify-center bg-[#0B1220]/55 p-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:p-4 sm:pt-[10vh]"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="flex max-h-[min(92dvh,44rem)] w-full max-w-[720px] flex-col overflow-hidden rounded-2xl border border-[#DAE3F0] bg-white shadow-[0_16px_40px_rgba(15,23,42,0.16)]"
      >
        <div className="flex items-start justify-between gap-3 border-b border-[#E8EEF6] px-4 py-3 sm:px-5">
          <h2 id={titleId} className="font-display text-lg font-semibold text-[#0B1220]">
            Que recherchez-vous ?
          </h2>
          <button
            type="button"
            onClick={close}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#42526B] transition-colors hover:bg-[#EFF6FF] hover:text-[#377CF3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3] motion-reduce:transition-none"
            aria-label="Fermer la recherche"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>

        <div className="flex items-center gap-2 border-b border-[#E8EEF6] px-4 py-3 sm:px-5">
          <Search className="h-5 w-5 shrink-0 text-[#377CF3]" aria-hidden />
          <label htmlFor={`${titleId}-input`} className="sr-only">
            Rechercher une formation, un métier, un outil IA
          </label>
          <input
            ref={inputRef}
            id={`${titleId}-input`}
            type="search"
            value={query}
            maxLength={SITE_SEARCH_MAX_QUERY_LENGTH}
            onChange={(event) => {
              setQuery(event.target.value);
              setVisibleCount(PAGE_SIZE);
              setActiveIndex(0);
            }}
            placeholder={SEARCH_PLACEHOLDER}
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="search"
            className="min-w-0 flex-1 bg-transparent text-base text-[#0B1220] outline-none placeholder:text-[#8190A8]"
          />
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setVisibleCount(PAGE_SIZE);
                setActiveIndex(-1);
                inputRef.current?.focus();
              }}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#42526B] hover:bg-[#F2F2F2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
              aria-label="Effacer la saisie"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          ) : null}
          {loadingIndex ? (
            <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[#8190A8] motion-reduce:animate-none" aria-hidden />
          ) : null}
        </div>

        <p id={statusId} className="sr-only" aria-live="polite">
          {statusText}
        </p>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 py-2 sm:px-3">
          {indexError ? (
            <div className="px-3 py-8 text-center">
              <p className="text-sm text-[#42526B]">
                La recherche n’a pas pu être chargée. Vérifiez votre connexion puis réessayez.
              </p>
              <button
                type="button"
                className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-[#377CF3] px-4 text-sm font-semibold text-white hover:bg-[#2D66D6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
                onClick={() => {
                  setIndexError(false);
                  setLoadingIndex(true);
                  setReloadToken((token) => token + 1);
                }}
              >
                Réessayer
              </button>
            </div>
          ) : showSuggestions ? (
            <div className="px-2 py-2">
              <p className="px-2 pb-2 text-xs font-medium uppercase tracking-wide text-[#8190A8]">
                Suggestions
              </p>
              <ul className="space-y-1">
                {SITE_SEARCH_SUGGESTIONS.map((suggestion, index) => {
                  const active = index === activeIndex;
                  return (
                    <li key={suggestion}>
                      <button
                        type="button"
                        onClick={() => {
                          setQuery(suggestion);
                          setVisibleCount(PAGE_SIZE);
                          setActiveIndex(0);
                        }}
                        className={`flex min-h-11 w-full items-center rounded-xl px-3 py-2 text-left text-sm transition-colors motion-reduce:transition-none ${
                          active ? 'bg-[#EFF6FF] text-[#377CF3]' : 'text-[#0B1220] hover:bg-[#F7F9FC]'
                        }`}
                      >
                        {suggestion}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : loadingIndex ? (
            <p className="px-3 py-8 text-center text-sm text-[#42526B]">Chargement de l’index…</p>
          ) : outcome.total === 0 ? (
            <div className="px-3 py-8 text-center">
              <p className="text-sm leading-relaxed text-[#42526B]">
                Aucun résultat ne correspond à votre recherche. Essayez un autre mot-clé ou une
                expression plus courte.
              </p>
              {outcome.suggestions.length > 0 ? (
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {outcome.suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => {
                        setQuery(suggestion);
                        setVisibleCount(PAGE_SIZE);
                      }}
                      className="rounded-full border border-[#DAE3F0] px-3 py-1.5 text-sm text-[#0B1220] hover:border-[#377CF3] hover:text-[#377CF3]"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          ) : (
            <>
              <p className="px-3 pb-2 text-xs text-[#42526B]">
                {outcome.total} résultat{outcome.total > 1 ? 's' : ''}
              </p>
              <ul className="space-y-1" role="listbox" aria-label="Résultats de recherche">
                {visibleResults.map((item, index) => {
                  const Icon = KIND_ICON[item.kind];
                  const active = index === activeIndex;
                  return (
                    <li key={item.id} role="option" aria-selected={active}>
                      <SiteSearchHitAnchor
                        href={item.href}
                        id={item.id}
                        className={`flex gap-3 rounded-xl px-3 py-2.5 transition-colors motion-reduce:transition-none ${
                          active ? 'bg-[#EFF6FF]' : 'hover:bg-[#F7F9FC]'
                        }`}
                      >
                        <Icon
                          className={`mt-0.5 h-4 w-4 shrink-0 ${active ? 'text-[#377CF3]' : 'text-[#8190A8]'}`}
                          aria-hidden
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold leading-snug text-[#0B1220]">
                            {item.title}
                          </span>
                          <span className="mt-0.5 block text-xs leading-relaxed text-[#42526B] line-clamp-2">
                            {item.description}
                          </span>
                          <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.7rem] font-medium text-[#377CF3]">
                            <span>{siteSearchKindLabel(item.kind)}</span>
                            {item.geo ? (
                              <span className="inline-flex items-center gap-1 text-[#42526B]">
                                <MapPin className="h-3 w-3" aria-hidden />
                                {item.geo}
                              </span>
                            ) : null}
                          </span>
                        </span>
                        <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#8190A8]" aria-hidden />
                      </SiteSearchHitAnchor>
                    </li>
                  );
                })}
              </ul>
              {visibleCount < outcome.total ? (
                <div className="px-3 py-3 text-center">
                  <button
                    type="button"
                    className="inline-flex min-h-11 items-center rounded-lg border border-[#DAE3F0] px-4 text-sm font-semibold text-[#0B1220] hover:border-[#377CF3] hover:text-[#377CF3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
                    onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                  >
                    Afficher plus de résultats
                  </button>
                </div>
              ) : null}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
