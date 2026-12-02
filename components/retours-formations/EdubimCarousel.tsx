'use client';

import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Maximize2, X } from 'lucide-react';
import { ACCUEIL_MAQUETTE_ICON_STROKE } from '@/components/landing/accueil/accueil-maquette-icons';
import {
  EDUBIM_CARROUSEL_SLIDES,
} from '@/lib/retours-formations-edubim-content';
import { EDUBIM_2026_ASSETS } from '@/lib/retours-formations';

const SLIDE_BASE = '/images/retours-formations/edubim-2026/carrousel';

function slideSrc(index: number): string {
  return `${SLIDE_BASE}/slide-${String(index + 1).padStart(2, '0')}.webp`;
}

export function EdubimCarousel() {
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const total = EDUBIM_CARROUSEL_SLIDES.length;

  const go = useCallback(
    (next: number) => {
      setIndex((next + total) % total);
    },
    [total],
  );

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') go(index - 1);
      if (e.key === 'ArrowRight') go(index + 1);
      if (e.key === 'Escape') setLightbox(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, index, lightbox]);

  const alt = `${EDUBIM_CARROUSEL_SLIDES[index]} — slide ${index + 1} sur ${total}, carrousel atelier EduBIM 2026`;

  return (
    <div className="mx-auto max-w-4xl">
      <div className="overflow-hidden rounded-2xl border border-[#DAE3F0] bg-white shadow-sm">
        <div className="relative aspect-[16/10] w-full bg-[#F8FAFC]">
          <Image
            src={slideSrc(index)}
            alt={alt}
            fill
            className="object-contain p-2 sm:p-4"
            sizes="(max-width: 768px) 100vw, 896px"
            priority={index === 0}
            loading={index === 0 ? undefined : 'lazy'}
          />
          <button
            type="button"
            className="absolute left-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#DAE3F0] bg-white/95 text-[#377CF3] shadow-sm hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
            onClick={() => go(index - 1)}
            aria-label="Slide précédente"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
          </button>
          <button
            type="button"
            className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#DAE3F0] bg-white/95 text-[#377CF3] shadow-sm hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
            onClick={() => go(index + 1)}
            aria-label="Slide suivante"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
          </button>
          <button
            type="button"
            className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-lg border border-[#DAE3F0] bg-white/95 text-[#377CF3] shadow-sm hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
            onClick={() => setLightbox(true)}
            aria-label="Agrandir la slide"
          >
            <Maximize2 className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
          </button>
        </div>
        <CarouselFooter index={index} total={total} go={go} />
      </div>

      <p className="mt-3 text-center text-sm font-medium text-ofc-ink-muted" aria-live="polite">
        {EDUBIM_CARROUSEL_SLIDES[index]}
      </p>

      <div className="mt-4 flex justify-center">
        <a
          href={EDUBIM_2026_ASSETS.carrouselPdf.href}
          download={EDUBIM_2026_ASSETS.carrouselPdf.fileName}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#377CF3] bg-white px-5 py-2.5 text-sm font-semibold text-[#377CF3] hover:bg-[#EFF6FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
        >
          <Download className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
          Télécharger le carrousel PDF — 10 slides
        </a>
      </div>

      {lightbox ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#081A3D]/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Carrousel en plein écran"
        >
          <button
            type="button"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#081A3D]"
            onClick={() => setLightbox(false)}
            aria-label="Fermer"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
          <div className="relative h-[min(85vh,720px)] w-full max-w-5xl">
            <Image
              src={slideSrc(index)}
              alt={alt}
              fill
              className="object-contain"
              sizes="100vw"
              priority
            />
          </div>
          <button
            type="button"
            className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#377CF3]"
            onClick={() => go(index - 1)}
            aria-label="Slide précédente"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden />
          </button>
          <button
            type="button"
            className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#377CF3]"
            onClick={() => go(index + 1)}
            aria-label="Slide suivante"
          >
            <ChevronRight className="h-6 w-6" aria-hidden />
          </button>
        </div>
      ) : null}
    </div>
  );
}

function CarouselFooter({
  index,
  total,
  go,
}: {
  index: number;
  total: number;
  go: (n: number) => void;
}) {
  return (
  <div className="border-t border-[#DAE3F0] bg-[#F8FAFC] px-3 py-3 sm:px-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-medium text-ofc-ink-muted">
          {index + 1} / {total}
        </p>
        <div
          className="flex max-w-full gap-1.5 overflow-x-auto pb-1 [scrollbar-width:thin]"
          role="tablist"
          aria-label="Miniatures du carrousel"
        >
          {Array.from({ length: total }, (_, i) => (
            <button
              key={EDUBIM_CARROUSEL_SLIDES[i]}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Slide ${i + 1} : ${EDUBIM_CARROUSEL_SLIDES[i]}`}
              onClick={() => go(i)}
              className={`relative h-12 w-[4.5rem] shrink-0 overflow-hidden rounded-md border-2 ${
                i === index ? 'border-[#377CF3]' : 'border-transparent opacity-80 hover:opacity-100'
              }`}
            >
              <Image
                src={slideSrc(i)}
                alt=""
                fill
                className="object-cover"
                sizes="72px"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}