import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { ACCUEIL_MAQUETTE_ICON_STROKE } from '@/components/landing/accueil/accueil-maquette-icons';

type FigurePhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type Props = {
  avant: FigurePhoto;
  apres: FigurePhoto;
  avantCaption?: string;
  apresCaption?: string;
};

/** Bloc avant / après visuel — maquette guides ChatGPT (et Claude si mêmes visuels). */
export function GuideBtpAvantApresFigures({ avant, apres, avantCaption, apresCaption }: Props) {
  return (
    <div className="mt-4 grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-stretch">
      <figure className="guide-avant-apres-panel relative overflow-hidden rounded-2xl border border-[#DAE3F0] bg-white shadow-sm">
        <span className="absolute left-3 top-3 z-10 rounded-full bg-[#6B7280] px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
          Avant
        </span>
        <div className="relative flex min-h-[9rem] w-full items-center justify-center bg-[#F8FAFC] p-3 sm:min-h-[11rem]">
          <Image
            src={avant.src}
            alt={avant.alt}
            width={avant.width}
            height={avant.height}
            className="h-auto max-h-40 w-full max-w-full object-contain"
            sizes="(max-width: 768px) 100vw, 50vw"
            loading="lazy"
            quality={85}
          />
        </div>
        {avantCaption ? (
          <figcaption className="border-t border-[#DAE3F0] px-4 py-3 text-xs leading-relaxed text-ofc-ink-muted">
            {avantCaption}
          </figcaption>
        ) : null}
      </figure>

      <div className="flex items-center justify-center py-1 md:py-0">
        <ArrowRight
          className="h-8 w-8 rotate-90 text-[#377CF3] md:rotate-0"
          strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE}
          aria-hidden
        />
      </div>

      <figure className="guide-avant-apres-panel guide-avant-apres-panel--after relative overflow-hidden rounded-2xl border border-[#377CF3]/35 bg-white shadow-sm ring-1 ring-[#377CF3]/15">
        <span className="absolute left-3 top-3 z-10 rounded-full bg-[#377CF3] px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
          Après
        </span>
        <div className="relative flex min-h-[9rem] w-full items-center justify-center bg-[#F8FAFC] p-3 sm:min-h-[11rem]">
          <Image
            src={apres.src}
            alt={apres.alt}
            width={apres.width}
            height={apres.height}
            className="h-auto max-h-40 w-full max-w-full object-contain"
            sizes="(max-width: 768px) 100vw, 50vw"
            loading="lazy"
            quality={85}
          />
        </div>
        {apresCaption ? (
          <figcaption className="border-t border-[#377CF3]/20 px-4 py-3 text-xs leading-relaxed text-ofc-ink-muted">
            {apresCaption}
          </figcaption>
        ) : null}
      </figure>
    </div>
  );
}