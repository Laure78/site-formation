import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';
import { RessourcesHubSearchField } from '@/components/ressources/RessourcesHubSearchField';
import { RessourcesHubSearchLoupe } from '@/components/ressources/RessourcesHubSearchLoupe';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import { RESSOURCES_HUB_HERO_PHOTO } from '@/lib/ressources-hub-photos';
import { RESSOURCES_HUB_H1, RESSOURCES_HUB_INTRO } from '@/lib/ressources-catalog';
import { OFC_CTA_PRIMARY, OFC_CTA_SECONDARY } from '@/lib/ofc-interaction-classes';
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

/** Hero hub ressources — deux colonnes, cadre graphique `/cas-clients`. */
export function RessourcesHubHero() {
  const photo = RESSOURCES_HUB_HERO_PHOTO;

  return (
    <PublicHeroFrame labelledBy="ressources-hero-title" className="ressources-hub-hero">
      <div className={`${PUBLIC_HERO_INNER} ${PUBLIC_HERO_GRID}`}>
        <div className={PUBLIC_HERO_COPY}>
          <p className={PUBLIC_HERO_EYEBROW}>Ressources gratuites · IA BTP</p>
          <h1 id="ressources-hero-title" className={PUBLIC_HERO_H1}>
              <PublicHeroTitleText title={RESSOURCES_HUB_H1} />
            </h1>
          <p className={PUBLIC_HERO_LEAD}>{RESSOURCES_HUB_INTRO}</p>
          <div className="mt-6 flex items-start gap-2">
            <div className="min-w-0 flex-1">
              <RessourcesHubSearchField variant="hero" />
            </div>
            <RessourcesHubSearchLoupe className="mt-0.5 hidden sm:inline-flex" />
          </div>
          <p className="mt-2 text-xs text-slate-500">
            Filtre guides PDF et tutoriels en direct — tapez un mot-clé métier ou livrable.
          </p>
          <div className={PUBLIC_HERO_ACTIONS}>
            <Link
              href="#guides-pdf"
              className={`${OFC_CTA_PRIMARY} inline-flex min-h-11 w-full items-center justify-center gap-2 px-5 py-3 sm:w-auto`}
            >
              Explorer les ressources
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
            </Link>
            <Link
              href="#bibliotheque-ressources"
              className={`${OFC_CTA_SECONDARY} inline-flex min-h-11 w-full items-center justify-center gap-2 px-5 py-3 sm:w-auto`}
            >
              <Play className="h-4 w-4 shrink-0" aria-hidden />
              Voir les tutoriels
            </Link>
          </div>
        </div>

        <div className={PUBLIC_HERO_MEDIA}>
          <figure className={`${PUBLIC_HERO_IMAGE_FRAME} aspect-[16/10] w-full`}>
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              className={PUBLIC_HERO_IMAGE}
              sizes="(max-width: 1024px) 90vw, 480px"
              priority
            />
          </figure>
        </div>
      </div>
    </PublicHeroFrame>
  );
}
