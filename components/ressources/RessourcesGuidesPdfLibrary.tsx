'use client';

import { useId, useMemo, useTransition } from 'react';
import Link from 'next/link';
import { RessourceGuideLibraryCard } from '@/components/ressources/RessourceGuideLibraryCard';
import { RessourcesMaquetteSectionTitle } from '@/components/ressources/RessourcesMaquetteSectionTitle';
import {
  GUIDE_LIBRARY_FILTERS,
  RESSOURCES_GUIDES_FEATURED_IDS,
  type GuideLibraryFilterId,
  type RessourceGuideEntry,
} from '@/lib/ressources-guides';
import { LINKS } from '@/lib/internal-links';
import { filterGuidesHub, groupGuidesByMetier } from '@/lib/ressources-hub-utils';
import { guideIdFromHref } from '@/lib/ressources-formation';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';

type Props = {
  guides: readonly RessourceGuideEntry[];
  featuredGuides: readonly RessourceGuideEntry[];
  hubQuery: string;
  categoryFilter: GuideLibraryFilterId | 'tous';
  onCategoryFilterChange?: (id: GuideLibraryFilterId | 'tous') => void;
};

/**
 * Bibliothèque guides — à la une + grille complète.
 * Filtres métier pilotés par le bandeau supérieur (`RessourcesHubMain`).
 */
export function RessourcesGuidesPdfLibrary({
  guides,
  featuredGuides,
  hubQuery,
  categoryFilter,
  onCategoryFilterChange,
}: Props) {
  const liveId = useId();
  const [, startTransition] = useTransition();

  const visible = useMemo(
    () => filterGuidesHub(guides, { category: categoryFilter, query: hubQuery }),
    [guides, categoryFilter, hubQuery],
  );

  const featuredVisible = useMemo(() => {
    if (hubQuery.trim() || categoryFilter !== 'tous') {
      return featuredGuides.filter(
        (g) => visible.some((v) => v.href === g.href),
      );
    }
    return featuredGuides;
  }, [featuredGuides, visible, hubQuery, categoryFilter]);

  const featuredIds = useMemo(
    () => new Set<string>(RESSOURCES_GUIDES_FEATURED_IDS),
    [],
  );

  const groupedVisible = useMemo(() => {
    const others = visible.filter((guide) => !featuredIds.has(guideIdFromHref(guide.href)));
    return groupGuidesByMetier(others);
  }, [visible, featuredIds]);

  const othersCount = groupedVisible.reduce((sum, group) => sum + group.items.length, 0);

  const filterLabel =
    categoryFilter !== 'tous'
      ? GUIDE_LIBRARY_FILTERS.find((f) => f.id === categoryFilter)?.label ?? categoryFilter
      : null;

  return (
    <div
      id="guides-pdf"
      className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.75rem)] bg-white"
    >
      {featuredVisible.length > 0 ? (
        <div className="ressources-hub-featured border-b border-slate-100 bg-white">
          <div className="mx-auto max-w-[80rem] ofc-px pb-10 pt-4 md:pb-12">
          <RessourcesMaquetteSectionTitle
            id="ressources-featured-heading"
            className="mb-6"
            title="Les ressources à la une"
            description="Guides appels d’offres, conducteur de travaux et maîtrise d’œuvre."
          />
          <ul className="grid list-none gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {featuredVisible.map((guide) => (
              <li key={`featured-${guide.href}`} className="min-w-0">
                <RessourceGuideLibraryCard guide={guide} variant="featured" />
              </li>
            ))}
          </ul>
          </div>
        </div>
      ) : null}

      <div
        id="guides-metiers"
        className="mx-auto max-w-[80rem] scroll-mt-[calc(var(--site-header-height,4.5rem)+0.75rem)] ofc-px pb-10 pt-8 md:pb-12"
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <RessourcesMaquetteSectionTitle
            id="ressources-all-guides-heading"
            title="Tous les guides et outils"
            description="Les autres ressources, regroupées par métier. Consultez en ligne ou téléchargez directement — sans inscription."
          />
          <span className="inline-flex items-center rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 text-sm font-semibold text-[#377CF3]">
            {othersCount} ressource{othersCount > 1 ? 's' : ''}
          </span>
        </div>

        <p id={liveId} className="sr-only" aria-live="polite">
          {visible.length} ressource{visible.length > 1 ? 's' : ''} disponible
          {visible.length > 1 ? 's' : ''}
          {filterLabel ? ` — filtre « ${filterLabel} »` : ''}
          {hubQuery.trim() ? ` — recherche « ${hubQuery.trim()} »` : ''}
        </p>

        {othersCount === 0 && featuredVisible.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-[#F8FAFC] px-6 py-12 text-center">
            <h3 className="font-medium text-slate-900">Aucun guide ne correspond à ces critères</h3>
            <p className="mt-2 text-sm text-slate-600">
              Modifiez la recherche ou choisissez « Tous » dans les filtres métier.
            </p>
            {onCategoryFilterChange ? (
              <button
                type="button"
                onClick={() =>
                  startTransition(() => {
                    onCategoryFilterChange('tous');
                  })
                }
                className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-[#377CF3] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2d66d6]"
              >
                Réinitialiser les filtres guides
              </button>
            ) : null}
          </div>
        ) : (
          othersCount === 0 ? (
            <p className="text-sm text-slate-600">
              Les guides correspondant à ces critères sont affichés dans « Les ressources à la une ».
            </p>
          ) : (
          <div className="space-y-10">
            {groupedVisible.map((group) => (
              <section key={group.fonction.id} aria-labelledby={`guides-metier-${group.fonction.id}`}>
                <h3
                  id={`guides-metier-${group.fonction.id}`}
                  className="font-display text-lg font-bold text-slate-900"
                >
                  {group.fonction.label}
                </h3>
                <p className="mt-1 max-w-3xl text-sm text-slate-600">{group.fonction.description}</p>
                <div className="mt-4 grid gap-4 lg:grid-cols-3 lg:gap-5">
                  {group.items.map((guide) => (
                    <RessourceGuideLibraryCard key={guide.href} guide={guide} variant="row" />
                  ))}
                </div>
              </section>
            ))}
          </div>
          )
        )}

        <noscript>
          <ul className="mt-6 space-y-2 text-sm">
            {guides.map((g) => (
              <li key={`ns-${g.href}`}>
                <a href={g.href}>{g.title}</a>
                {' — '}
                <a href={g.pdfHref}>{g.downloadLabel}</a>
              </li>
            ))}
          </ul>
        </noscript>

        <p className="mt-10 text-center text-sm text-slate-600">
          Vous cherchez un tutoriel pour une tâche précise ?{' '}
          <Link
            href={`${LINKS.ressources}?format=tutoriel#bibliotheque-ressources`}
            className={OFC_LINK}
          >
            Voir les tutoriels PDF
          </Link>
        </p>

      </div>
    </div>
  );
}
