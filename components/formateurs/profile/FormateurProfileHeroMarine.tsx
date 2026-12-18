import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { CtaDevis } from '@/components/CtaDevis';
import { CtaVisio } from '@/components/CtaVisio';
import { FormateurPortraitView } from '@/components/formateurs/FormateurPortrait';
import { FormateurProfileBreadcrumb } from '@/components/formateurs/profile/FormateurProfileBreadcrumb';
import { ContentUpdatedLine } from '@/components/seo/ContentUpdatedLine';
import type { FormateurProfile } from '@/lib/formateurs';
import { formateurPrimarySpecialty } from '@/lib/formateurs';
import { OFC_CTA_GHOST_ON_ACCENT, OFC_CTA_ON_ACCENT } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER } from '@/lib/ofc-section-classes';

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
        className={`${OFC_CTA_ON_ACCENT} !inline-flex min-h-11 items-center justify-center gap-2 rounded-lg !bg-white px-6 py-2.5 text-base font-semibold !text-[#081A3D] hover:!bg-[#F5F9FF]`}
      >
        Organiser une formation
        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
      </Link>
    ) : primaryCta === 'devis' ? (
      <CtaDevis
        className={`${OFC_CTA_ON_ACCENT} !inline-flex min-h-11 items-center justify-center rounded-lg !bg-white px-6 py-2.5 text-base font-semibold !text-[#081A3D] hover:!bg-[#F5F9FF]`}
      />
    ) : (
      <CtaVisio
        src={visioSrc}
        className={`${OFC_CTA_ON_ACCENT} !inline-flex min-h-11 items-center justify-center rounded-lg !bg-white px-6 py-2.5 text-base font-semibold !text-[#081A3D] hover:!bg-[#F5F9FF]`}
      />
    );

  return (
    <section
      className="relative overflow-hidden bg-[#081A3D] text-white"
      aria-labelledby={h1Id}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        aria-hidden
        style={{
          backgroundImage:
            'radial-gradient(ellipse 80% 60% at 70% 20%, #377CF3 0%, transparent 55%)',
        }}
      />
      <div className={`${OFC_SECTION_INNER} relative max-w-6xl py-8 md:py-12`}>
        <FormateurProfileBreadcrumb currentName={displayName} tone="onDark" />
        <ContentUpdatedLine className="mt-3 !text-white/55" date={contentUpdatedAt} />

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,300px)] lg:items-start lg:gap-14">
          <div className="order-2 min-w-0 lg:order-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9EC0FF]">
              {badge}
            </p>
            <h1
              id={h1Id}
              className="mt-3 font-display text-3xl font-bold leading-tight text-pretty sm:text-4xl md:text-[2.75rem]"
            >
              {displayName}
            </h1>
            <p className="mt-3 text-lg font-semibold text-[#B8D0FF] text-pretty">{subtitle}</p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 md:text-[1.0625rem]">
              {lead}
            </p>
            {afterPresentation ? <div className="mt-5">{afterPresentation}</div> : null}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {primary}
              <a
                href={secondaryFormationsHref}
                className={`${OFC_CTA_GHOST_ON_ACCENT} inline-flex min-h-11 items-center justify-center rounded-lg border border-white/70 bg-transparent px-6 py-2.5 text-base font-semibold text-white hover:bg-white/10`}
              >
                {secondaryFormationsLabel}
              </a>
            </div>
          </div>

          <div className="order-1 mx-auto w-full max-w-[280px] lg:order-2 lg:mx-0">
            <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-white p-1.5 shadow-lg">
              <FormateurPortraitView
                portrait={
                  formateur.portrait.kind === 'photo'
                    ? { ...formateur.portrait, alt: portraitAlt }
                    : formateur.portrait
                }
                shape="portrait"
                size="lg"
                priority
                className="w-full rounded-xl"
              />
              {portraitBadge ? (
                <span className="absolute bottom-3 right-3 rounded-md bg-[#377CF3] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-sm">
                  {portraitBadge}
                </span>
              ) : null}
              {portraitCaption ? (
                <div className="px-2 pt-3 pb-2 text-center">
                  <p className="font-display text-sm font-bold text-[#081A3D]">
                    {portraitCaption.role}
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-slate-600">
                    {portraitCaption.detail}
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
