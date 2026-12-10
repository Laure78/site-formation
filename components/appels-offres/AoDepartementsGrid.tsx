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
    <section className="mt-12" aria-labelledby="ao-dept-idf-title">
      <div className="flex items-start gap-2">
        <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#377CF3]" aria-hidden />
        <div>
          <h2 id="ao-dept-idf-title" className="text-xl font-bold text-slate-900">
            Départements Île-de-France
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Accédez directement aux avis de marchés par département.
          </p>
        </div>
      </div>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {AO_IDF_DEPARTEMENTS.map((code) => (
          <li key={code}>
            <Link
              href={aoPathDepartement(famille, AO_IDF_SLUGS[code])}
              className="flex items-center justify-between rounded-[8px] border border-slate-200 bg-white px-4 py-3 transition-colors hover:border-[#377CF3]/50 hover:bg-[#F7FAFF]"
            >
              <span>
                <span className="block text-xs font-semibold text-[#377CF3]">{code}</span>
                <span className="text-sm font-medium text-slate-900">{AO_IDF_LABELS[code]}</span>
              </span>
              <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
