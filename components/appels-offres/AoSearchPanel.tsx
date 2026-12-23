'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState, type FormEvent } from 'react';
import { HardHat, Ruler, Search, SlidersHorizontal, X } from 'lucide-react';
import { sendGa4Event, getPagePath } from '@/lib/ga4-analytics';
import { aoHubListHref, aoPathFamille, aoPathHub } from '@/lib/ao/routes';
import { AO_IDF_DEPARTEMENTS, AO_IDF_LABELS } from '@/lib/ao/constants';
import {
  AO_METIER_GROUPES,
  AO_METIERS,
  type AoMetierGroupe,
} from '@/lib/ao/metiers';

const fieldClass =
  'w-full rounded-ofc-sm border border-ofc-border-strong bg-white px-3 py-2.5 text-sm text-ofc-ink shadow-sm transition-[border-color,box-shadow] placeholder:text-ofc-ink-subtle focus:border-ofc-accent focus:outline-none focus:ring-2 focus:ring-ofc-accent/20';

type FamilleUi = 'travaux' | 'archi_inge' | 'all';

export function AoSearchPanel({
  initialQ = '',
  initialFamille = 'travaux',
  initialDepartement = '',
  initialDepartements = [],
  initialZone = 'idf',
  initialStatut = 'en_cours',
  initialMetiers = [],
  initialAcheteur = '',
  initialSource = '',
}: {
  initialQ?: string;
  initialFamille?: string;
  initialDepartement?: string;
  initialDepartements?: string[];
  initialZone?: string;
  initialStatut?: string;
  initialMetiers?: string[];
  initialAcheteur?: string;
  initialSource?: string;
}) {
  const router = useRouter();
  const [q, setQ] = useState(initialQ);
  const [advancedOpen, setAdvancedOpen] = useState(
    Boolean(initialAcheteur || initialSource || initialMetiers.length > 1)
  );
  const [metiers, setMetiers] = useState<string[]>(initialMetiers);

  const famille: FamilleUi =
    initialFamille === 'archi_inge'
      ? 'archi_inge'
      : initialFamille === 'all'
        ? 'all'
        : 'travaux';

  const zoneDefault =
    initialZone === 'france' || initialDepartement || initialDepartements.length
      ? initialZone === 'idf'
        ? 'idf'
        : initialDepartement || initialDepartements[0] || 'france'
      : 'idf';

  const metierOptions = useMemo(() => {
    if (famille === 'all') return AO_METIERS;
    return AO_METIERS.filter((m) => m.familles.includes(famille));
  }, [famille]);

  function buildHref(next: {
    famille?: string;
    q?: string;
    zoneOrDept?: string;
    statut?: string;
    metiers?: string[];
    acheteur?: string;
    source?: string;
  }): string {
    const fam = (next.famille ?? famille) as string;
    const query = (next.q ?? q).trim();
    const zoneOrDept = next.zoneOrDept ?? zoneDefault;
    const statut = (next.statut ?? initialStatut).trim();
    const mets = next.metiers ?? metiers;
    const acheteur = (next.acheteur ?? initialAcheteur).trim();
    const source = (next.source ?? initialSource).trim();

    let zone: string | null = null;
    let departement: string | null = null;
    if (zoneOrDept === 'idf') zone = 'idf';
    else if (zoneOrDept === 'france') zone = 'france';
    else if (zoneOrDept) departement = zoneOrDept;

    return aoHubListHref({
      q: query || undefined,
      famille: fam === 'all' ? 'all' : fam,
      zone,
      departement,
      statut,
      metiers: mets,
      acheteur: acheteur || undefined,
      source: source || undefined,
    });
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const query = String(fd.get('q') || '').trim();
    const zoneOrDept = String(fd.get('zone') || '').trim();
    const statut = String(fd.get('statut') || '').trim();
    const acheteur = String(fd.get('acheteur') || '').trim();
    const source = String(fd.get('source') || '').trim();
    if (query) {
      sendGa4Event('recherche_ao', { q: query, page_path: getPagePath() });
    }
    router.push(
      buildHref({
        q: query,
        zoneOrDept,
        statut,
        acheteur,
        source,
        metiers,
      })
    );
  }

  function toggleMetier(id: string) {
    setMetiers((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  const activeChips: { key: string; label: string; href: string }[] = [];
  if (q.trim()) {
    activeChips.push({
      key: 'q',
      label: `« ${q.trim()} »`,
      href: buildHref({ q: '' }),
    });
  }
  if (zoneDefault === 'idf') {
    activeChips.push({
      key: 'zone',
      label: 'Île-de-France',
      href: buildHref({ zoneOrDept: 'france' }),
    });
  } else if (zoneDefault !== 'france' && zoneDefault) {
    activeChips.push({
      key: 'dept',
      label: `Dép. ${zoneDefault}`,
      href: buildHref({ zoneOrDept: 'idf' }),
    });
  }
  for (const id of metiers) {
    const m = AO_METIERS.find((x) => x.id === id);
    if (!m) continue;
    activeChips.push({
      key: `m-${id}`,
      label: m.label,
      href: buildHref({ metiers: metiers.filter((x) => x !== id) }),
    });
  }

  const tabClass = (active: boolean) =>
    [
      'inline-flex flex-1 items-center justify-center gap-2 rounded-ofc-sm px-3 py-2.5 text-sm font-semibold transition-colors sm:flex-none sm:px-4',
      active
        ? 'bg-ofc-accent text-white shadow-ofc-accent'
        : 'bg-white text-ofc-ink-muted ring-1 ring-inset ring-ofc-border hover:bg-ofc-accent-soft hover:text-ofc-ink',
    ].join(' ');

  const groupes = Object.keys(AO_METIER_GROUPES) as AoMetierGroupe[];

  return (
    <div className="overflow-hidden rounded-ofc-lg border border-ofc-border bg-white shadow-ofc-sm">
      <div className="border-b border-ofc-border bg-ofc-canvas/80 px-3 py-3 sm:px-4">
        <nav
          className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center"
          aria-label="Famille d'appels d'offres"
        >
          <Link
            href={buildHref({ famille: 'all' })}
            className={tabClass(famille === 'all')}
            aria-current={famille === 'all' ? 'page' : undefined}
          >
            Tous (BTP)
          </Link>
          <Link
            href={buildHref({ famille: 'travaux' })}
            className={tabClass(famille === 'travaux')}
            aria-current={famille === 'travaux' ? 'page' : undefined}
          >
            <HardHat className="h-4 w-4 shrink-0" aria-hidden />
            Travaux BTP
          </Link>
          <Link
            href={buildHref({ famille: 'archi_inge' })}
            className={tabClass(famille === 'archi_inge')}
            aria-current={famille === 'archi_inge' ? 'page' : undefined}
          >
            <Ruler className="h-4 w-4 shrink-0" aria-hidden />
            Architecture &amp; ingénierie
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
        </nav>
      </div>

      <form onSubmit={onSubmit} className="grid gap-3 p-4 md:grid-cols-12 md:gap-3" role="search">
        <input type="hidden" name="famille" value={famille} />
        <label className="block md:col-span-4">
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
              placeholder="Ex. VRD, étanchéité, maître d'œuvre…"
              className={`${fieldClass} pl-9`}
              autoComplete="off"
            />
          </span>
        </label>
        <label className="block md:col-span-3">
          <span className="mb-1.5 block text-xs font-semibold text-ofc-ink-muted">
            Zone géographique
          </span>
          <select
            name="zone"
            defaultValue={zoneDefault}
            aria-label="Zone géographique"
            className={fieldClass}
          >
            <option value="idf">Île-de-France (8 dép.)</option>
            <option value="france">Toute la France</option>
            {AO_IDF_DEPARTEMENTS.map((code) => (
              <option key={code} value={code}>
                {code} — {AO_IDF_LABELS[code]}
              </option>
            ))}
          </select>
        </label>
        <label className="block md:col-span-2">
          <span className="mb-1.5 block text-xs font-semibold text-ofc-ink-muted">Statut</span>
          <select
            name="statut"
            defaultValue={initialStatut}
            aria-label="Statut des consultations"
            className={fieldClass}
          >
            <option value="en_cours">Consultations ouvertes</option>
            <option value="cloture">Consultations clôturées</option>
            <option value="attribue">Marchés attribués</option>
          </select>
        </label>
        <div className="flex flex-wrap items-end gap-2 md:col-span-3">
          <button
            type="button"
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-ofc-sm border border-ofc-border bg-white px-3 text-sm font-medium text-ofc-ink transition-colors hover:bg-ofc-accent-soft"
            aria-expanded={advancedOpen}
            onClick={() => setAdvancedOpen((v) => !v)}
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden />
            Filtres avancés
          </button>
          <button
            type="submit"
            className="inline-flex min-h-11 flex-1 items-center justify-center rounded-ofc-sm bg-ofc-accent px-4 text-sm font-semibold text-white shadow-ofc-accent transition-colors hover:bg-ofc-accent-hover"
          >
            Rechercher
          </button>
        </div>

        {advancedOpen ? (
          <div className="md:col-span-12 space-y-4 rounded-ofc-sm border border-ofc-border bg-ofc-canvas/60 p-4">
            <div className="grid gap-3 md:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-ofc-ink-muted">
                  Acheteur
                </span>
                <input
                  name="acheteur"
                  defaultValue={initialAcheteur}
                  placeholder="Ex. Ville de Paris, RATP…"
                  className={fieldClass}
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-ofc-ink-muted">
                  Source
                </span>
                <select name="source" defaultValue={initialSource} className={fieldClass}>
                  <option value="">Toutes les sources</option>
                  <option value="boamp">BOAMP</option>
                  <option value="ted">TED</option>
                  <option value="decp">DECP (attributions)</option>
                </select>
              </label>
            </div>

            <fieldset>
              <legend className="text-xs font-semibold text-ofc-ink-muted">
                Métier estimé (plusieurs possibles — OU)
              </legend>
              <p className="mt-1 text-xs text-ofc-ink-subtle">
                Classification indicative OFC à partir des CPV et du texte — pas une catégorie
                officielle de l’acheteur.
              </p>
              <div className="mt-3 space-y-3">
                {groupes.map((g) => {
                  const items = metierOptions.filter((m) => m.groupe === g);
                  if (items.length === 0) return null;
                  return (
                    <div key={g}>
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-ofc-ink-subtle">
                        {AO_METIER_GROUPES[g].label}
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-2">
                        {items.map((m) => {
                          const on = metiers.includes(m.id);
                          return (
                            <button
                              key={m.id}
                              type="button"
                              aria-pressed={on}
                              onClick={() => toggleMetier(m.id)}
                              className={[
                                'rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset transition-colors',
                                on
                                  ? 'bg-ofc-accent text-white ring-ofc-accent'
                                  : 'bg-white text-ofc-ink-muted ring-ofc-border hover:bg-ofc-accent-soft',
                              ].join(' ')}
                            >
                              {m.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </fieldset>
          </div>
        ) : null}
      </form>

      {activeChips.length > 0 ? (
        <div className="flex flex-wrap items-center gap-2 border-t border-ofc-border px-4 py-3">
          <span className="text-xs font-semibold text-ofc-ink-subtle">Filtres actifs</span>
          {activeChips.map((chip) => (
            <Link
              key={chip.key}
              href={chip.href}
              className="inline-flex items-center gap-1 rounded-full bg-ofc-accent-soft px-2.5 py-1 text-xs font-medium text-ofc-ink ring-1 ring-inset ring-ofc-accent/20"
            >
              {chip.label}
              <X className="h-3 w-3" aria-hidden />
              <span className="sr-only">Retirer</span>
            </Link>
          ))}
          <Link href={aoPathHub()} className="ml-auto text-xs font-medium text-ofc-accent hover:underline">
            Réinitialiser
          </Link>
        </div>
      ) : null}
    </div>
  );
}
