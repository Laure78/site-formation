import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { CtaDevis } from '@/components/CtaDevis';
import { CtaVisio } from '@/components/CtaVisio';
import { FormateurPortraitView } from '@/components/formateurs/FormateurPortrait';
import { FormateurProfileBreadcrumb } from '@/components/formateurs/profile/FormateurProfileBreadcrumb';
import { ContentUpdatedLine } from '@/components/seo/ContentUpdatedLine';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import type { FormateurProfile } from '@/lib/formateurs';
import { formateurPrimarySpecialty } from '@/lib/formateurs';
import { OFC_CTA_PRIMARY, OFC_CTA_SECONDARY } from '@/lib/ofc-interaction-classes';
import {
  PUBLIC_HERO_ACTIONS,
  PUBLIC_HERO_COPY,
  PUBLIC_HERO_EYEBROW,
  PUBLIC_HERO_GRID,
  PUBLIC_HERO_H1,
  PUBLIC_HERO_IMAGE_FRAME,
  PUBLIC_HERO_INNER,
  PUBLIC_HERO_LEAD,
  PUBLIC_HERO_MEDIA,
} from '@/lib/public-hero-frame';
import { FORMATEUR_PROFILE_HERO_PORTRAIT_FRAME } from '@/components/formateurs/profile/formateur-profile-section-styles';

type Props = {
  formateur: FormateurProfile;
  h1Id: string;
  displayName: string;
  badge: string;
  subtitle: string;
  lead: string;
  contentUpdatedAt: string;
  portraitBadge?: string;
  portraitCaption?: { role: string; detail: string };
  primaryCta: 'visio' | 'devis' | 'organiser';
  organiserHref?: string;
  secondaryFormationsHref: string;
  secondaryFormationsLabel?: string;
  visioSrc: string;
  afterPresentation?: ReactNode;
};

export function FormateurProfileHeroMarine({
  formateur,
  h1Id,
  displayName,
  badge,
  subtitle,
  lead,
  contentUpdatedAt,
  portraitBadge,
  portraitCaption,
  primaryCta,
  organiserHref,
  secondaryFormationsHref,
  secondaryFormationsLabel = 'Découvrir ses formations',
  visioSrc,
  afterPresentation,
}: Props) {
  const specialty = formateurPrimarySpecialty(formateur);
  const portraitAlt =
    formateur.portrait.kind === 'photo'
      ? formateur.portrait.alt
      : `Portrait de ${displayName}, ${specialty}`;

  const primary =
    primaryCta === 'organiser' && organiserHref ? (
      <Link
        href={organiserHref}
        data-cta="devis"
        className={`${OFC_CTA_PRIMARY} !inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-6 py-2.5 text-base font-semibold`}
      >
        Organiser une formation
        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
      </Link>
    ) : primaryCta === 'devis' ? (
      <CtaDevis
        className={`${OFC_CTA_PRIMARY} !inline-flex min-h-11 items-center justify-center rounded-lg px-6 py-2.5 text-base font-semibold`}
      />
    ) : (
      <CtaVisio
        src={visioSrc}
        className={`${OFC_CTA_PRIMARY} !inline-flex min-h-11 items-center justify-center rounded-lg px-6 py-2.5 text-base font-semibold`}
      />
    );

  return (
    <PublicHeroFrame labelledBy={h1Id}>
      <div className={PUBLIC_HERO_INNER}>
        <FormateurProfileBreadcrumb currentName={displayName} />
        <ContentUpdatedLine className="mt-3" date={contentUpdatedAt} />

        <div className={`mt-6 ${PUBLIC_HERO_GRID}`}>
          <div className={PUBLIC_HERO_COPY}>
            <p className={PUBLIC_HERO_EYEBROW}>{badge}</p>
            <h1 id={h1Id} className={PUBLIC_HERO_H1}>
              {displayName}
            </h1>
            <p className="mt-3 text-lg font-semibold text-[#377CF3] text-pretty">{subtitle}</p>
            <p className={PUBLIC_HERO_LEAD}>{lead}</p>
            {afterPresentation ? <div className="mt-5">{afterPresentation}</div> : null}
            <div className={PUBLIC_HERO_ACTIONS}>
              {primary}
              <a
                href={secondaryFormationsHref}
                className={`${OFC_CTA_SECONDARY} inline-flex min-h-11 items-center justify-center rounded-lg px-6 py-2.5 text-base font-semibold`}
              >
                {secondaryFormationsLabel}
              </a>
            </div>
          </div>

          <div className={`${PUBLIC_HERO_MEDIA} max-w-[280px]`}>
            <div className={`${FORMATEUR_PROFILE_HERO_PORTRAIT_FRAME} ${PUBLIC_HERO_IMAGE_FRAME} bg-white p-1.5`}>
              <FormateurPortraitView
                portrait={
                  formateur.portrait.kind === 'photo'
                    ? { ...formateur.portrait, alt: portraitAlt }
                    : formateur.portrait
                }
                shape="portrait"
                size="lg"
                priority
                className="w-full rounded-[10px]"
              />
              {portraitBadge ? (
                <span className="absolute bottom-3 right-3 rounded-md bg-[#377CF3] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-sm">
                  {portraitBadge}
                </span>
              ) : null}
              {portraitCaption ? (
                <div className="px-2 pt-3 pb-2 text-center">
                  <p className="font-display text-sm font-bold text-[#0B1220]">
                    {portraitCaption.role}
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-[#475569]">
                    {portraitCaption.detail}
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </PublicHeroFrame>
  );
}
