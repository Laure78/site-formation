import Link from 'next/link';
import { FileSearch, RotateCcw } from 'lucide-react';
import type { AoAvisRow } from '@/lib/ao/queries';
import { formatDateFr } from '@/lib/ao/queries';
import { avisPublicId, aoPathAvis, aoPathHub } from '@/lib/ao/routes';
import { AoAvisOfficielLink } from '@/components/appels-offres/AoAvisOfficielLink';

function sourceLabel(source: string): string {
  if (source === 'boamp') return 'BOAMP';
  if (source === 'ted') return 'TED';
  if (source === 'decp') return 'DECP';
  return source;
}

export function AoResultsTable({
  avis,
  resetHref = aoPathHub(),
}: {
  avis: AoAvisRow[];
  resetHref?: string;
}) {
  if (avis.length === 0) {
    return (
      <div className="flex flex-col items-center px-4 py-14 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EEF4FF] text-[#377CF3]">
          <FileSearch className="h-8 w-8" aria-hidden />
        </span>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600">
          Aucun avis disponible pour ces critères. Modifiez vos filtres ou élargissez votre
          recherche.
        </p>
        <Link
          href={resetHref}
          className="mt-5 inline-flex items-center gap-2 rounded-[8px] border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:border-[#377CF3]/40"
        >
          <RotateCcw className="h-4 w-4" aria-hidden />
          Réinitialiser les filtres
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-left text-sm">
        <thead>
          <tr className="bg-[#EEF4FF] text-slate-800">
            <th className="px-4 py-3 font-semibold">Objet du marché</th>
            <th className="px-3 py-3 font-semibold">Département</th>
            <th className="px-3 py-3 font-semibold">Date limite</th>
            <th className="px-3 py-3 font-semibold">Source</th>
            <th className="px-3 py-3 font-semibold">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {avis.map((a) => {
            const id = avisPublicId(a);
            return (
              <tr key={`${a.source}-${a.id_source}`} className="bg-white hover:bg-slate-50/80">
                <td className="max-w-md px-4 py-3">
                  <Link
                    href={aoPathAvis(id)}
                    className="font-medium text-slate-900 hover:text-[#377CF3]"
                  >
                    {a.titre}
                  </Link>
                  {a.acheteur ? (
                    <p className="mt-0.5 text-xs text-slate-500">{a.acheteur}</p>
                  ) : null}
                </td>
                <td className="whitespace-nowrap px-3 py-3 text-slate-600">
                  {a.departement || '—'}
                </td>
                <td className="whitespace-nowrap px-3 py-3 text-slate-600">
                  {a.date_limite ? formatDateFr(a.date_limite) : '—'}
                </td>
                <td className="whitespace-nowrap px-3 py-3">
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                    {sourceLabel(a.source)}
                  </span>
                </td>
                <td className="whitespace-nowrap px-3 py-3">
                  <div className="flex flex-col gap-1 text-xs">
                    <Link href={aoPathAvis(id)} className="font-medium text-[#377CF3] hover:underline">
                      Fiche
                    </Link>
                    {a.lien_officiel ? (
                      <AoAvisOfficielLink href={a.lien_officiel} idSource={a.id_source} />
                    ) : null}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
