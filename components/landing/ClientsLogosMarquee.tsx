'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ExternalLinkAnchor } from '@/components/ExternalLink';
import { CLIENT_LOGOS_MARQUEE } from '@/lib/client-logos';

function LogoTile({
  logo,
  idSuffix = '',
  decorativeDuplicate = false,
}: {
  logo: (typeof CLIENT_LOGOS_MARQUEE)[number];
  idSuffix?: string;
  decorativeDuplicate?: boolean;
}) {
  const image = (
    <div className="relative h-[1.875rem] w-[7.5rem] shrink-0 md:h-8 md:w-[8.5rem]">
      <Image
        src={logo.src}
        alt={decorativeDuplicate ? '' : logo.alt}
        title={
          decorativeDuplicate
            ? undefined
            : logo.linkTitle ?? (logo.caption ? `${logo.name} — ${logo.caption}` : logo.name)
        }
        fill
        loading="lazy"
        sizes="(max-width: 768px) 120px, 136px"
        className="object-contain object-center opacity-90 transition group-hover:opacity-100"
        quality={70}
      />
    </div>
  );

  return (
    <div
      key={`${logo.id}${idSuffix}`}
      className="flex h-10 shrink-0 items-center justify-center px-7"
    >
      {decorativeDuplicate ? (
        image
      ) : (
        <ExternalLinkAnchor
          href={logo.href}
          title={logo.linkTitle ?? `Site officiel ${logo.name}`}
          className="group flex items-center justify-center rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
        >
          {image}
        </ExternalLinkAnchor>
      )}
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
      {CLIENT_LOGOS_MARQUEE.map((logo) => (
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
};

/**
 * Bandeau preuve sociale type iavenir :
 * libellé fixe à gauche + logos en défilement infini à droite.
 */
export function ClientsLogosMarquee({ embedded = false }: ClientsLogosMarqueeProps) {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(mq.matches);
    const handler = () => setReduceMotion(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const inner = (
    <div className="mx-auto flex max-w-6xl flex-col items-stretch gap-4 px-4 py-6 sm:px-8 sm:py-7 md:flex-row md:items-center md:gap-10">
      <p
        id="clients-logos-heading"
        className="shrink-0 whitespace-nowrap text-center font-mono text-[0.7rem] font-medium uppercase leading-4 tracking-[0.08em] text-slate-500 md:text-left md:text-xs"
      >
        Ils nous font confiance
      </p>

      <div className="clients-logos-marquee relative min-w-0 flex-1 overflow-hidden">
        {reduceMotion ? (
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-3 py-1">
            {CLIENT_LOGOS_MARQUEE.map((logo) => (
              <LogoTile key={logo.id} logo={logo} />
            ))}
          </div>
        ) : (
          <div className="flex w-max animate-marquee-scroll will-change-transform">
            <div className="flex items-center">
              <LogoRow idSuffix="-a" />
            </div>
            <div className="flex items-center" aria-hidden>
              <LogoRow idSuffix="-b" decorativeDuplicate />
            </div>
          </div>
        )}
      </div>
    </div>
  );

  if (embedded) {
    return (
      <div
        className="border-y border-[#E6E5E1] bg-white"
        aria-labelledby="clients-logos-heading"
      >
        {inner}
      </div>
    );
  }

  return (
    <section
      className="scroll-mt-24 border-y border-[#E6E5E1] bg-white"
      aria-labelledby="clients-logos-heading"
    >
      {inner}
    </section>
  );
}
