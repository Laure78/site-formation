import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Briefcase,
  FileCheck2,
  MapPin,
  Presentation,
} from 'lucide-react';
import { CtaVisio } from '@/components/CtaVisio';
import { FormateursIaHubClient } from '@/components/formateurs/FormateursIaHubClient';
import { RevealShell } from '@/components/motion/RevealShell';
import type { FormateurProfile } from '@/lib/formateurs';
import { getHubFormationFilterOptions } from '@/lib/formateurs/hub-formation-filter-options';
import {
  FORMATEURS_DIRECTORY_SECTION,
  FORMATEURS_INFO_STRIP,
  FORMATEURS_NAVY_CTA,
  FORMATEURS_PAGE_HERO,
  FORMATEURS_RECRUTEMENT_BAND,
} from '@/lib/formateurs/page-content';
import { LINKS } from '@/lib/internal-links';
import {
  OFC_CTA_PRIMARY,
  OFC_CTA_SECONDARY,
  OFC_TYPE_BODY,
  OFC_TYPE_H2,
  OFC_TYPE_HERO,
} from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER, ofcSectionClasses } from '@/lib/ofc-section-classes';
import { PHOTOS } from '@/lib/photos';

const ACCENT = 'text-[#377CF3]';
const INK = 'text-[#101936]';
const HERO_IMAGE = PHOTOS.formateursPageHero;
const RECRUTEMENT_IMAGE = PHOTOS.recrutementCandidatureFormateur2027;
const ICON_STROKE = 1.875;

const TRUST_ICONS = {
  metier: Briefcase,
  cas: FileCheck2,
  presentiel: Presentation,
  idf: MapPin,
} as const;

function SectionTitleWithRule({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <div className="flex min-w-0 items-center gap-4">
      <h2 id={id} className={`${OFC_TYPE_H2} shrink-0 ${INK}`}>
        {children}
      </h2>
      <div className="h-px min-w-8 flex-1 bg-[#DAE3F0]" aria-hidden />
    </div>
  );
}

export function FormateursHeroSection() {
  const H = FORMATEURS_PAGE_HERO;

  return (
    <section
      className="formateurs-page-hero formateurs-hub-hero relative overflow-x-hidden border-b border-[#DAE3F0]/80 bg-gradient-to-b from-[#F5F9FF] via-white to-white"
      aria-labelledby="formateurs-h1"
    >
      <div className={`${OFC_SECTION_INNER} formateurs-hub-hero__inner px-4 pt-2 sm:px-6 lg:px-8`}>
        <div className="grid min-w-0 gap-10 py-8 lg:grid-cols-2 lg:items-center lg:gap-12 lg:py-12">
          <RevealShell className="min-w-0 order-1" as="div">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#377CF3]">
              Équipe pédagogique · IA BTP
            </p>
            <h1
              id="formateurs-h1"
              className={`formateurs-hub-hero__title mt-3 ${OFC_TYPE_HERO} text-pretty ${INK}`}
            >
              {H.titleBefore}
              <span className={ACCENT}>{H.titleHighlight}</span>
              {H.titleAfter}
            </h1>
            <p
              className={`formateurs-hub-hero__lead mt-4 ${OFC_TYPE_BODY} max-w-xl text-ofc-ink-muted text-pretty`}
            >
              {H.intro}
            </p>
            <div className="mt-5 max-w-xl rounded-xl border border-[#377CF3]/15 bg-white/90 px-4 py-3.5 shadow-sm ring-1 ring-[#377CF3]/5">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#377CF3]">
                En bref
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 text-pretty">
                {H.enBref}
              </p>
            </div>
            <div className="formateurs-hub-hero__actions mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="#formateurs-profiles"
                className={`${OFC_CTA_PRIMARY} inline-flex min-h-11 w-full items-center justify-center gap-2 px-5 py-3 sm:w-auto`}
              >
                Voir l’équipe
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
              </Link>
              <CtaVisio
                src="formateurs-hero"
                variant="secondary"
                className={`${OFC_CTA_SECONDARY} !inline-flex min-h-11 w-full !items-center !justify-center px-5 py-3 sm:w-auto`}
              />
            </div>
            <p className="mt-4">
              <Link
                href={LINKS.formations}
                className="inline-flex min-h-10 items-center text-sm font-semibold text-[#377CF3] underline decoration-[#377CF3]/30 underline-offset-2 hover:decoration-[#377CF3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
              >
                {H.catalogueLinkLabel}
                <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden />
              </Link>
            </p>
          </RevealShell>

          <RevealShell
            className="relative min-w-0 order-2 flex justify-center lg:justify-end"
            delay={60}
            as="figure"
          >
            <div className="relative w-full max-w-[min(100%,32rem)] overflow-hidden rounded-2xl border border-[#DAE3F0] bg-[#F5F9FF] shadow-sm ring-1 ring-[#377CF3]/8 lg:max-w-none">
              <div className="relative aspect-[5/4] w-full sm:aspect-[16/11]">
                <Image
                  src={HERO_IMAGE.src}
                  alt={HERO_IMAGE.alt}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 560px"
                  priority
                />
              </div>
            </div>
          </RevealShell>
        </div>
      </div>
    </section>
  );
}

export function FormateursTrustStripSection() {
  return (
    <section
      className="border-y border-[#377CF3]/10 bg-[#EAF3FF] py-4 md:py-5"
      aria-label="Réassurance — formations métier, cas concrets, présentiel, zones"
    >
      <div className={`${OFC_SECTION_INNER} px-4 sm:px-6 lg:px-8`}>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
          {FORMATEURS_INFO_STRIP.map(({ key, label }) => {
            const Icon = TRUST_ICONS[key];
            return (
              <li key={key} className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#377CF3] shadow-sm ring-1 ring-[#377CF3]/15">
                  <Icon className="h-5 w-5" strokeWidth={ICON_STROKE} aria-hidden />
                </span>
                <p className={`font-display text-sm font-bold ${INK} text-pretty md:text-[0.9375rem]`}>
                  {label}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

type DirectorySectionProps = {
  formateurs: readonly FormateurProfile[];
};

export function FormateursDirectorySection({ formateurs }: DirectorySectionProps) {
  const D = FORMATEURS_DIRECTORY_SECTION;
  const formationOptions = getHubFormationFilterOptions();

  return (
    <section
      className={`${ofcSectionClasses({ tone: 'white', size: 'default', divide: false })} formateurs-hub-profiles-section bg-[#F8FAFC]`}
      aria-labelledby="formateurs-directory-heading"
    >
      <div className={`${OFC_SECTION_INNER} formateurs-hub-profiles-section__inner px-4 sm:px-6 lg:px-8`}>
        <div
          id="formateurs-profiles"
          className="scroll-mt-[calc(var(--site-header-height,4rem)+0.5rem)]"
        />
        <div
          id="notre-equipe"
          className="scroll-mt-[calc(var(--site-header-height,4rem)+0.5rem)]"
        />
        <SectionTitleWithRule id="formateurs-directory-heading">{D.heading}</SectionTitleWithRule>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
          Filtrez par spécialité, niveau ou zone pour identifier le profil adapté à votre équipe.
        </p>
        <FormateursIaHubClient
          formateurs={formateurs}
          formationOptions={formationOptions}
        />
      </div>
    </section>
  );
}

export function FormateursNavyCtaSection() {
  const C = FORMATEURS_NAVY_CTA;

  return (
    <section className="bg-white py-8 md:py-10" aria-labelledby="formateurs-navy-cta">
      <div className={`${OFC_SECTION_INNER} px-4 sm:px-6 lg:px-8`}>
        <div className="relative overflow-hidden rounded-2xl bg-[#377CF3]">
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-25"
            aria-hidden
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120' fill='none'%3E%3Cpath d='M0 60h120M60 0v120' stroke='%23ffffff' stroke-width='0.5'/%3E%3C/svg%3E")`,
            }}
          />
          <div className="relative flex flex-col items-start justify-between gap-6 p-6 md:flex-row md:items-center md:gap-8 md:p-8">
            <div className="min-w-0 max-w-xl space-y-3">
              <h2
                id="formateurs-navy-cta"
                className="font-display text-2xl font-bold text-pretty text-white md:text-3xl"
              >
                {C.heading}
              </h2>
              <Link
                href={LINKS.formations}
                className="inline-flex min-h-10 items-center text-sm font-semibold text-white/90 underline decoration-white/40 underline-offset-2 hover:text-white hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {C.catalogueLinkLabel}
                <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden />
              </Link>
            </div>
            <CtaVisio
              src={C.visioSrc}
              className="inline-flex min-h-11 w-full shrink-0 items-center justify-center rounded-lg bg-white px-6 py-3 text-center text-sm font-semibold text-[#377CF3] shadow-sm hover:bg-white/95 sm:w-auto md:text-base"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function FormateursRecrutementBandSection() {
  const R = FORMATEURS_RECRUTEMENT_BAND;

  return (
    <section
      className="border-t border-[#DAE3F0] bg-white"
      aria-labelledby="formateurs-recrutement-band"
    >
      <div className={`${OFC_SECTION_INNER} px-4 py-12 sm:px-6 md:py-14 lg:px-8`}>
        <div className="grid min-w-0 gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
          <RevealShell
            className="min-w-0 overflow-hidden rounded-2xl border border-[#DAE3F0] bg-[#F5F9FF] shadow-sm"
            as="figure"
          >
            <Image
              src={RECRUTEMENT_IMAGE.src}
              alt={RECRUTEMENT_IMAGE.alt}
              width={RECRUTEMENT_IMAGE.width}
              height={RECRUTEMENT_IMAGE.height}
              className="aspect-[4/3] h-auto w-full object-cover lg:aspect-[3/2]"
              sizes="(max-width: 1024px) 100vw, 480px"
            />
          </RevealShell>

          <RevealShell delay={60} className="min-w-0">
            <div className="h-1 w-12 rounded-full bg-[#377CF3]" aria-hidden />
            <h2
              id="formateurs-recrutement-band"
              className={`${OFC_TYPE_H2} mt-4 ${INK} text-pretty`}
            >
              {R.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">{R.body}</p>
            <Link
              href={LINKS.nousRejoindre}
              className={`${OFC_CTA_PRIMARY} mt-7 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-6 py-2.5 text-base font-semibold sm:w-auto`}
            >
              {R.ctaLabel}
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
            </Link>
          </RevealShell>
        </div>
      </div>
    </section>
  );
}
