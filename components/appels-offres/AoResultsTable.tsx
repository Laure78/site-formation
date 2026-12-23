import Link from 'next/link';
import { ArrowUpRight, FileSearch, RotateCcw } from 'lucide-react';
import type { AoAvisRow } from '@/lib/ao/queries';
import { formatDateFr } from '@/lib/ao/queries';
import {
  aoDateColumnLabel,
  aoDateForList,
  aoSourceLabel,
  aoStatutBadgeClass,
  aoStatutLabel,
} from '@/lib/ao/display';
import { displayAvisTitre } from '@/lib/ao/localized';
import { avisPublicId, aoPathAvis, aoPathHub } from '@/lib/ao/routes';
import { resolveLienOfficiel } from '@/lib/ao/lien-officiel';
import { AoAvisOfficielLink } from '@/components/appels-offres/AoAvisOfficielLink';
import { AoUrgenceBadge } from '@/components/appels-offres/AoUrgenceBadge';

function StatutBadge({ statut }: { statut: string }) {
  return (
    <span
      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${aoStatutBadgeClass(statut)}`}
    >
      {aoStatutLabel(statut)}
    </span>
  );
}

function SourceBadge({ source }: { source: string }) {
  return (
    <span className="inline-flex rounded-full bg-ofc-canvas px-2 py-0.5 text-xs font-medium text-ofc-ink-muted ring-1 ring-inset ring-ofc-border">
      {aoSourceLabel(source)}
    </span>
  );
}

function SourcesBadges({
  source,
  sourcesLiees,
}: {
  source: string;
  sourcesLiees?: string[];
}) {
  const extras = (sourcesLiees || []).filter((s) => s !== source);
  return (
    <>
      <SourceBadge source={source} />
      {extras.map((s) => (
        <span
          key={s}
          className="inline-flex rounded-full bg-ofc-canvas px-2 py-0.5 text-xs font-medium text-ofc-ink-subtle ring-1 ring-inset ring-ofc-border"
        >
          aussi {aoSourceLabel(s)}
        </span>
      ))}
    </>
  );
}

export function AoResultsTable({
  avis,
  resetHref = aoPathHub(),
}: {
  avis: AoAvisRow[];
  resetHref?: string;
}) {
  const dominantStatut = avis[0]?.statut;
  const dateLabel = aoDateColumnLabel(dominantStatut);

  if (avis.length === 0) {
    return (
      <div className="flex flex-col items-center px-4 py-16 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ofc-accent-soft text-ofc-accent">
          <FileSearch className="h-7 w-7" aria-hidden />
        </span>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-ofc-ink-muted">
          Aucun avis disponible pour ces critères. Modifiez vos filtres ou élargissez votre
          recherche.
        </p>
        <Link
          href={resetHref}
          className="mt-5 inline-flex items-center gap-2 rounded-ofc-sm border border-ofc-border bg-white px-4 py-2.5 text-sm font-medium text-ofc-ink transition-colors hover:border-ofc-accent/40 hover:bg-ofc-accent-soft"
        >
          <RotateCcw className="h-4 w-4" aria-hidden />
          Réinitialiser les filtres
        </Link>
      </div>
    );
  }

  return (
    <>
      {/* Mobile / tablette : cartes (évite overflow horizontal du tableau à 768px) */}
      <ul className="divide-y divide-ofc-border lg:hidden">
        {avis.map((a) => {
          const id = avisPublicId(a);
          const titre = displayAvisTitre(a);
          const lienOfficiel = resolveLienOfficiel(a);
          const dateValue = aoDateForList(a);
          return (
            <li key={`${a.source}-${a.id_source}`} className="px-4 py-4">
              <div className="flex flex-wrap items-center gap-2">
                <StatutBadge statut={a.statut} />
                <SourcesBadges source={a.source} sourcesLiees={a.sources_liees} />
                {a.statut === 'en_cours' ? (
                  <AoUrgenceBadge dateLimite={a.date_limite} />
                ) : null}
                {a.departement ? (
                  <span className="text-xs font-medium text-ofc-ink-subtle">
                    Dép. {a.departement}
                  </span>
                ) : null}
              </div>
              <Link
                href={aoPathAvis(id)}
                className="mt-2 block font-medium leading-snug text-ofc-ink hover:text-ofc-accent"
              >
                {titre}
              </Link>
              {a.acheteur ? (
                <p className="mt-1 text-xs text-ofc-ink-subtle">{a.acheteur}</p>
              ) : null}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-ofc-ink-muted">
                  {a.statut === 'attribue' ? 'Notification : ' : 'Limite : '}
                  <span className="font-medium text-ofc-ink">
                    {dateValue
                      ? formatDateFr(dateValue)
                      : a.statut === 'attribue'
                        ? '—'
                        : 'Échéance inconnue'}
                  </span>
                </p>
                <div className="flex flex-wrap items-center gap-2">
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
              </div>
            </li>
          );
        })}
      </ul>

      {/* Desktop large : tableau compact */}
      <div className="hidden max-w-full overflow-x-auto lg:block">
        <table className="w-full min-w-[640px] max-w-full table-fixed text-left text-sm">
          <thead>
            <tr className="border-b border-ofc-border bg-ofc-accent-soft/70 text-ofc-ink">
              <th className="px-4 py-3.5 font-semibold">Objet du marché</th>
              <th className="px-3 py-3.5 font-semibold">Statut</th>
              <th className="px-3 py-3.5 font-semibold">Dép.</th>
              <th className="px-3 py-3.5 font-semibold">{dateLabel}</th>
              <th className="px-3 py-3.5 font-semibold">Source</th>
              <th className="px-3 py-3.5 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ofc-border">
            {avis.map((a) => {
              const id = avisPublicId(a);
              const titre = displayAvisTitre(a);
              const lienOfficiel = resolveLienOfficiel(a);
              const dateValue = aoDateForList(a);
              return (
                <tr
                  key={`${a.source}-${a.id_source}`}
                  className="bg-white transition-colors hover:bg-ofc-accent-soft/40"
                >
                  <td className="px-4 py-3.5">
                    <Link
                      href={aoPathAvis(id)}
                      className="line-clamp-2 font-medium text-ofc-ink hover:text-ofc-accent"
                    >
                      {titre}
                    </Link>
                    {a.acheteur ? (
                      <p className="mt-0.5 text-xs text-ofc-ink-subtle">{a.acheteur}</p>
                    ) : null}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3.5">
                    <StatutBadge statut={a.statut} />
                  </td>
                  <td className="whitespace-nowrap px-3 py-3.5 tabular-nums text-ofc-ink-muted">
                    {a.departement || '—'}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3.5 text-ofc-ink-muted">
                    <span className="inline-flex items-center gap-1.5">
                      {dateValue
                        ? formatDateFr(dateValue)
                        : a.statut === 'attribue'
                          ? '—'
                          : 'Échéance inconnue'}
                      {a.statut === 'en_cours' ? (
                        <AoUrgenceBadge dateLimite={a.date_limite} />
                      ) : null}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-3 py-3.5">
                    <div className="flex flex-col items-start gap-1">
                      <SourcesBadges source={a.source} sourcesLiees={a.sources_liees} />
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-3.5">
                    <div className="flex flex-col items-start gap-1.5">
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
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
