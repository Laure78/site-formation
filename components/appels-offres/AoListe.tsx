import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { AoAvisRow } from '@/lib/ao/queries';
import { formatDateFr } from '@/lib/ao/queries';
import { displayAvisTitre } from '@/lib/ao/localized';
import { avisPublicId, aoPathAvis } from '@/lib/ao/routes';
import { resolveLienOfficiel } from '@/lib/ao/lien-officiel';
import { AoAvisOfficielLink } from '@/components/appels-offres/AoAvisOfficielLink';

function statutLabel(statut: string): string {
  if (statut === 'en_cours') return 'En cours';
  if (statut === 'attribue') return 'Attribution';
  if (statut === 'cloture') return 'Clôturé';
  return statut;
}

function statutClass(statut: string): string {
  if (statut === 'en_cours') return 'bg-emerald-50 text-emerald-800 ring-emerald-200/80';
  if (statut === 'attribue') return 'bg-slate-100 text-slate-700 ring-slate-200/80';
  if (statut === 'cloture') return 'bg-amber-50 text-amber-900 ring-amber-200/80';
  return 'bg-slate-100 text-slate-700 ring-slate-200/80';
}

export function AoListe({
  avis,
  emptyLabel = 'Aucun avis pour ces critères pour le moment.',
}: {
  avis: AoAvisRow[];
  emptyLabel?: string;
}) {
  if (avis.length === 0) {
    return <p className="text-sm text-ofc-ink-muted">{emptyLabel}</p>;
  }

  return (
    <ul className="divide-y divide-ofc-border overflow-hidden rounded-2xl border border-ofc-border bg-white shadow-ofc-sm">
      {avis.map((a) => {
        const id = avisPublicId(a);
        const lienOfficiel = resolveLienOfficiel(a);
        return (
          <li key={`${a.source}-${a.id_source}`} className="px-4 py-4 md:px-5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${statutClass(a.statut)}`}
              >
                {statutLabel(a.statut)}
              </span>
              <span className="text-xs font-medium text-ofc-ink-subtle">
                {a.famille === 'travaux' ? 'Travaux' : 'Architecture / ingénierie'}
                {a.departement ? ` · ${a.departement}` : ''}
              </span>
            </div>
            <h3 className="mt-2 text-base font-semibold text-ofc-ink">
              <Link href={aoPathAvis(id)} className="hover:text-ofc-accent">
                {displayAvisTitre(a)}
              </Link>
            </h3>
            {a.acheteur ? (
              <p className="mt-1 text-sm text-ofc-ink-muted">{a.acheteur}</p>
            ) : null}
            <p className="mt-1 text-sm text-ofc-ink-subtle">
              Publié le {formatDateFr(a.date_publication)}
              {a.date_limite ? ` · limite ${formatDateFr(a.date_limite)}` : ''}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Link
                href={aoPathAvis(id)}
                className="inline-flex min-h-8 items-center gap-1 rounded-[8px] bg-[#377CF3] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#2f6bd4]"
              >
                Voir la fiche
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
              {lienOfficiel ? (
                <AoAvisOfficielLink
                  href={lienOfficiel}
                  idSource={a.id_source}
                  variant="compact"
                />
              ) : null}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
