'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { HardHat, Ruler, Search } from 'lucide-react';
import { sendGa4Event, getPagePath } from '@/lib/ga4-analytics';
import { aoPathFamille, aoPathHub } from '@/lib/ao/routes';
import { AO_IDF_DEPARTEMENTS, AO_IDF_LABELS } from '@/lib/ao/constants';

const fieldClass =
  'w-full rounded-ofc-sm border border-ofc-border-strong bg-white px-3 py-2.5 text-sm text-ofc-ink shadow-sm transition-[border-color,box-shadow] placeholder:text-ofc-ink-subtle focus:border-ofc-accent focus:outline-none focus:ring-2 focus:ring-ofc-accent/20';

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
  const [q, setQ] = useState(initialQ);
  const famille = initialFamille === 'archi_inge' ? 'archi_inge' : 'travaux';

  function buildHubQuery(next: {
    famille?: string;
    q?: string;
    departement?: string;
    statut?: string;
  }): string {
    const params = new URLSearchParams();
    const fam = (next.famille || famille).trim();
    const query = (next.q ?? q).trim();
    const departement = (next.departement ?? initialDepartement).trim();
    const statut = (next.statut ?? initialStatut).trim();
    if (fam) params.set('famille', fam);
    if (query) params.set('q', query);
    if (departement) params.set('departement', departement);
    if (statut && statut !== 'en_cours') params.set('statut', statut);
    const qs = params.toString();
    return qs ? `${aoPathHub()}?${qs}` : aoPathHub();
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const query = String(fd.get('q') || '').trim();
    const fam = String(fd.get('famille') || famille).trim();
    const departement = String(fd.get('departement') || '').trim();
    const statut = String(fd.get('statut') || '').trim();
    if (query) {
      sendGa4Event('recherche_ao', { q: query, page_path: getPagePath() });
    }
    const params = new URLSearchParams();
    if (fam) params.set('famille', fam);
    if (query) params.set('q', query);
    if (departement) params.set('departement', departement);
    if (statut && statut !== 'en_cours') params.set('statut', statut);
    const qs = params.toString();
    // Toujours le hub public (rewrite middleware si query) — pas /filtre.
    router.push(qs ? `${aoPathHub()}?${qs}` : aoPathHub());
  }

  const tabClass = (active: boolean) =>
    [
      'inline-flex flex-1 items-center justify-center gap-2 rounded-ofc-sm px-3 py-2.5 text-sm font-semibold transition-colors sm:flex-none sm:px-4',
      active
        ? 'bg-ofc-accent text-white shadow-ofc-accent'
        : 'bg-white text-ofc-ink-muted ring-1 ring-inset ring-ofc-border hover:bg-ofc-accent-soft hover:text-ofc-ink',
    ].join(' ');

  return (
    <div className="overflow-hidden rounded-ofc-lg border border-ofc-border bg-white shadow-ofc-sm">
      <div className="border-b border-ofc-border bg-ofc-canvas/80 px-3 py-3 sm:px-4">
        <div
          className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center"
          role="tablist"
          aria-label="Famille d'appels d'offres"
        >
          <Link
            href={buildHubQuery({ famille: 'travaux' })}
            className={tabClass(famille === 'travaux')}
            role="tab"
            aria-selected={famille === 'travaux'}
          >
            <HardHat className="h-4 w-4 shrink-0" aria-hidden />
            Travaux BTP
            <span className="hidden font-normal opacity-80 sm:inline">(CPV 45)</span>
          </Link>
          <Link
            href={buildHubQuery({ famille: 'archi_inge' })}
            className={tabClass(famille === 'archi_inge')}
            role="tab"
            aria-selected={famille === 'archi_inge'}
          >
            <Ruler className="h-4 w-4 shrink-0" aria-hidden />
            Architecture &amp; ingénierie
            <span className="hidden font-normal opacity-80 sm:inline">(CPV 71)</span>
          </Link>
          <span className="ml-auto hidden items-center gap-2 px-1 text-xs text-ofc-ink-subtle lg:flex">
            <Link href={aoPathFamille('travaux')} className="hover:text-ofc-accent">
              Page travaux
            </Link>
            <span aria-hidden>·</span>
            <Link href={aoPathFamille('archi_inge')} className="hover:text-ofc-accent">
              Page archi / ingé
            </Link>
          </span>
        </div>
      </div>

      <form onSubmit={onSubmit} className="grid gap-3 p-4 md:grid-cols-12 md:gap-3" role="search">
        <input type="hidden" name="famille" value={famille} />
        <label className="block md:col-span-5">
          <span className="mb-1.5 block text-xs font-semibold text-ofc-ink-muted">Mot-clé</span>
          <span className="relative block">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ofc-ink-subtle"
              aria-hidden
            />
            <input
              name="q"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Ex. VRD, réhabilitation, maître d'œuvre…"
              className={`${fieldClass} pl-9`}
            />
          </span>
        </label>
        <label className="block md:col-span-2">
          <span className="mb-1.5 block text-xs font-semibold text-ofc-ink-muted">Statut</span>
          <select name="statut" defaultValue={initialStatut} className={fieldClass}>
            <option value="en_cours">Avis en cours</option>
            <option value="cloture">Avis clôturés</option>
            <option value="attribue">Avis d&apos;attribution</option>
          </select>
        </label>
        <label className="block md:col-span-3">
          <span className="mb-1.5 block text-xs font-semibold text-ofc-ink-muted">Département</span>
          <select name="departement" defaultValue={initialDepartement} className={fieldClass}>
            <option value="">Toute la France</option>
            {AO_IDF_DEPARTEMENTS.map((code) => (
              <option key={code} value={code}>
                {code} — {AO_IDF_LABELS[code]}
              </option>
            ))}
          </select>
        </label>
        <div className="flex items-end md:col-span-2">
          <button
            type="submit"
            className="inline-flex min-h-11 w-full items-center justify-center rounded-ofc-sm bg-ofc-accent px-4 text-sm font-semibold text-white shadow-ofc-accent transition-colors hover:bg-ofc-accent-hover"
          >
            Rechercher
          </button>
        </div>
      </form>
    </div>
  );
}
