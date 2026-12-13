'use client';

import { useEffect, useId, useState } from 'react';
import type { FormationsCataloguePageFilters } from '@/lib/catalogue-filter-url';

type Props = {
  filters: FormationsCataloguePageFilters;
  onChange: (next: Partial<FormationsCataloguePageFilters>) => void;
};

export function CatalogueKeywordSearch({ filters, onChange }: Props) {
  const searchId = useId();
  const [queryDraft, setQueryDraft] = useState(filters.q ?? '');

  useEffect(() => {
    const trimmed = queryDraft.trim();
    if (trimmed === (filters.q ?? '')) return;
    const timeout = window.setTimeout(() => {
      onChange({ q: trimmed.length > 0 ? trimmed : undefined });
    }, 320);
    return () => window.clearTimeout(timeout);
  }, [queryDraft, filters.q, onChange]);

  return (
    <div>
      <label htmlFor={searchId} className="block text-sm font-medium text-[#101936]">
        Rechercher une formation
      </label>
      <input
        id={searchId}
        type="search"
        value={queryDraft}
        onChange={(e) => setQueryDraft(e.target.value)}
        placeholder="Ex. DCE, Claude, devis…"
        className="mt-1 min-h-11 w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-base text-[#101936] placeholder:text-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3] sm:text-sm"
        autoComplete="off"
      />
    </div>
  );
}
