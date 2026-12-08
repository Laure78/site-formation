'use client';

import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { FormateurMaquetteHubCard } from '@/components/formateurs/FormateurMaquetteHubCard';
import type { FormateurProfile } from '@/lib/formateurs';
import type { HubFormationFilterOption } from '@/lib/formateurs/hub-formation-filter-options';
import {
  FORMATEUR_IA_FILTRE_NIVEAU_OPTIONS,
  FORMATEUR_IA_FILTRE_ZONE_OPTIONS,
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
import { FORMATEURS_DIRECTORY_SECTION } from '@/lib/formateurs/page-content';
import { cn } from '@/lib/cn';

type Props = {
  formateurs: readonly FormateurProfile[];
  formationOptions: readonly HubFormationFilterOption[];
};

const INITIAL_FILTRES: FormateurIaHubFiltres = {
  niveau: 'all',
  zone: 'all',
  formation: 'all',
};

const DOMAIN_OPTIONS = FORMATEURS_FILTRES.filter((o) => o.id !== 'all');
const NIVEAU_OPTIONS = FORMATEUR_IA_FILTRE_NIVEAU_OPTIONS.filter((o) => o.id !== 'all');
const ZONE_OPTIONS = FORMATEUR_IA_FILTRE_ZONE_OPTIONS.filter((o) => o.id !== 'all');

function HubSelect({
  id,
  label,
  value,
  onChange,
  placeholder,
  children,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0 flex-1">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="formateurs-hub-select w-full min-h-11 appearance-none rounded-lg border border-slate-300 bg-white px-3 py-2.5 pr-10 text-sm font-medium text-[#101936] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
      >
        <option value="all">{placeholder}</option>
        {children}
      </select>
    </div>
  );
}

export function FormateursIaHubClient({ formateurs, formationOptions }: Props) {
  const D = FORMATEURS_DIRECTORY_SECTION;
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

  const empty = visibleIds.size === 0;

  return (
    <div className="min-w-0">
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-stretch sm:gap-4">
        <HubSelect
          id="formateurs-filtre-domaine"
          label="Spécialité"
          placeholder="Spécialité"
          value={domaineId}
          onChange={(v) => setDomaineId(v as FormateursFiltreId)}
        >
          {DOMAIN_OPTIONS.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.label}
            </option>
          ))}
        </HubSelect>

        <HubSelect
          id="formateurs-filtre-niveau"
          label="Niveau"
          placeholder="Niveau"
          value={filtres.niveau === 'all' ? 'all' : String(filtres.niveau)}
          onChange={(v) =>
            setFiltres((prev) => ({
              ...prev,
              niveau: v === 'all' ? 'all' : (Number(v) as FormateurIaHubFiltreNiveau),
            }))
          }
        >
          {NIVEAU_OPTIONS.map((opt) => (
            <option key={String(opt.id)} value={String(opt.id)}>
              {opt.label}
            </option>
          ))}
        </HubSelect>

        <HubSelect
          id="formateurs-filtre-zone"
          label="Zone d’intervention"
          placeholder="Zone d’intervention"
          value={filtres.zone}
          onChange={(v) =>
            setFiltres((prev) => ({ ...prev, zone: v as FormateurIaHubFiltreZone }))
          }
        >
          {ZONE_OPTIONS.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.label}
            </option>
          ))}
        </HubSelect>
      </div>

      <details className="mt-4 rounded-lg border border-slate-200/90 bg-[#F8FAFC] px-4 py-3">
        <summary className="cursor-pointer list-none text-sm font-semibold text-[#101936] marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3] [&::-webkit-details-marker]:hidden">
          {D.moreFiltersLabel}
        </summary>
        <div className="mt-4 max-w-md">
          <label
            htmlFor="formateurs-filtre-formation"
            className="text-sm font-semibold text-[#101936]"
          >
            {D.formationFilterLabel}
          </label>
          <select
            id="formateurs-filtre-formation"
            value={filtres.formation}
            onChange={(e) =>
              setFiltres((prev) => ({
                ...prev,
                formation: e.target.value as FormateurIaHubFiltreFormation,
              }))
            }
            className="formateurs-hub-select mt-2 w-full min-h-11 appearance-none rounded-lg border border-slate-300 bg-white px-3 py-2.5 pr-10 text-sm font-medium text-[#101936] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
          >
            <option value="all">Toutes les formations</option>
            {formationOptions.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </details>

      {hasActiveFilter ? (
        <div className="mt-4">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-11 items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#101936] hover:border-[#377CF3]/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
          >
            {D.resetLabel}
          </button>
        </div>
      ) : null}

      {empty ? (
        <p
          className="mt-8 rounded-xl border border-slate-200 bg-slate-50 px-4 py-6 text-center text-base text-slate-700"
          role="status"
        >
          {D.emptyMessage}{' '}
          <button
            type="button"
            onClick={reset}
            className="font-semibold text-[#377CF3] underline underline-offset-2"
          >
            {D.resetLabel}
          </button>
        </p>
      ) : null}

      <ul
        className="mt-6 grid list-none grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4"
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
            <FormateurMaquetteHubCard formateur={f} portraitPriority={index < 3} />
          </li>
        ))}
      </ul>
    </div>
  );
}