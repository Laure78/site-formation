'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { FormationNiveau } from '@/data/formations';
import type { GeoLandingCatalogueCard } from '@/lib/geo-landing-catalogue';

const FILTERS: readonly { id: 'all' | FormationNiveau; label: string }[] = [
  { id: 'all', label: 'Toutes les formations' },
  { id: 1, label: 'Niveau 1 — Débutant' },
  { id: 2, label: 'Niveau 2 — Avancé' },
  { id: 3, label: 'Niveau 3 — Approfondi' },
];

type Props = {
  cards: readonly GeoLandingCatalogueCard[];
  modalite: string;
};

export function GeoLandingCatalogueFilter({ cards, modalite }: Props) {
  const [niveau, setNiveau] = useState<'all' | FormationNiveau>('all');
  const visibleCount = useMemo(
    () => (niveau === 'all' ? cards.length : cards.filter((c) => c.niveau === niveau).length),
    [cards, niveau],
  );

  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filtrer les formations par niveau"
      >
        {FILTERS.map((filter) => {
          const selected = niveau === filter.id;
          return (
            <button
              key={String(filter.id)}
              type="button"
              aria-pressed={selected}
              onClick={() => setNiveau(filter.id)}
              className={`inline-flex min-h-11 items-center rounded-[8px] border px-3.5 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3] ${
                selected
                  ? 'border-[#377CF3] bg-[#377CF3] text-white'
                  : 'border-[#DAE3F0] bg-white text-[#0B1220] hover:border-[#377CF3]/50'
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        {visibleCount} formation{visibleCount > 1 ? 's' : ''} affichée{visibleCount > 1 ? 's' : ''}
      </p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => {
          const hidden = niveau !== 'all' && card.niveau !== niveau;
          return (
            <li
              key={card.code}
              hidden={hidden}
              className="flex h-full flex-col rounded-[8px] border border-[#DAE3F0] bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,0.04)]"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-[#377CF3]">
                {card.niveauLabel}
              </p>
              <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#0B1220]">
                {card.titre}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#42526B]">{card.promesse}</p>
              <dl className="mt-4 grid grid-cols-2 gap-2 text-sm text-[#0B1220]">
                <div>
                  <dt className="text-xs font-medium text-slate-500">Durée</dt>
                  <dd className="font-semibold">{card.duree}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-500">Tarif</dt>
                  <dd className="font-semibold">{card.tarifLabel ?? 'Sur devis'}</dd>
                </div>
              </dl>
              <p className="mt-2 text-xs text-slate-500">{modalite}</p>
              <Link
                href={card.href}
                className="mt-4 inline-flex min-h-11 items-center justify-center rounded-[8px] border border-[#377CF3] px-4 py-2.5 text-sm font-semibold text-[#377CF3] hover:bg-[#EFF6FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
              >
                Découvrir le programme
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
