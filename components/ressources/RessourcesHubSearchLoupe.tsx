'use client';

import { Search } from 'lucide-react';
import { useRessourcesHubQuery } from '@/components/ressources/RessourcesHubQueryContext';

/** Bouton loupe — focus la barre de recherche du hub (hero ou bandeau catalogue). */
export function RessourcesHubSearchLoupe({ className = '' }: { className?: string }) {
  const { focusSearchInput } = useRessourcesHubQuery();

  return (
    <button
      type="button"
      onClick={focusSearchInput}
      className={`inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-xl border border-[#DAE3F0] bg-white text-[#0755E8] shadow-sm motion-safe:transition-colors hover:bg-[#EAF3FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3] ${className}`}
      aria-label="Rechercher dans les ressources"
    >
      <Search className="h-5 w-5" strokeWidth={2} aria-hidden />
    </button>
  );
}