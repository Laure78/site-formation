import Link from 'next/link';
import { FormateurPortraitView } from '@/components/formateurs/FormateurPortrait';
import { getFormateurBySlug } from '@/lib/formateurs';
import { NIV10_FORMATEUR } from '@/lib/formation-niv10';
import { OFC_CTA_SECONDARY } from '@/lib/ofc-interaction-classes';

export function Niv10FormateurSection() {
  const formateur = getFormateurBySlug('christophe-d');
  return (
    <section
      id="formateur"
      className="scroll-mt-24"
      aria-labelledby="niv10-formateur-title"
    >
      <h2 id="niv10-formateur-title" className="ofc-type-h2 text-[#101936]">
        {NIV10_FORMATEUR.title}
      </h2>
      <div className="mt-6 grid items-start gap-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-[minmax(0,7rem)_minmax(0,1fr)] md:p-6">
        {formateur ? (
          <div className="mx-auto sm:mx-0">
            <FormateurPortraitView portrait={formateur.portrait} size="md" />
          </div>
        ) : null}
        <div className="min-w-0">
          <p className="font-display text-lg font-semibold text-[#101936]">{NIV10_FORMATEUR.nom}</p>
          <p className="mt-1 text-sm font-medium text-[#377CF3]">{NIV10_FORMATEUR.fonction}</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 md:text-base">
            {NIV10_FORMATEUR.presentation}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">{NIV10_FORMATEUR.note}</p>
          <p className="mt-5">
            <Link
              href={NIV10_FORMATEUR.href}
              className={`${OFC_CTA_SECONDARY} inline-flex min-h-11 items-center justify-center px-5 py-2.5 text-sm`}
            >
              {NIV10_FORMATEUR.cta}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
