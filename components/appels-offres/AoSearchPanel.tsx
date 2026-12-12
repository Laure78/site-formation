'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { HardHat, Ruler, Search } from 'lucide-react';
import { sendGa4Event, getPagePath } from '@/lib/ga4-analytics';
import { aoPathFamille, aoPathHub } from '@/lib/ao/routes';
import { AO_IDF_DEPARTEMENTS, AO_IDF_LABELS } from '@/lib/ao/constants';

export function AoSearchPanel({
  initialQ = '',
  initialFamille = 'travaux',
  initialDepartement = '',
  initialStatut = 'en_cours',
}: {
  initialQ?: string;
  initialFamille?: string;
  initialDepartement?: string;
  initialStatut?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [q, setQ] = useState(initialQ);
  const famille = initialFamille === 'archi_inge' ? 'archi_inge' : 'travaux';

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const params = new URLSearchParams();
    const query = String(fd.get('q') || '').trim();
    const fam = String(fd.get('famille') || famille).trim();
    const departement = String(fd.get('departement') || '').trim();
    const statut = String(fd.get('statut') || '').trim();
    if (query) params.set('q', query);
    if (fam) params.set('famille', fam);
    if (departement) params.set('departement', departement);
    if (statut && statut !== 'en_cours') params.set('statut', statut);
    if (query) {
      sendGa4Event('recherche_ao', { q: query, page_path: getPagePath() });
    }
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  }

  const tabClass = (active: boolean) =>
    [
      'inline-flex items-center gap-2 rounded-t-[8px] px-4 py-2.5 text-sm font-semibold transition-colors',
      active
        ? 'bg-[#377CF3] text-white'
        : 'bg-slate-100 text-slate-600 hover:bg-slate-200',
    ].join(' ');

  return (
    <div className="overflow-hidden rounded-[12px] border border-slate-200 bg-white shadow-sm">
      <div
        className="flex flex-wrap gap-1 border-b border-slate-200 bg-slate-50 px-2 pt-2"
        role="tablist"
        aria-label="Famille d'appels d'offres"
      >
        <Link
          href={`${aoPathHub()}?famille=travaux`}
          className={tabClass(famille === 'travaux')}
          role="tab"
          aria-selected={famille === 'travaux'}
        >
          <HardHat className="h-4 w-4" aria-hidden />
          Travaux BTP (CPV 45)
        </Link>
        <Link
          href={`${aoPathHub()}?famille=archi_inge`}
          className={tabClass(famille === 'archi_inge')}
          role="tab"
          aria-selected={famille === 'archi_inge'}
        >
          <Ruler className="h-4 w-4" aria-hidden />
          Architecture &amp; ingénierie (CPV 71)
        </Link>
        <span className="ml-auto hidden items-center gap-2 px-2 pb-2 text-xs text-slate-500 sm:flex">
          <Link href={aoPathFamille('travaux')} className="hover:text-[#377CF3]">
            Page travaux
          </Link>
          ·
          <Link href={aoPathFamille('archi_inge')} className="hover:text-[#377CF3]">
            Page archi/ingé
          </Link>
        </span>
      </div>

      <form onSubmit={onSubmit} className="grid gap-3 p-4 md:grid-cols-12" role="search">
        <input type="hidden" name="famille" value={famille} />
        <label className="md:col-span-5">
          <span className="sr-only">Mot-clé</span>
          <span className="relative block">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden
            />
            <input
              name="q"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Mot-clé…"
              className="w-full rounded-[8px] border border-slate-300 py-2.5 pl-9 pr-3 text-sm"
            />
          </span>
        </label>
        <label className="md:col-span-2">
          <span className="sr-only">Statut</span>
          <select
            name="statut"
            defaultValue={initialStatut}
            className="w-full rounded-[8px] border border-slate-300 px-3 py-2.5 text-sm"
          >
            <option value="en_cours">En cours</option>
            <option value="cloture">Clôturés</option>
            <option value="attribue">Attribués</option>
          </select>
        </label>
        <label className="md:col-span-3">
          <span className="sr-only">Département</span>
          <select
            name="departement"
            defaultValue={initialDepartement}
            className="w-full rounded-[8px] border border-slate-300 px-3 py-2.5 text-sm"
          >
            <option value="">Département</option>
            {AO_IDF_DEPARTEMENTS.map((code) => (
              <option key={code} value={code}>
                {code} — {AO_IDF_LABELS[code]}
              </option>
            ))}
          </select>
        </label>
        <div className="md:col-span-2">
          <button
            type="submit"
            className="inline-flex min-h-11 w-full items-center justify-center rounded-[8px] bg-[#377CF3] px-4 text-sm font-semibold text-white hover:bg-[#2f6bd4]"
          >
            Rechercher
          </button>
        </div>
      </form>
    </div>
  );
}
