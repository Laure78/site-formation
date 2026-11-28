import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { DownloadButton } from '@/components/guides/DownloadButton';
import { GUIDES, formatSiteGuideDateFr } from '@/lib/site-config';
import { LINKS } from '@/lib/internal-links';

const guide = GUIDES.claude;

function editionMonthYear(isoDate: string): string {
  const raw = formatSiteGuideDateFr(isoDate);
  const parts = raw.split(' ');
  if (parts.length >= 3) {
    const month = parts[1];
    const year = parts[2];
    return `${month.charAt(0).toUpperCase()}${month.slice(1)} ${year}`;
  }
  return raw;
}

/** Encart téléchargement hero — même gabarit que le guide conducteur de travaux. */
export function GuideClaudeBtpDownloadCard() {
  const infoLine = `${guide.version} · ${editionMonthYear(guide.datePublished)} · ${guide.pages} pages · PDF ${guide.pdfSize} · Gratuit, sans inscription`;

  return (
    <div
      className="rounded-2xl border-2 border-white/30 bg-white p-6 shadow-xl md:p-8"
      style={{ color: '#1A1A1A' }}
    >
      <p className="font-display text-lg font-bold" style={{ color: '#1A1A1A' }}>
        Télécharger le guide PDF
      </p>
      <p className="mt-1 text-sm text-slate-600">{infoLine}</p>

      <div className="mt-5">
        <DownloadButton
          guide={guide}
          guideId="claude"
          buttonLabel="Télécharger le guide PDF — V9"
          className="w-full rounded-xl border-2 border-[#377CF3] px-5 py-3.5"
        />
      </div>

      <p className="mt-6 border-t border-slate-100 pt-4 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
        Approfondir
      </p>
      <Link
        href={LINKS.formationMaitriserClaudeAiBtp}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#377CF3] transition hover:bg-[#377CF3]/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
      >
        Découvrir la formation Maîtriser Claude pour le BTP
        <ArrowUpRight className="h-5 w-5 shrink-0" strokeWidth={2} aria-hidden />
      </Link>
    </div>
  );
}