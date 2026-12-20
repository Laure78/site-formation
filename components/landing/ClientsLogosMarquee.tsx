'use client';

import Image from 'next/image';
import { useId, useState } from 'react';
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
  const isLinkedInLearning = logo.id === 'linkedin-learning';
  const isEstp = logo.id === 'estp';
  const logoHeight = isLinkedInLearning ? 40 : isEstp ? 46 : 36;
  const logoWidth = isLinkedInLearning ? 188 : isEstp ? 76 : 144;
  const image = (
    <div
      className="relative shrink-0"
      style={{
        position: 'relative',
        height: logoHeight,
        width: logoWidth,
        flexShrink: 0,
      }}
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
        sizes={isLinkedInLearning ? '188px' : isEstp ? '76px' : IMAGE_SIZES.logoMarquee}
        className="object-contain object-center opacity-90 transition-[filter,opacity] duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
        quality={70}
      />
    </div>
  );

  const tileClass =
    'group flex h-12 shrink-0 items-center justify-center rounded-lg px-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ofc-blue';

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
      className="flex h-12 shrink-0 items-center justify-center px-5"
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
  /** Bandeau compact sous le header site, sous le hero, ou dans le bloc preuves. */
  placement?: 'default' | 'header' | 'hero' | 'block';
};

/**
 * Bandeau logos clients — défilement infini.
 * Le survol et le focus mettent le défilement en pause ; `prefers-reduced-motion` le coupe.
 * Masqué tant que `data/clients.ts` est vide.
 */
export function ClientsLogosMarquee({
  embedded = false,
  placement = 'default',
}: ClientsLogosMarqueeProps) {
  const headingId = useId();
  const reduceMotion = usePrefersReducedMotion();
  const [hoverPaused, setHoverPaused] = useState(false);

  const isPaused = hoverPaused || reduceMotion;

  if (clients.length === 0) {
    return null;
  }

  const isCompact = placement === 'header' || placement === 'hero' || placement === 'block';
  const isBlock = placement === 'block';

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
        isBlock
          ? 'flex flex-col items-stretch gap-2 px-4 py-3 sm:flex-row sm:items-center sm:gap-5 sm:px-5 sm:py-3.5'
          : isCompact
            ? 'mx-auto flex max-w-[1360px] flex-col items-stretch gap-2 px-4 py-3 sm:flex-row sm:items-center sm:gap-5 sm:px-5 sm:py-3.5'
            : 'mx-auto flex max-w-6xl flex-col items-stretch gap-4 px-4 py-6 sm:px-8 sm:py-7 md:flex-row md:items-center md:gap-8'
      }
    >
      <p
        id={headingId}
        className="shrink-0 whitespace-nowrap text-center text-[12px] font-semibold uppercase leading-4 tracking-[0.08em] text-[#0B1220] sm:text-left"
      >
        Ils nous font confiance
      </p>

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

  if (embedded || isBlock) {
    return (
      <div
        className={
          isBlock
            ? 'border-t border-[#d5deea] bg-white'
            : 'border-y border-[#E6E5E1] bg-white'
        }
        aria-labelledby={headingId}
      >
        {inner}
      </div>
    );
  }

  return (
    <section
      className={
        placement === 'header'
          ? 'border-b border-[#E6E5E1] bg-white'
          : placement === 'hero'
            ? 'border-y border-[#E6E5E1] bg-white'
            : 'scroll-mt-24 border-y border-[#E6E5E1] bg-white'
      }
      aria-labelledby={headingId}
    >
      {inner}
    </section>
  );
}
