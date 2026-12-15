import Image from 'next/image';
import { GuideIaBtpDownloadButton } from '@/components/guides/GuideIaBtpDownloadButton';
import { GUIDE_IA_BTP } from '@/lib/guide-ia-btp';

type Props = {
  position: 'haut' | 'bas';
  className?: string;
  /** Affiche la vignette couverture (bloc haut). */
  showCover?: boolean;
};

export function GuideIaBtpDownloadBlock({
  position,
  className = '',
  showCover = true,
}: Props) {
  return (
    <section
      className={`rounded-2xl border border-slate-200 bg-[#F2F2F2] p-6 md:flex md:items-center md:gap-8 ${className}`.trim()}
      aria-labelledby={`guide-ia-btp-download-${position}`}
    >
      {showCover ? (
        <div className="relative mx-auto w-full max-w-[220px] shrink-0 overflow-hidden rounded-lg shadow-md md:mx-0">
          <Image
            src={GUIDE_IA_BTP.coverPath}
            alt={GUIDE_IA_BTP.coverAlt}
            width={GUIDE_IA_BTP.coverWidth}
            height={GUIDE_IA_BTP.coverHeight}
            className="h-auto w-full"
            sizes="220px"
            priority={position === 'haut'}
          />
        </div>
      ) : null}
      <div className={`min-w-0 flex-1 ${showCover ? 'mt-6 md:mt-0' : ''}`.trim()}>
        <h2
          id={`guide-ia-btp-download-${position}`}
          className="font-display text-xl font-bold text-slate-900"
        >
          Le guide pratique « L&apos;intelligence artificielle dans le BTP »
        </h2>
        <p className="mt-2 text-sm text-slate-700">
          {GUIDE_IA_BTP.pages} pages · {GUIDE_IA_BTP.casPratiques} cas pratiques ·{' '}
          {GUIDE_IA_BTP.consignes} consignes prêtes à copier · {GUIDE_IA_BTP.tutoriels}{' '}
          tutoriels pas à pas · FAQ
        </p>
        <div className="mt-5">
          <GuideIaBtpDownloadButton position={position} />
        </div>
        <p className="mt-3 text-sm text-slate-600">
          Gratuit, sans inscription · {GUIDE_IA_BTP.pdfSizeLabel} · {GUIDE_IA_BTP.editionLabel}
        </p>
      </div>
    </section>
  );
}
