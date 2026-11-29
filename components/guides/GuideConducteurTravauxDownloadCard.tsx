import Link from 'next/link';
import { ArrowUpRight, Download } from 'lucide-react';
import { ACCUEIL_MAQUETTE_ICON_STROKE } from '@/components/landing/accueil/accueil-maquette-icons';
import { SKILL_IA_LEAD_MAGNET } from '@/lib/lead-magnet-skill-ia';
import { LINKS } from '@/lib/internal-links';

const BTN_PRIMARY =
  'inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#0755E8] px-5 py-2.5 text-sm font-semibold text-white motion-safe:transition-[transform,background-color] motion-safe:duration-200 motion-safe:hover:-translate-y-px motion-safe:hover:bg-[#0648c7] motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0755E8]';

/** Encart téléchargement hero — design system accueil maquette. */
export function GuideConducteurTravauxDownloadCard() {
  return (
    <div className="rounded-2xl border border-[#DAE3F0] bg-white p-5 shadow-sm md:p-6">
      <p className="font-display text-base font-bold text-[#081A3D]">Télécharger le guide PDF</p>
      <p className="mt-1 text-xs leading-relaxed text-ofc-ink-muted md:text-sm">
        {SKILL_IA_LEAD_MAGNET.downloadInfoLine}
      </p>

      <a
        href={SKILL_IA_LEAD_MAGNET.pdfPublicPath}
        download={SKILL_IA_LEAD_MAGNET.fileName}
        className={`${BTN_PRIMARY} mt-4`}
      >
        <Download className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
        {SKILL_IA_LEAD_MAGNET.downloadButtonLabel}
      </a>

      <p className="mt-5 border-t border-ofc-border/80 pt-4 text-[10px] font-bold uppercase tracking-[0.12em] text-ofc-ink-subtle">
        Approfondir
      </p>
      <Link
        href={LINKS.blogGuideSkillIaConducteurTravaux}
        className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg border border-[#DAE3F0] bg-white px-4 py-2.5 text-sm font-semibold text-[#0755E8] motion-safe:transition-colors motion-safe:hover:bg-[#F5F9FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0755E8]"
      >
        Lire le tutoriel étape par étape sur le blog
        <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
      </Link>
    </div>
  );
}