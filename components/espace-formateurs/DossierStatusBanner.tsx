import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { LINKS } from '@/lib/internal-links';
import type { DashboardCompleteness } from '@/lib/extranet-formateurs/completeness';

const focusRing =
  'outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#377CF3]';

type Props = {
  completeness: DashboardCompleteness;
  charterAccepted: boolean;
};

/**
 * Une seule action principale à la fois, par urgence :
 * 1) dossier incomplet → compléter
 * 2) charte non acceptée → lire/accepter
 * 3) sinon → pastille « Dossier validé »
 */
export function DossierStatusBanner({ completeness, charterAccepted }: Props) {
  if (completeness.missingCount > 0) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#E5E5E5] bg-white px-4 py-3 shadow-sm">
        <p className="text-sm text-slate-800">
          Votre dossier est complet à{' '}
          <span className="font-semibold text-[#377CF3]">{completeness.percent}&nbsp;%</span>
          {' — '}
          il manque {completeness.missingCount} document
          {completeness.missingCount > 1 ? 's' : ''}
        </p>
        <Link
          href={LINKS.espaceFormateursDocuments}
          className={`inline-flex shrink-0 rounded-lg bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white hover:opacity-95 ${focusRing}`}
        >
          Compléter mon dossier
        </Link>
      </div>
    );
  }

  if (!charterAccepted) {
    return (
      <div className="rounded-[12px] border border-[#E5E5E5] bg-white px-4 py-3 shadow-sm">
        <p className="text-sm text-slate-800">
          Votre dossier documentaire est prêt.{' '}
          <Link
            href={LINKS.espaceFormateursCharte}
            className={`font-semibold text-[#377CF3] underline-offset-2 hover:underline ${focusRing}`}
          >
            Lire et accepter la charte
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E5] bg-white px-3 py-1.5 text-sm text-slate-700 shadow-sm">
      {/* Vert discret uniquement pour l’état « validé » (demande produit). */}
      <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden />
      <span className="font-medium">Dossier validé</span>
    </div>
  );
}
