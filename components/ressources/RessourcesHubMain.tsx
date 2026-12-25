'use client';

import { useMemo, useState, useTransition } from 'react';
import { RessourcesHubSearchField } from '@/components/ressources/RessourcesHubSearchField';
import { RessourcesHubSearchLoupe } from '@/components/ressources/RessourcesHubSearchLoupe';
import { useRessourcesHubQuery } from '@/components/ressources/RessourcesHubQueryContext';
import { RessourcesGuidesPdfLibrary } from '@/components/ressources/RessourcesGuidesPdfLibrary';
import { RessourcesHubLibrary } from '@/components/ressources/RessourcesHubLibrary';
import type { RessourceCatalogEntry } from '@/lib/ressources-catalog';
import type { RessourceGuideEntry } from '@/lib/ressources-guides';
import { GUIDE_LIBRARY_FILTERS } from '@/lib/ressources-guides';
import type { GuideLibraryFilterId } from '@/lib/ressources-guides';
import { getHubFeaturedGuides } from '@/lib/ressources-hub-utils';
import { RessourceDownloadFollowupProvider } from '@/components/ressources/RessourceDownloadFollowup';

type Props = {
  guides: readonly RessourceGuideEntry[];
  libraryResources: readonly RessourceCatalogEntry[];
  initialSearch?: string;
};

/** Orchestration client hub — recherche transversale, filtres guides et bibliothèque tutos. */
export function RessourcesHubMain({ guides, libraryResources, initialSearch = '' }: Props) {
  const [, startTransition] = useTransition();
  const { query, setQuery } = useRessourcesHubQuery();
  const [guideCategory, setGuideCategory] = useState<GuideLibraryFilterId | 'tous'>('tous');

  const featuredGuides = useMemo(() => getHubFeaturedGuides(), []);

  const selectCategory = (id: GuideLibraryFilterId | 'tous') => {
    startTransition(() => setGuideCategory(id));
  };

  return (
    <RessourceDownloadFollowupProvider>
      <section
        aria-label="Recherche et filtres"
        className="border-b border-slate-100 bg-white py-6 md:py-8"
      >
        <div className="mx-auto max-w-[80rem] ofc-px">
          <div className="flex items-center gap-2">
            <div className="min-w-0 flex-1">
              <RessourcesHubSearchField variant="bar" />
            </div>
            <RessourcesHubSearchLoupe className="sm:hidden" />
          </div>

          <div
            role="group"
            aria-label="Filtrer les guides par métier ou besoin"
            className="mt-4 -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:thin]"
          >
            {GUIDE_LIBRARY_FILTERS.map((option) => {
              const active = guideCategory === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectCategory(option.id)}
                  className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3] motion-reduce:transition-none ${
                    active
                      ? 'border-[#377CF3] bg-[#377CF3] text-white shadow-sm'
                      : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-[#377CF3]/40 hover:text-[#377CF3]'
                  }`}
                >
                  {option.label}
                  {active ? <span className="sr-only"> (filtre actif)</span> : null}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <RessourcesGuidesPdfLibrary
        guides={guides}
        featuredGuides={featuredGuides}
        hubQuery={query}
        categoryFilter={guideCategory}
        onCategoryFilterChange={(id) => startTransition(() => setGuideCategory(id))}
      />

      <RessourcesHubLibrary
        resources={libraryResources}
        initialSearch={initialSearch}
        hubQuery={query}
        onHubQueryChange={setQuery}
        variant="default"
      />
    </RessourceDownloadFollowupProvider>
  );
}
