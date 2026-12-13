import Link from 'next/link';
import { BriefcaseBusiness } from 'lucide-react';
import { QualiopiBadge } from '@/components/QualiopiLogo';
import { FINANCEMENT_FORMULATION_PRUDENTE } from '@/lib/financement-copy';
import { LINKS } from '@/lib/internal-links';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER } from '@/lib/ofc-section-classes';

export function FormateurProfileTrustBanner() {
  return (
    <section
      className="border-y border-[#377CF3]/10 bg-[#F5F9FF] py-8 sm:py-10"
      aria-label="Certification organisme et financement"
    >
      <div className={`${OFC_SECTION_INNER} max-w-6xl px-4 sm:px-6 lg:px-8`}>
        <ul className="grid gap-6 rounded-2xl border border-[#DAE3F0] bg-white p-5 shadow-sm sm:grid-cols-2 sm:items-center sm:gap-8 sm:p-6">
          <li className="flex flex-col items-center gap-3 text-center sm:flex-row sm:text-left">
            <QualiopiBadge size="default" className="w-full max-w-[11rem] shrink-0" />
            <p className="text-sm font-semibold leading-snug text-[#101936]">
              Organisme de formation certifié Qualiopi
            </p>
          </li>
          <li className="flex flex-col items-center gap-3 text-center sm:flex-row sm:gap-4 sm:text-left">
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EAF3FF] text-[#377CF3] ring-1 ring-[#377CF3]/15"
              aria-hidden
            >
              <BriefcaseBusiness className="h-6 w-6" strokeWidth={1.875} />
            </span>
            <p className="text-sm leading-snug text-slate-700">
              <Link href={LINKS.financement} className={`${OFC_LINK} font-semibold text-[#101936]`}>
                {FINANCEMENT_FORMULATION_PRUDENTE}
              </Link>
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
