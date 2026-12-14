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
import { OFC_SECTION_INNER } from '@/lib/ofc-section-classes';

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
    <section
      className="relative overflow-hidden border-b border-[#DAE3F0]/80 bg-gradient-to-b from-[#F5F9FF] via-white to-white"
      aria-labelledby={h1Id}
    >
      <div className={`${OFC_SECTION_INNER} relative max-w-6xl px-4 py-8 sm:px-6 md:py-10 lg:px-8`}>
        <FormateurProfileBreadcrumb currentName={fullName} />
        <ContentUpdatedLine className="mt-3" date={FORMATEUR_PROFILE_CONTENT_UPDATED_AT} />
        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,280px)] lg:items-start lg:gap-12">
          <div className="min-w-0 order-2 lg:order-1">
            <p className="inline-flex rounded-full bg-[#EAF3FF] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#377CF3] ring-1 ring-[#377CF3]/15">
              {badge}
            </p>
            <h1
              id={h1Id}
              className="mt-3 font-display text-3xl font-bold leading-tight text-[#101936] text-pretty sm:text-4xl"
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
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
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
            className={`${FORMATEUR_PROFILE_HERO_PORTRAIT_FRAME} order-1 mx-auto w-full max-w-[260px] lg:order-2 lg:mx-0`}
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
    </section>
  );
}
