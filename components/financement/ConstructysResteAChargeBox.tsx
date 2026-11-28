/**
 * Encadré accueil — renvoi vers la page financement (sans chiffres de plafond en dur).
 */

import Link from 'next/link';
import {
  FINANCEMENT_FORMULATION_PRUDENTE,
  FINANCEMENT_PAGE_LINK_LABEL,
} from '@/lib/financement-copy';
import { LINKS } from '@/lib/internal-links';

export function ConstructysResteAChargeBox() {
  return (
    <aside
      className="mt-6 rounded-lg border-l-4 border-[#377CF3] bg-[#F2F2F2] p-4 text-sm leading-relaxed text-slate-800 md:p-5"
      aria-labelledby="constructys-reste-a-charge-titre"
    >
      <h4
        id="constructys-reste-a-charge-titre"
        className="font-display text-base font-semibold text-slate-900"
      >
        Prise en charge partielle — ce qu’il reste à votre charge
      </h4>
      <p className="mt-3 text-sm text-slate-700">{FINANCEMENT_FORMULATION_PRUDENTE}</p>
      <p className="mt-3 text-sm text-slate-700">
        Les barèmes détaillés (plafonds pédagogiques, sessions intra, frais de salaires) et un
        exemple de reste à charge sont sur notre page{' '}
        <Link href={LINKS.financement} className="font-medium text-[#377CF3] hover:underline">
          {FINANCEMENT_PAGE_LINK_LABEL}
        </Link>
        .
      </p>
    </aside>
  );
}
