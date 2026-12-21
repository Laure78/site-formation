import type { ReactNode } from 'react';
import Image from 'next/image';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import {
  PUBLIC_HERO_ACTIONS,
  PUBLIC_HERO_COPY,
  PUBLIC_HERO_GRID,
  PUBLIC_HERO_H1,
  PUBLIC_HERO_IMAGE,
  PUBLIC_HERO_IMAGE_FRAME,
  PUBLIC_HERO_INNER,
  PUBLIC_HERO_MEDIA,
} from '@/lib/public-hero-frame';
import { OFC_SECTION_INNER } from '@/lib/ofc-section-classes';
import './metier-landing.css';

export const METIER_H2 =
  'font-display text-2xl font-bold tracking-tight text-[#0B1220] md:text-[1.75rem]';

export const METIER_H3 = 'font-display text-lg font-semibold text-[#0B1220]';

export const METIER_CARD =
  'rounded-2xl border border-[#DAE3F0] bg-white p-5 shadow-sm md:p-6';

export const METIER_READ = 'max-w-3xl';

type MetierHeroMedia = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type MetierLandingHeroProps = {
  h1Id: string;
  title: string;
  lead: ReactNode;
  eyebrow?: ReactNode;
  meta?: ReactNode;
  actions?: ReactNode;
  media?: MetierHeroMedia;
  children?: ReactNode;
  /** Preuves / encarts sous la grille, sur toute la largeur du hero. */
  footer?: ReactNode;
};

/** Page métier — largeur vitrine, sans le gabarit article `max-w-4xl`. */
export function MetierLandingPage({ children }: { children: ReactNode }) {
  return <div className="ofc-editorial ofc-metier-landing bg-white">{children}</div>;
}

/** Hero compact aligné sur `/cas-clients` : H1, chapô, CTA, visuel existant. */
export function MetierLandingHero({
  h1Id,
  title,
  lead,
  eyebrow,
  meta,
  actions,
  media,
  children,
  footer,
}: MetierLandingHeroProps) {
  return (
    <PublicHeroFrame labelledBy={h1Id} as="header">
      <div className={`${PUBLIC_HERO_INNER} ${media ? PUBLIC_HERO_GRID : ''}`}>
        <div className={PUBLIC_HERO_COPY}>
          {eyebrow}
          <h1 id={h1Id} className={PUBLIC_HERO_H1}>
            <PublicHeroTitleText title={title} />
          </h1>
          {meta}
          <div className="mt-3 max-w-3xl text-base leading-relaxed text-[#475569] md:text-[1.05rem]">
            {lead}
          </div>
          {actions ? <div className={PUBLIC_HERO_ACTIONS}>{actions}</div> : null}
          {children}
        </div>
        {media ? (
          <figure className={PUBLIC_HERO_MEDIA}>
            <div className={`${PUBLIC_HERO_IMAGE_FRAME} aspect-[4/3]`}>
              <Image
                src={media.src}
                alt={media.alt}
                width={media.width}
                height={media.height}
                className={`${PUBLIC_HERO_IMAGE} aspect-[4/3]`}
                sizes="(max-width: 1024px) 92vw, 480px"
                priority
                quality={75}
              />
            </div>
          </figure>
        ) : null}
      </div>
      {footer ? <div className={`${OFC_SECTION_INNER} relative pb-8 md:pb-10`}>{footer}</div> : null}
    </PublicHeroFrame>
  );
}

/** Corps de page : gouttières site + conteneur 80 rem. Le texte long reste en largeur de lecture. */
export function MetierLandingBody({ children }: { children: ReactNode }) {
  return (
    <div className="ofc-px py-8 md:py-10 lg:py-12">
      <div className="ofc-section-inner ofc-metier-body">{children}</div>
    </div>
  );
}
