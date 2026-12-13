import Link from 'next/link';
import type { AoAvisRow } from '@/lib/ao/queries';
import { formatDateFr } from '@/lib/ao/queries';
import { displayAvisTitre } from '@/lib/ao/localized';
import { avisPublicId, aoPathAvis } from '@/lib/ao/routes';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { AoAvisOfficielLink } from '@/components/appels-offres/AoAvisOfficielLink';

export function AoListe({
  avis,
  emptyLabel = 'Aucun avis pour ces critères pour le moment.',
}: {
  avis: AoAvisRow[];
  emptyLabel?: string;
}) {
  if (avis.length === 0) {
    return <p className="text-sm text-slate-600">{emptyLabel}</p>;
  }

  return (
    <ul className="divide-y divide-slate-200 border-y border-slate-200">
      {avis.map((a) => {
        const id = avisPublicId(a);
        return (
          <li key={`${a.source}-${a.id_source}`} className="py-4">
            <p className="text-xs font-medium uppercase tracking-wide text-[#377CF3]">
              {a.famille === 'travaux' ? 'Travaux' : 'Architecture / ingénierie'}
              {a.departement ? ` · ${a.departement}` : ''}
              {a.statut === 'en_cours'
                ? ' · en cours'
                : a.statut === 'attribue'
                  ? ' · attribution'
                  : a.statut === 'cloture'
                    ? ' · clôturé'
                    : ` · ${a.statut}`}
            </p>
            <h3 className="mt-1 text-base font-semibold text-slate-900">
              <Link href={aoPathAvis(id)} className="hover:text-[#377CF3]">
                {displayAvisTitre(a)}
              </Link>
            </h3>
            {a.acheteur ? (
              <p className="mt-1 text-sm text-slate-600">Acheteur : {a.acheteur}</p>
            ) : null}
            <p className="mt-1 text-sm text-slate-500">
              Publié le {formatDateFr(a.date_publication)}
              {a.date_limite ? ` · limite ${formatDateFr(a.date_limite)}` : ''}
            </p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              <Link href={aoPathAvis(id)} className={OFC_LINK}>
                Voir la fiche
              </Link>
              {a.lien_officiel ? (
                <AoAvisOfficielLink href={a.lien_officiel} idSource={a.id_source} />
              ) : null}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
