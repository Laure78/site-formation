import { GuideIaBtpDownloadButton } from '@/components/guides/GuideIaBtpDownloadButton';
import { GUIDE_IA_BTP } from '@/lib/guide-ia-btp';

type Props = {
  position: 'haut' | 'bas';
  className?: string;
  showCover?: boolean;
};

export function GuideIaBtpDownloadBlock({
  position,
  className = '',
}: Props) {
  return (
    <section
      className={`rounded-2xl border border-[#DAE3F0] bg-[#F7F9FC] p-6 md:flex md:items-center md:justify-between md:gap-8 ${className}`.trim()}
      aria-labelledby={`guide-ia-btp-download-${position}`}
    >
      <div className="min-w-0 flex-1">
        <h2
          id={`guide-ia-btp-download-${position}`}
          className="font-display text-xl font-bold text-[#0B1220] md:text-2xl"
        >
          Le guide IA BTP à portée de main
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#42526B] md:text-base">
          {GUIDE_IA_BTP.pages} pages · {GUIDE_IA_BTP.casPratiques} cas pratiques ·{' '}
          {GUIDE_IA_BTP.consignes} prompts ChatGPT et Claude · {GUIDE_IA_BTP.tutoriels}{' '}
          tutoriels. PDF · {GUIDE_IA_BTP.pdfSizeLabel} · Sans inscription.
        </p>
        <p className="mt-2 text-sm text-[#42526B]">
          Le PDF s’ouvre dans un nouvel onglet ou se télécharge, selon le navigateur.
        </p>
      </div>
      <div className="mt-5 shrink-0 md:mt-0">
        <GuideIaBtpDownloadButton
          position={position}
          className="w-full md:w-auto"
          label="Télécharger le guide gratuit"
        />
      </div>
    </section>
  );
}
