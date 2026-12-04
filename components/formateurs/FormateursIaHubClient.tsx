'use client';

import { useCallback, useMemo, useState } from 'react';
import { getFormationByCode } from '@/data/formations';
import { FormateurIaShowcaseCard } from '@/components/formateurs/FormateurIaShowcaseCard';
import type { FormateurProfile } from '@/lib/formateurs';
import {
  FORMATEUR_IA_FILTRE_NIVEAU_OPTIONS,
  FORMATEUR_IA_FILTRE_ZONE_OPTIONS,
  IA_CATALOGUE_FORMATION_CODES,
  formateurMatchesIaHubFiltres,
  type FormateurIaHubFiltreFormation,
  type FormateurIaHubFiltreNiveau,
  type FormateurIaHubFiltreZone,
  type FormateurIaHubFiltres,
} from '@/lib/formateurs/ia-formateurs-config';
import {
  FORMATEURS_FILTRES,
  formateurMatchesHubDomaineFiltre,
  type FormateursFiltreId,
} from '@/lib/formateurs/hub-filtres';
import { cn } from '@/lib/cn';

type Props = {
  formateurs: readonly FormateurProfile[];
};

const INITIAL_FILTRES: FormateurIaHubFiltres = {
  niveau: 'all',
  zone: 'all',
  formation: 'all',
};

function FilterPill({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'inline-flex min-h-11 max-w-full items-center rounded-full border px-4 py-2 text-sm font-semibold transition motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ofc-accent',
        active
          ? 'border-[#377CF3] bg-[#377CF3] text-white'
          : 'border-ofc-border-strong bg-white text-ofc-ink hover:border-[#377CF3]/35',
      )}
    >
      {label}
    </button>
  );
}

const FORMATION_FILTER_OPTIONS: readonly { id: FormateurIaHubFiltreFormation; label: string }[] =
  [
    { id: 'all', label: 'Toutes les formations' },
    ...IA_CATALOGUE_FORMATION_CODES.map((code) => {
      const f = getFormationByCode(code);
      return {
        id: code,
        label: f?.titre ?? code,
      };
    }),
  ];

function HubFiltersPanel({
  filtres,
  setNiveau,
  setZone,
  setFormation,
  domaineId,
  setDomaineId,
  hasActiveFilter,
  reset,
}: {
  filtres: FormateurIaHubFiltres;
  setNiveau: (n: FormateurIaHubFiltreNiveau) => void;
  setZone: (z: FormateurIaHubFiltreZone) => void;
  setFormation: (f: FormateurIaHubFiltreFormation) => void;
  domaineId: FormateursFiltreId;
  setDomaineId: (id: FormateursFiltreId) => void;
  hasActiveFilter: boolean;
  reset: () => void;
}) {
  return (
    <div className="mt-8 space-y-5 rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-4 sm:p-5">
      <fieldset className="min-w-0 border-0 p-0">
        <legend className="text-sm font-bold text-[#101936]">Filtrer par spécialité métier</legend>
        <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Filtrer par spécialité">
          {FORMATEURS_FILTRES.map((opt) => (
            <FilterPill
              key={opt.id}
              active={domaineId === opt.id}
              label={opt.label}
              onClick={() => setDomaineId(opt.id)}
            />
          ))}
        </div>
      </fieldset>

      <fieldset className="min-w-0 border-0 border-t border-slate-200/80 pt-5 p-0">
        <legend className="text-sm font-bold text-[#101936]">Filtrer par niveau</legend>
        <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Filtrer par niveau">
          {FORMATEUR_IA_FILTRE_NIVEAU_OPTIONS.map((opt) => (
            <FilterPill
              key={String(opt.id)}
              active={filtres.niveau === opt.id}
              label={opt.label}
              onClick={() => setNiveau(opt.id)}
            />
          ))}
        </div>
      </fieldset>

      <fieldset className="min-w-0 border-0 border-t border-slate-200/80 pt-5 p-0">
        <legend className="text-sm font-bold text-[#101936]">Filtrer par zone d’intervention</legend>
        <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Filtrer par zone">
          {FORMATEUR_IA_FILTRE_ZONE_OPTIONS.map((opt) => (
            <FilterPill
              key={opt.id}
              active={filtres.zone === opt.id}
              label={opt.label}
              onClick={() => setZone(opt.id)}
            />
          ))}
        </div>
      </fieldset>

      <fieldset className="min-w-0 border-0 border-t border-slate-200/80 pt-5 p-0">
        <legend className="text-sm font-bold text-[#101936]">Filtrer par formation</legend>
        <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Filtrer par formation">
          {FORMATION_FILTER_OPTIONS.map((opt) => (
            <FilterPill
              key={opt.id}
              active={filtres.formation === opt.id}
              label={opt.label}
              onClick={() => setFormation(opt.id)}
            />
          ))}
        </div>
      </fieldset>

      {hasActiveFilter ? (
        <div className="border-t border-slate-200/80 pt-4">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-11 items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#101936] hover:border-[#377CF3]/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : null}
    </div>
  );
}

export function FormateursIaHubClient({ formateurs }: Props) {
  const [filtres, setFiltres] = useState<FormateurIaHubFiltres>(INITIAL_FILTRES);
  const [domaineId, setDomaineId] = useState<FormateursFiltreId>('all');

  const visibleIds = useMemo(() => {
    const set = new Set<string>();
    for (const f of formateurs) {
      if (
        formateurMatchesIaHubFiltres(f, filtres) &&
        formateurMatchesHubDomaineFiltre(f, domaineId)
      ) {
        set.add(f.id);
      }
    }
    return set;
  }, [formateurs, filtres, domaineId]);

  const hasActiveFilter =
    filtres.niveau !== 'all' ||
    filtres.zone !== 'all' ||
    filtres.formation !== 'all' ||
    domaineId !== 'all';

  const reset = useCallback(() => {
    setFiltres(INITIAL_FILTRES);
    setDomaineId('all');
  }, []);

  const setNiveau = (niveau: FormateurIaHubFiltreNiveau) => {
    setFiltres((prev) => ({ ...prev, niveau }));
  };

  const setZone = (zone: FormateurIaHubFiltreZone) => {
    setFiltres((prev) => ({ ...prev, zone }));
  };

  const setFormation = (formation: FormateurIaHubFiltreFormation) => {
    setFiltres((prev) => ({ ...prev, formation }));
  };

  const empty = visibleIds.size === 0;

  return (
    <div className="min-w-0">
      <HubFiltersPanel
        filtres={filtres}
        setNiveau={setNiveau}
        setZone={setZone}
        setFormation={setFormation}
        domaineId={domaineId}
        setDomaineId={setDomaineId}
        hasActiveFilter={hasActiveFilter}
        reset={reset}
      />

      {empty ? (
        <p
          className="mt-8 rounded-xl border border-slate-200 bg-slate-50 px-4 py-6 text-center text-base text-slate-700"
          role="status"
        >
          Aucun formateur ne correspond à ces critères.{' '}
          <button
            type="button"
            onClick={reset}
            className="font-semibold text-[#377CF3] underline underline-offset-2"
          >
            Réinitialiser les filtres
          </button>
        </p>
      ) : null}

      <ul
        className="mt-10 grid list-none grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 lg:gap-5"
        aria-live="polite"
      >
        {formateurs.map((f, index) => (
          <li
            key={f.id}
            id={f.slug}
            className={cn(
              'scroll-mt-[var(--site-header-height)] min-w-0',
              !visibleIds.has(f.id) && 'hidden',
            )}
          >
            <FormateurIaShowcaseCard formateur={f} portraitPriority={index < 4} />
          </li>
        ))}
      </ul>
    </div>
  );
}