'use client';

import Image from 'next/image';
import { Pause, Play } from 'lucide-react';
import { useCallback, useId, useState } from 'react';
import { ExternalLinkAnchor } from '@/components/ExternalLink';
import { clients, type AccueilClientLogo } from '@/data/clients';
import { IMAGE_SIZES } from '@/lib/image-props';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

function LogoTile({
  logo,
  idSuffix = '',
  decorativeDuplicate = false,
}: {
  logo: AccueilClientLogo;
  idSuffix?: string;
  decorativeDuplicate?: boolean;
}) {
  const image = (
    <div
      className="relative h-[1.875rem] w-[7.5rem] shrink-0 md:h-8 md:w-[8.5rem]"
      style={{ position: 'relative', height: 32, width: 120, flexShrink: 0 }}
    >
      <Image
        src={logo.src}
        alt={decorativeDuplicate ? '' : logo.alt}
        title={
          decorativeDuplicate
            ? undefined
            : logo.linkTitle ?? logo.name
        }
        fill
        loading="lazy"
        sizes={IMAGE_SIZES.logoMarquee}
        className="object-contain object-center opacity-90 transition-[filter,opacity] duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
        quality={70}
      />
    </div>
  );

  const tileClass =
    'group flex h-10 shrink-0 items-center justify-center rounded-lg px-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ofc-blue';

  if (decorativeDuplicate || !logo.href) {
    return (
      <div key={`${logo.id}${idSuffix}`} className={tileClass}>
        {image}
      </div>
    );
  }

  return (
    <div
      key={`${logo.id}${idSuffix}`}
      className="flex h-10 shrink-0 items-center justify-center px-5"
    >
      <ExternalLinkAnchor
        href={logo.href}
        title={logo.linkTitle ?? `Site officiel ${logo.name}`}
        className={tileClass}
      >
        {image}
      </ExternalLinkAnchor>
    </div>
  );
}

function LogoRow({
  idSuffix = '',
  decorativeDuplicate = false,
}: {
  idSuffix?: string;
  decorativeDuplicate?: boolean;
}) {
  return (
    <>
      {clients.map((logo) => (
        <LogoTile
          key={`${logo.id}${idSuffix}`}
          logo={logo}
          idSuffix={idSuffix}
          decorativeDuplicate={decorativeDuplicate}
        />
      ))}
    </>
  );
}

type ClientsLogosMarqueeProps = {
  /** Sans wrapper `<section>` — fusion preuve sociale accueil. */
  embedded?: boolean;
  /** Bandeau compact sous le header site. */
  placement?: 'default' | 'header';
};

/**
 * Bandeau logos clients — défilement infini, pause accessible (WCAG 2.2.2).
 * Masqué tant que `data/clients.ts` est vide.
 */
export function ClientsLogosMarquee({
  embedded = false,
  placement = 'default',
}: ClientsLogosMarqueeProps) {
  const headingId = useId();
  const reduceMotion = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);

  const isPaused = paused || hoverPaused || reduceMotion;

  const togglePause = useCallback(() => {
    setPaused((prev) => !prev);
  }, []);

  if (clients.length === 0) {
    return null;
  }

  const isHeader = placement === 'header';

  const track = reduceMotion ? (
    <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-3 py-1">
      {clients.map((logo) => (
        <LogoTile key={logo.id} logo={logo} />
      ))}
    </div>
  ) : (
    <div
      className="flex w-max animate-marquee-scroll will-change-transform"
      data-marquee-track=""
      style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
    >
      <div className="flex items-center">
        <LogoRow idSuffix="-a" />
      </div>
      <div className="flex items-center" aria-hidden>
        <LogoRow idSuffix="-b" decorativeDuplicate />
      </div>
    </div>
  );

  const inner = (
    <div
      className={
        isHeader
          ? 'mx-auto flex max-w-[1360px] flex-col items-stretch gap-2 px-4 py-2.5 sm:flex-row sm:items-center sm:gap-5 sm:px-5 sm:py-3'
          : 'mx-auto flex max-w-6xl flex-col items-stretch gap-4 px-4 py-6 sm:px-8 sm:py-7 md:flex-row md:items-center md:gap-8'
      }
    >
      <div
        className={
          isHeader
            ? 'flex shrink-0 items-center justify-between gap-3 sm:justify-start'
            : 'flex shrink-0 items-center justify-between gap-3 md:flex-col md:items-start md:justify-center'
        }
      >
        <p
          id={headingId}
          className="whitespace-nowrap text-center text-[12px] font-semibold uppercase leading-4 tracking-[0.08em] text-[#0B1220] sm:text-left"
        >
          Ils nous font confiance
        </p>
        {!reduceMotion ? (
          <button
            type="button"
            onClick={togglePause}
            className="inline-flex h-9 min-h-9 items-center gap-1.5 rounded-full bg-ofc-grey px-3 text-xs font-semibold text-[#0B1220] transition-[background-color,transform] hover:bg-[#E8E8E8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ofc-blue"
            aria-pressed={paused}
            aria-label={paused ? 'Reprendre le défilement des logos' : 'Mettre en pause le défilement des logos'}
          >
            {paused ? (
              <Play className="h-3.5 w-3.5" strokeWidth={2.25} aria-hidden />
            ) : (
              <Pause className="h-3.5 w-3.5" strokeWidth={2.25} aria-hidden />
            )}
            {paused ? 'Lecture' : 'Pause'}
          </button>
        ) : null}
      </div>

      <div
        className="clients-logos-marquee relative min-w-0 flex-1 overflow-hidden"
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
        onFocusCapture={() => setHoverPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setHoverPaused(false);
          }
        }}
      >
        {track}
      </div>
    </div>
  );

  if (embedded) {
    return (
      <div className="border-y border-[#E6E5E1] bg-white" aria-labelledby={headingId}>
        {inner}
      </div>
    );
  }

  return (
    <section
      className={
        isHeader
          ? 'border-b border-[#E6E5E1] bg-white'
          : 'scroll-mt-24 border-y border-[#E6E5E1] bg-white'
      }
      aria-labelledby={headingId}
    >
      {inner}
    </section>
  );
}
