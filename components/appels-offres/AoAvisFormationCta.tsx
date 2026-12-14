import Link from 'next/link';
import { LINKS } from '@/lib/internal-links';

/** CTA fiche avis → formation IA appels d'offres (4 h). */
export function AoAvisFormationCta() {
  return (
    <div className="mt-8 rounded-2xl border border-[#F2F2F2] bg-[#F2F2F2] p-5 md:p-6">
      <p className="text-sm leading-relaxed text-[#377CF3]/90">
        Préparez votre réponse à cet avis avec ChatGPT ou Claude — présentiel en Île-de-France.
      </p>
      <Link
        href={LINKS.formationAO}
        className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-[8px] bg-[#377CF3] px-5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#2f6ae0] sm:w-auto"
      >
        Analysez ce DCE avec l&apos;IA – formation 4&nbsp;h
      </Link>
    </div>
  );
}
