'use client';

import { useRouter, usePathname } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { sendGa4Event, getPagePath } from '@/lib/ga4-analytics';

export function AoSearchForm({
  initialQ = '',
  initialFamille = '',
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

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const params = new URLSearchParams();
    const query = String(fd.get('q') || '').trim();
    const famille = String(fd.get('famille') || '').trim();
    const departement = String(fd.get('departement') || '').trim();
    const statut = String(fd.get('statut') || '').trim();
    if (query) params.set('q', query);
    if (famille) params.set('famille', famille);
    if (departement) params.set('departement', departement);
    if (statut && statut !== 'en_cours') params.set('statut', statut);
    if (query) {
      sendGa4Event('recherche_ao', { q: query, page_path: getPagePath() });
    }
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-3 rounded-[8px] border border-slate-200 bg-white p-4 md:grid-cols-4"
      role="search"
    >
      <label className="md:col-span-2">
        <span className="text-xs font-medium text-slate-600">Mot-clé</span>
        <input
          name="q"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Ex. rénovation, CCTP, maîtrise d’œuvre"
          className="mt-1 w-full rounded-[8px] border border-slate-300 px-3 py-2 text-sm"
        />
      </label>
      <label>
        <span className="text-xs font-medium text-slate-600">Famille</span>
        <select
          name="famille"
          defaultValue={initialFamille}
          className="mt-1 w-full rounded-[8px] border border-slate-300 px-3 py-2 text-sm"
        >
          <option value="">Toutes</option>
          <option value="travaux">Travaux (CPV 45)</option>
          <option value="archi_inge">Architecture / ingénierie (CPV 71)</option>
        </select>
      </label>
      <label>
        <span className="text-xs font-medium text-slate-600">Statut</span>
        <select
          name="statut"
          defaultValue={initialStatut}
          className="mt-1 w-full rounded-[8px] border border-slate-300 px-3 py-2 text-sm"
        >
          <option value="en_cours">En cours</option>
          <option value="cloture">Clôturés</option>
          <option value="attribue">Attribués</option>
        </select>
      </label>
      <label className="md:col-span-2">
        <span className="text-xs font-medium text-slate-600">Département (code)</span>
        <input
          name="departement"
          defaultValue={initialDepartement}
          placeholder="Ex. 75"
          className="mt-1 w-full rounded-[8px] border border-slate-300 px-3 py-2 text-sm"
        />
      </label>
      <div className="flex items-end md:col-span-2">
        <button
          type="submit"
          className="inline-flex min-h-11 w-full items-center justify-center rounded-[8px] bg-[#377CF3] px-4 text-sm font-semibold text-white"
        >
          Filtrer
        </button>
      </div>
    </form>
  );
}
