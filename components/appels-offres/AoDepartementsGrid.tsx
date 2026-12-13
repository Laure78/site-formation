import Link from 'next/link';
import { MapPin, ChevronRight } from 'lucide-react';
import {
  AO_IDF_DEPARTEMENTS,
  AO_IDF_LABELS,
  AO_IDF_SLUGS,
} from '@/lib/ao/constants';
import { aoPathDepartement } from '@/lib/ao/routes';
import type { AoFamille } from '@/lib/ao/constants';

export function AoDepartementsGrid({
  famille = 'travaux',
}: {
  famille?: AoFamille;
}) {
  return (
    <section className="mt-14" aria-labelledby="ao-dept-idf-title">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-ofc-sm bg-ofc-accent-soft text-ofc-accent">
          <MapPin className="h-[18px] w-[18px]" aria-hidden />
        </span>
        <div>
          <h2 id="ao-dept-idf-title" className="font-display text-xl font-bold text-ofc-ink md:text-2xl">
            Départements Île-de-France
          </h2>
          <p className="mt-1 text-sm text-ofc-ink-muted">
            Accédez directement aux avis de marchés par département.
          </p>
        </div>
      </div>
      <ul className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {AO_IDF_DEPARTEMENTS.map((code) => (
          <li key={code}>
            <Link
              href={aoPathDepartement(famille, AO_IDF_SLUGS[code])}
              className="group flex items-center justify-between rounded-ofc-sm border border-ofc-border bg-white px-4 py-3.5 shadow-ofc-sm transition-[border-color,box-shadow,transform] hover:-translate-y-0.5 hover:border-ofc-accent/35 hover:shadow-ofc-md"
            >
              <span>
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-ofc-accent">
                  {code}
                </span>
                <span className="mt-0.5 block text-sm font-semibold text-ofc-ink">
                  {AO_IDF_LABELS[code]}
                </span>
              </span>
              <ChevronRight
                className="h-4 w-4 text-ofc-ink-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-ofc-accent"
                aria-hidden
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
