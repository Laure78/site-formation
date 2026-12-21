import Image from 'next/image';
import Link from 'next/link';
import { BadgeCheck } from 'lucide-react';
import { CtaVisio } from '@/components/CtaVisio';
import { PHOTOS } from '@/lib/photos';
import { FC_CTA_PRIMARY, FC_CTA_SECONDARY } from '@/lib/financement-constructys-ui';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import { FINANCEMENT_PAGE_H1 } from '@/lib/financement-constructys-page-config';
import {
  PUBLIC_HERO_ACTIONS,
  PUBLIC_HERO_COPY,
  PUBLIC_HERO_EYEBROW,
  PUBLIC_HERO_GRID,
  PUBLIC_HERO_H1,
  PUBLIC_HERO_IMAGE,
  PUBLIC_HERO_IMAGE_FRAME,
  PUBLIC_HERO_INNER,
  PUBLIC_HERO_LEAD,
  PUBLIC_HERO_MEDIA,
} from '@/lib/public-hero-frame';

const ANCHOR_ETAPES = '#etapes-financement';

export function FinancementConstructysHero() {
  const photo = PHOTOS.financementConstructysHero2026;

  return (
    <PublicHeroFrame labelledBy="financement-hero-title" className="financement-constructys-hero">
      <div className={`${PUBLIC_HERO_INNER} ${PUBLIC_HERO_GRID}`}>
        <div className={PUBLIC_HERO_COPY}>
          <p className={PUBLIC_HERO_EYEBROW}>
            Financement OPCO · Constructys · 2027
          </p>
          <h1 id="financement-hero-title" className={PUBLIC_HERO_H1}>
            <PublicHeroTitleText title={FINANCEMENT_PAGE_H1} />
          </h1>
          <p className={PUBLIC_HERO_LEAD}>
            Conditions, plafonds et démarches pour les entreprises du bâtiment et des travaux
            publics.
          </p>
          <div className={PUBLIC_HERO_ACTIONS}>
            <CtaVisio src="financement-constructys-hero" className={`${FC_CTA_PRIMARY} w-full sm:w-auto`} />
            <Link href={ANCHOR_ETAPES} className={`${FC_CTA_SECONDARY} w-full sm:w-auto`}>
              Voir les démarches
            </Link>
          </div>
        </div>

        <figure className={`financement-constructys-hero__figure ${PUBLIC_HERO_MEDIA}`}>
          <div className={`${PUBLIC_HERO_IMAGE_FRAME} aspect-[4/3] w-full bg-[#EAF3FF]`}>
            <Image
              src={photo.src}
              alt={photo.alt}
              title={photo.title}
              fill
              priority
              className={PUBLIC_HERO_IMAGE}
              sizes="(max-width: 1024px) 90vw, 480px"
              quality={82}
            />
          </div>
          <p
            className="absolute bottom-3 left-3 z-10 flex max-w-[calc(100%-1.5rem)] items-center gap-2 rounded-xl border border-[#D7E5F7] bg-white px-3 py-2 text-xs font-semibold text-[#081943] shadow-md sm:bottom-5 sm:left-5 sm:text-sm"
            role="note"
          >
            <BadgeCheck className="h-5 w-5 shrink-0 text-[#377CF3]" aria-hidden />
            Prise en charge selon éligibilité
          </p>
        </figure>
      </div>
    </PublicHeroFrame>
  );
}

/** CTA conversion bas de page — programme / devis Constructys. */
export function FinancementConstructysCta() {
  return (
    <section
      className="overflow-hidden rounded-2xl bg-[#081943] px-6 py-8 sm:px-10 sm:py-10"
      aria-labelledby="financement-cta-title"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl text-center md:text-left">
          <h2
            id="financement-cta-title"
            className="font-display text-xl font-bold tracking-tight text-white md:text-2xl"
          >
            Préparez votre demande avant le délai de dépôt
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/85 md:text-base">
            Recevez le programme détaillé et le devis nécessaires à votre demande Constructys.
          </p>
        </div>
        <div className="flex shrink-0 justify-center md:justify-end">
          <CtaVisio
            src="financement-constructys-footer"
            variant="primary"
            className={`${FC_CTA_PRIMARY} min-w-[12rem] border-0 bg-white text-[#377CF3] shadow-none hover:bg-white/95`}
          />
        </div>
      </div>
    </section>
  );
}
