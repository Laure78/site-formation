'use client';

import { useId, useMemo, useState } from 'react';
import { CasClientHubCard } from '@/components/cas-clients/CasClientHubCard';
import {
  CAS_CLIENT_METIER_FILTERS,
  CAS_CLIENT_USAGE_FILTERS,
  filterCasClientHubCards,
  type CasClientHubCardView,
  type CasClientMetierFilter,
  type CasClientUsageFilter,
} from '@/lib/cas-clients-hub-presentation';

type MetierValue = CasClientMetierFilter | 'tous';
type UsageValue = CasClientUsageFilter | 'tous';

type Props = {
  cards: readonly CasClientHubCardView[];
  filtersTitle: string;
  filtersTitleAccent: string;
};

const PILL_BASE =
  'inline-flex min-h-11 items-center justify-center rounded-[8px] border px-3.5 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]';
const PILL_ACTIVE =
  'border-[#377CF3] bg-[#377CF3] text-white shadow-sm ring-2 ring-[#377CF3]/35 ring-offset-1';
const PILL_IDLE =
  'border-[#DCE4EF] bg-white text-[#0B1220] hover:border-[#377CF3]/50 hover:bg-[#F0F5FC]';

function FilterPill({
  label,
  active,
  onClick,
  controlsId,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  controlsId: string;
}) {
  return (
    <button
      type="button"
      className={`${PILL_BASE} ${active ? PILL_ACTIVE : PILL_IDLE}`}
      aria-pressed={active}
      aria-controls={controlsId}
      onClick={onClick}
    >
      {active ? <span className="sr-only">Sélectionné : </span> : null}
      {label}
    </button>
  );
}

export function CasClientsFilterGrid({ cards, filtersTitle, filtersTitleAccent }: Props) {
  const gridId = useId();
  const statusId = useId();
  const [metier, setMetier] = useState<MetierValue>('tous');
  const [usage, setUsage] = useState<UsageValue>('tous');

  const filtered = useMemo(
    () => filterCasClientHubCards(cards, metier, usage),
    [cards, metier, usage],
  );

  const filteredSlugs = useMemo(() => new Set(filtered.map((c) => c.slug)), [filtered]);
  const filtersActive = metier !== 'tous' || usage !== 'tous';
  const titleParts = filtersTitle.split(filtersTitleAccent);

  const resetFilters = () => {
    setMetier('tous');
    setUsage('tous');
  };

  return (
    <div>
      <div className="max-w-3xl">
        <h2
          id="cas-clients-filtres-titre"
          className="font-display text-2xl font-bold tracking-tight text-[#0B1220] text-balance md:text-3xl"
        >
          {titleParts.length === 2 ? (
            <>
              {titleParts[0]}
              <span className="text-[#377CF3]">{filtersTitleAccent}</span>
              {titleParts[1]}
            </>
          ) : (
            filtersTitle
          )}
        </h2>
      </div>

      <div className="mt-8 space-y-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#475569]">
            Par métier
          </p>
          <div
            className="mt-3 flex flex-wrap gap-2"
            role="group"
            aria-label="Filtrer les cas clients par métier"
          >
            {CAS_CLIENT_METIER_FILTERS.map((item) => (
              <FilterPill
                key={item.id}
                label={item.label}
                active={metier === item.id}
                controlsId={gridId}
                onClick={() => setMetier(item.id)}
              />
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#475569]">
            Par usage
          </p>
          <div
            className="mt-3 flex flex-wrap gap-2"
            role="group"
            aria-label="Filtrer les cas clients par usage"
          >
            {CAS_CLIENT_USAGE_FILTERS.map((item) => (
              <FilterPill
                key={item.id}
                label={item.label}
                active={usage === item.id}
                controlsId={gridId}
                onClick={() => setUsage(item.id)}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p
          id={statusId}
          className="text-sm font-medium text-[#475569]"
          aria-live="polite"
        >
          {filtered.length === 0
            ? 'Aucun cas client pour ces filtres.'
            : filtersActive
              ? `${filtered.length} cas client${filtered.length > 1 ? 's' : ''} affiché${filtered.length > 1 ? 's' : ''} sur ${cards.length}`
              : `${filtered.length} cas client${filtered.length > 1 ? 's' : ''} affiché${filtered.length > 1 ? 's' : ''}`}
        </p>
        {filtersActive ? (
          <button
            type="button"
            className={`${PILL_BASE} ${PILL_IDLE} text-[#377CF3]`}
            onClick={resetFilters}
          >
            Réinitialiser les filtres
          </button>
        ) : null}
      </div>

      <div
        id={gridId}
        className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
        aria-labelledby="cas-clients-filtres-titre"
        aria-describedby={statusId}
      >
        {cards.map((card, index) => {
          const visible = filteredSlugs.has(card.slug);
          return (
            <div
              key={card.slug}
              className={visible ? 'h-full' : 'hidden'}
              hidden={!visible}
              aria-hidden={!visible}
            >
              <CasClientHubCard
                card={card}
                priority={metier === 'tous' && usage === 'tous' && index === 0}
              />
            </div>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-[8px] border border-[#DCE4EF] bg-[#F0F5FC] px-5 py-8 text-center">
          <p className="text-base font-medium text-[#0B1220]">
            Aucun cas ne correspond à cette combinaison.
          </p>
          <button
            type="button"
            className={`${PILL_BASE} ${PILL_ACTIVE} mt-4`}
            onClick={resetFilters}
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : null}
    </div>
  );
}
