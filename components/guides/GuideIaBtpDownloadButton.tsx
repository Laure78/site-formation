'use client';

import { Download } from 'lucide-react';
import { GUIDE_IA_BTP } from '@/lib/guide-ia-btp';
import { trackDownloadGuideIaBtp } from '@/lib/ga4-analytics';

const BTN_CLASS =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-[8px] bg-[#377CF3] px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-[#2f6bd4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]';

type Props = {
  position: 'haut' | 'bas';
  className?: string;
};

export function GuideIaBtpDownloadButton({ position, className }: Props) {
  const label = `Télécharger le guide gratuit (PDF, ${GUIDE_IA_BTP.pages} pages)`;
  const btnClass = className ? `${BTN_CLASS} ${className}` : BTN_CLASS;

  return (
    <a
      href={GUIDE_IA_BTP.pdfPath}
      download={GUIDE_IA_BTP.downloadFileName}
      target="_blank"
      rel="noopener"
      className={btnClass}
      aria-label={label}
      onClick={() => {
        trackDownloadGuideIaBtp(position);
      }}
    >
      <Download className="h-5 w-5 shrink-0" aria-hidden />
      {label}
    </a>
  );
}
