import Image from 'next/image';
import { CtaDevis } from '@/components/CtaDevis';
import { CtaVisio } from '@/components/CtaVisio';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import { PublicHeroTitle } from '@/components/layout/PublicHeroTitle';
import { ContentUpdatedLine } from '@/components/seo/ContentUpdatedLine';
import type { ContentUpdatedDate } from '@/lib/content-updated-at';
import {
  PUBLIC_HERO_ACTIONS,
  PUBLIC_HERO_COPY,
  PUBLIC_HERO_EYEBROW,
  PUBLIC_HERO_GRID,
  PUBLIC_HERO_IMAGE,
  PUBLIC_HERO_IMAGE_FRAME,
  PUBLIC_HERO_INNER,
  PUBLIC_HERO_LEAD,
  PUBLIC_HERO_MEDIA,
  PUBLIC_HERO_META,
} from '@/lib/public-hero-frame';
import { PHOTOS } from '@/lib/photos';
import type { GeoLandingProfile } from '@/lib/geo-landing-config';
import { GeoLandingReassurance } from '@/components/formation-geo/GeoLandingReassurance';

type Props = {
  profile: GeoLandingProfile;
  devisHref: string;
  updatedAt: ContentUpdatedDate;
};

export function GeoLandingHero({ profile, devisHref, updatedAt }: Props) {
  const photo = PHOTOS[profile.photoKey];

  return (
    <PublicHeroFrame labelledBy="geo-landing-h1">
      <div className={`${PUBLIC_HERO_INNER} ${PUBLIC_HERO_GRID} lg:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)]`}>
        <div className={`${PUBLIC_HERO_COPY} max-w-xl lg:max-w-none`}>
          <p className={PUBLIC_HERO_EYEBROW}>{profile.eyebrow}</p>
          <PublicHeroTitle id="geo-landing-h1" title={profile.h1} />
          <ContentUpdatedLine date={updatedAt} className={PUBLIC_HERO_META} />
          <p className={PUBLIC_HERO_LEAD}>{profile.lead}</p>
          <p className="mt-3 text-sm font-medium text-[#0B1220]">{profile.presentielNote}</p>
          <div className={PUBLIC_HERO_ACTIONS}>
            <CtaDevis href={devisHref} />
            <CtaVisio src={`${profile.campaign}-hero`} variant="secondary" />
          </div>
        </div>

        <div className={PUBLIC_HERO_MEDIA}>
          <div className={`${PUBLIC_HERO_IMAGE_FRAME} aspect-[4/3]`}>
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              className={PUBLIC_HERO_IMAGE}
              sizes="(max-width: 1024px) 90vw, 480px"
              priority
              fetchPriority="high"
              quality={78}
            />
          </div>
        </div>
      </div>
      <GeoLandingReassurance />
    </PublicHeroFrame>
  );
}
