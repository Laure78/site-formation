import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { EnBref } from '@/app/components/EnBref';
import { CtaDevis } from '@/components/CtaDevis';
import { CtaVisio } from '@/components/CtaVisio';
import { FormateurPortraitView } from '@/components/formateurs/FormateurPortrait';
import { FormateurProfileBreadcrumb } from '@/components/formateurs/profile/FormateurProfileBreadcrumb';
import { ContentUpdatedLine } from '@/components/seo/ContentUpdatedLine';
import { FORMATEUR_PROFILE_CONTENT_UPDATED_AT } from '@/lib/content-updated-at';
import type { FormateurProfile } from '@/lib/formateurs';
import { formateurPrimarySpecialty } from '@/lib/formateurs';
import { FORMATEUR_PROFILE_HERO_PORTRAIT_FRAME } from '@/components/formateurs/profile/formateur-profile-section-styles';
import { OFC_CTA_PRIMARY, OFC_CTA_SECONDARY, OFC_TYPE_BODY } from '@/lib/ofc-interaction-classes';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import {
  PUBLIC_HERO_ACTIONS,
  PUBLIC_HERO_COPY,
  PUBLIC_HERO_EYEBROW,
  PUBLIC_HERO_GRID,
  PUBLIC_HERO_H1,
  PUBLIC_HERO_INNER,
  PUBLIC_HERO_MEDIA,
} from '@/lib/public-hero-frame';

type Props = {
  formateur: FormateurProfile;
  h1Id: string;
  enBrefId: string;
  enBrefText: string;
  badge: string;
  h1: string;
  tagline: string;
  introParagraphs: readonly string[];
  /** Contenu sous la présentation (ex. bouton LinkedIn Laure). */
  afterPresentation?: ReactNode;
  conversion?: 'organisme' | 'custom';
  visioSrc?: string;
  primaryCta?: { href: string; label: string };
  visioCta?: ReactNode;
};

export function FormateurProfileHeroSection({
  formateur,
  h1Id,
  enBrefId,
  enBrefText,
  badge,
  h1,
  tagline,
  introParagraphs,
  afterPresentation,
  conversion = 'organisme',
  visioSrc = 'formateur-profil-hero',
  primaryCta,
  visioCta,
}: Props) {
  const fullName = `${formateur.prenom} ${formateur.nom}`;
  const specialty = formateurPrimarySpecialty(formateur);
  const portraitAlt =
    formateur.portrait.kind === 'photo'
      ? formateur.portrait.alt
      : `Portrait de ${fullName}, ${specialty}`;

  return (
    <PublicHeroFrame labelledBy={h1Id}>
      <div className={PUBLIC_HERO_INNER}>
        <FormateurProfileBreadcrumb currentName={fullName} />
        <ContentUpdatedLine className="mt-3" date={FORMATEUR_PROFILE_CONTENT_UPDATED_AT} />
        <div className={`mt-6 ${PUBLIC_HERO_GRID}`}>
          <div className={PUBLIC_HERO_COPY}>
            <p className={PUBLIC_HERO_EYEBROW}>
              {badge}
            </p>
            <h1
              id={h1Id}
              className={PUBLIC_HERO_H1}
            >
              {h1}
            </h1>
            <p className="mt-2 text-lg font-semibold text-[#377CF3] text-pretty">{tagline}</p>
            <EnBref
              id={enBrefId}
              text={enBrefText}
              className="!mt-5 !border-[#377CF3]/15 !bg-white/95 !shadow-sm !ring-1 !ring-[#377CF3]/5"
            />
            {introParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className={`${OFC_TYPE_BODY} mt-4 text-ofc-ink-muted`}>
                {paragraph}
              </p>
            ))}
            {afterPresentation ? <div className="mt-5">{afterPresentation}</div> : null}
            <div className={PUBLIC_HERO_ACTIONS}>
              {conversion === 'custom' && primaryCta ? (
                <>
                  <Link
                    href={primaryCta.href}
                    className={`${OFC_CTA_PRIMARY} inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-6 py-2.5 text-base font-semibold`}
                  >
                    {primaryCta.label}
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                  </Link>
                  {visioCta}
                </>
              ) : (
                <>
                  <CtaVisio
                    src={visioSrc}
                    className={`${OFC_CTA_PRIMARY} !inline-flex min-h-11 items-center justify-center rounded-lg px-6 py-2.5 text-base font-semibold`}
                  />
                  <CtaDevis
                    variant="secondary"
                    className={`${OFC_CTA_SECONDARY} !inline-flex min-h-11 items-center justify-center rounded-lg px-6 py-2.5 text-base font-semibold`}
                  />
                </>
              )}
            </div>
          </div>
          <div
            className={`${FORMATEUR_PROFILE_HERO_PORTRAIT_FRAME} ${PUBLIC_HERO_MEDIA} max-w-[260px]`}
          >
            <FormateurPortraitView
              portrait={
                formateur.portrait.kind === 'photo'
                  ? { ...formateur.portrait, alt: portraitAlt }
                  : formateur.portrait
              }
              shape="portrait"
              size="lg"
              priority
              className="w-full"
            />
          </div>
        </div>
      </div>
    </PublicHeroFrame>
  );
}
