'use client';

import { Download } from 'lucide-react';
import { GUIDE_IA_BTP } from '@/lib/guide-ia-btp';
import { trackDownloadGuideIaBtp } from '@/lib/ga4-analytics';
import styles from './GuideIaBtpLanding.module.css';

const DEFAULT_LABEL = 'Télécharger le guide gratuit';
const DOWNLOAD_ARIA =
  'Télécharger le guide IA BTP gratuit (PDF, 27 pages, 1,2 Mo)';

type Props = {
  position: 'haut' | 'bas';
  className?: string;
  label?: string;
};

export function GuideIaBtpDownloadButton({
  position,
  className,
  label = DEFAULT_LABEL,
}: Props) {
  const btnClass = className ? `${styles.download} ${className}` : styles.download;

  return (
    <a
      href={GUIDE_IA_BTP.pdfPath}
      download={GUIDE_IA_BTP.downloadFileName}
      target="_blank"
      rel="noopener"
      className={btnClass}
      aria-label={DOWNLOAD_ARIA}
      onClick={() => {
        trackDownloadGuideIaBtp(position);
      }}
    >
      <Download className="h-5 w-5 shrink-0" aria-hidden />
      {label}
    </a>
  );
}
