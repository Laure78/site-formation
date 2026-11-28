'use client';

import Link from 'next/link';
import { Download } from 'lucide-react';
import { trackFileDownload } from '@/lib/ga4-analytics';
import type { SiteGuideEntry, SiteGuideId } from '@/lib/site-config';
import { siteGuidePdfFileName } from '@/lib/schema/guide';

const BTN_CLASS =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-[8px] bg-[#377CF3] px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-[#2f6bd4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]';

type Props = {
  guide: SiteGuideEntry;
  guideId: SiteGuideId;
  /** Libellé du bouton (défaut : téléchargement avec taille PDF). */
  buttonLabel?: string;
  className?: string;
};

export function DownloadButton({ guide, guideId, buttonLabel, className }: Props) {
  const fileName = siteGuidePdfFileName(guide);
  const label = buttonLabel ?? `Télécharger le guide gratuit (PDF, ${guide.pdfSize})`;
  const btnClass = className ? `${BTN_CLASS} ${className}` : BTN_CLASS;

  return (
    <Link
      href={guide.pdfPath}
      download={fileName}
      className={btnClass}
      aria-label={`${label} — ${guide.title}`}
      onClick={() => {
        trackFileDownload({ file_name: fileName, guide: guideId });
      }}
    >
      <Download className="h-5 w-5 shrink-0" aria-hidden />
      {label}
    </Link>
  );
}