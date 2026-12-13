'use client';

import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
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
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="formateurs-hub-select w-full min-h-11 appearance-none rounded-xl border border-[#DAE3F0] bg-white px-3.5 py-2.5 pr-10 text-sm font-medium text-[#101936] shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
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
  const visibleCount = visibleIds.size;

  return (
    <div className="min-w-0">
      <div className="mt-8 rounded-2xl border border-[#DAE3F0] bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-4">
          <HubSelect
            id="formateurs-filtre-domaine"
            label="Spécialité"
            placeholder="Toutes les spécialités"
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
            placeholder="Tous les niveaux"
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
            placeholder="Toutes les zones"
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

        <details className="group mt-4 rounded-xl border border-[#DAE3F0]/90 bg-[#F8FAFC] px-4 py-3">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-semibold text-[#101936] marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3] [&::-webkit-details-marker]:hidden">
            <span>{D.moreFiltersLabel}</span>
            <ChevronDown
              className="h-4 w-4 shrink-0 text-slate-500 motion-safe:transition-transform motion-safe:group-open:rotate-180"
              aria-hidden
            />
          </summary>
          <div className="mt-4 max-w-lg">
            <label
              htmlFor="formateurs-filtre-formation"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"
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
              className="formateurs-hub-select w-full min-h-11 appearance-none rounded-xl border border-[#DAE3F0] bg-white px-3.5 py-2.5 pr-10 text-sm font-medium text-[#101936] shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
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

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-slate-600" aria-live="polite">
            {empty
              ? D.emptyMessage
              : `${visibleCount} formateur${visibleCount > 1 ? 's' : ''} affiché${visibleCount > 1 ? 's' : ''}`}
          </p>
          {hasActiveFilter ? (
            <button
              type="button"
              onClick={reset}
              className="inline-flex min-h-10 items-center rounded-lg border border-[#DAE3F0] bg-white px-4 py-2 text-sm font-semibold text-[#101936] hover:border-[#377CF3]/40 hover:text-[#377CF3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
            >
              {D.resetLabel}
            </button>
          ) : null}
        </div>
      </div>

      {empty ? (
        <p
          className="mt-8 rounded-2xl border border-[#DAE3F0] bg-white px-4 py-8 text-center text-base text-slate-700 shadow-sm"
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
        className="mt-8 grid list-none grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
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
