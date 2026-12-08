import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { FormateursIaHubClient } from '@/components/formateurs/FormateursIaHubClient';
import { RevealShell } from '@/components/motion/RevealShell';
import type { FormateurProfile } from '@/lib/formateurs';
import { formateurHubCardExpertise } from '@/lib/formateurs/formateur-hub-card-specialty';
import { getHubFormationFilterOptions } from '@/lib/formateurs/hub-formation-filter-options';
import { formateurPublicProfileHref } from '@/lib/formateurs/formateur-profile-href';
import {
  FORMATEURS_DIRECTORY_SECTION,
  FORMATEURS_LAURE_FORMATRICE_BAND,
  FORMATEURS_NAVY_CTA,
  FORMATEURS_PAGE_HERO,
  FORMATEURS_RECRUTEMENT_BAND,
  FORMATEURS_TEAM_EXPERTS_BAND,
} from '@/lib/formateurs/page-content';
import { buildPrendreRdvHref } from '@/lib/prendre-rdv-href';
import { LINKS } from '@/lib/internal-links';
import {
  OFC_CTA_PRIMARY,
  OFC_TYPE_BODY,
  OFC_TYPE_H2,
  OFC_TYPE_HERO,
} from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER, ofcSectionClasses } from '@/lib/ofc-section-classes';
import { PHOTOS } from '@/lib/photos';

const ACCENT = 'text-[#377CF3]';
const INK = 'text-[#101936]';
const ORANGE_BAR = 'bg-[#F59E0B]';
const HERO_IMAGE = PHOTOS.formateursPageHero;
const RECRUTEMENT_IMAGE = PHOTOS.recrutementCandidatureFormateur2027;

function SectionTitleWithRule({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <div className="flex min-w-0 items-center gap-4">
      <h2 id={id} className={`${OFC_TYPE_H2} shrink-0 ${INK}`}>
        {children}
      </h2>
      <div className="h-px min-w-8 flex-1 bg-slate-200" aria-hidden />
    </div>
  );
}

export function FormateursHeroSection() {
  const H = FORMATEURS_PAGE_HERO;

  return (
    <section
      className={`${ofcSectionClasses({ tone: 'white', size: 'compact', mesh: false })} formateurs-page-hero formateurs-hub-hero overflow-x-hidden`}
      aria-labelledby="formateurs-h1"
    >
      <div className={`${OFC_SECTION_INNER} formateurs-hub-hero__inner`}>
        <div className="grid min-w-0 gap-8 lg:grid-cols-2 lg:items-center lg:gap-6 xl:gap-10">
          <RevealShell className="min-w-0 order-1" as="div">
            <h1
              id="formateurs-h1"
              className={`formateurs-hub-hero__title ${OFC_TYPE_HERO} text-pretty ${INK}`}
            >
              {H.titleBefore}
              <span className={ACCENT}>{H.titleHighlight}</span>
              {H.titleAfter}
            </h1>
            <p
              className={`formateurs-hub-hero__lead ${OFC_TYPE_BODY} max-w-xl text-ofc-ink-muted text-pretty`}
            >
              {H.intro}
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 text-pretty">
              {H.enBref}
            </p>
            <p className="mt-5">
              <Link
                href={LINKS.formations}
                className="inline-flex min-h-11 items-center text-sm font-semibold text-[#377CF3] underline decoration-[#377CF3]/30 underline-offset-2 hover:decoration-[#377CF3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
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
            <Image
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              width={HERO_IMAGE.width}
              height={HERO_IMAGE.height}
              className="formateurs-maquette-hero-image h-auto w-full max-w-[min(100%,36rem)] object-contain object-center lg:max-w-none lg:object-right"
              sizes="(max-width: 1024px) 100vw, 560px"
              priority
            />
          </RevealShell>
        </div>
      </div>
    </section>
  );
}

type DirectorySectionProps = {
  formateurs: readonly FormateurProfile[];
};

export function FormateursLaureFormatriceBand() {
  const L = FORMATEURS_LAURE_FORMATRICE_BAND;

  return (
    <section
      className="border-b border-[#377CF3]/15 bg-[#EAF3FF]"
      aria-labelledby="formateurs-laure-formatrice-heading"
    >
      <div className={`${OFC_SECTION_INNER} py-6 sm:py-7`}>
        <div className="border-l-4 border-[#377CF3] pl-4 sm:pl-5">
          <h2
            id="formateurs-laure-formatrice-heading"
            className="text-xs font-bold uppercase leading-snug tracking-[0.06em] text-[#377CF3] sm:text-[0.8125rem]"
          >
            {L.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-[0.9375rem]">
            <Link
              href={L.profileHref}
              className="font-bold text-[#101936] underline decoration-transparent hover:decoration-[#377CF3]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
            >
              {L.nameDisplay}
            </Link>
            {L.bodyAfterName}
          </p>
        </div>
      </div>
    </section>
  );
}

export function FormateursTeamExpertsBand({
  formateurs,
}: {
  formateurs: readonly FormateurProfile[];
}) {
  const B = FORMATEURS_TEAM_EXPERTS_BAND;
  const intervenants = formateurs.filter((f) => f.id !== 'laure-olivie');

  return (
    <section
      className="border-b border-[#377CF3]/15 bg-[#EAF3FF]"
      aria-labelledby="formateurs-team-experts-heading"
    >
      <div className={`${OFC_SECTION_INNER} py-6 sm:py-7`}>
        <div className="border-l-4 border-[#377CF3] pl-4 sm:pl-5">
          <h2
            id="formateurs-team-experts-heading"
            className="text-xs font-bold uppercase leading-snug tracking-[0.06em] text-[#377CF3] sm:text-[0.8125rem]"
          >
            {B.heading}
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#101936]">
            {intervenants.map((f) => {
              const href = formateurPublicProfileHref(f);
              const { savoirFaire, casUsage } = formateurHubCardExpertise(f);
              const nomAffiche = `${f.prenom} ${f.nom.toLocaleUpperCase('fr-FR')}`;
              return (
                <li key={f.id} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm bg-[#377CF3]" aria-hidden />
                  <span className="min-w-0 text-pretty">
                    <Link
                      href={href}
                      className="font-bold text-[#101936] underline decoration-transparent hover:decoration-[#377CF3]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
                    >
                      {nomAffiche}
                    </Link>
                    <span className="font-normal text-slate-700">
                      {' '}
                      — {savoirFaire}
                      {casUsage ? ` — ${casUsage}` : ''}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="mt-5 text-sm text-slate-700">
            {B.profilesCtaLabel}{' '}
            <Link
              href={B.profilesCtaHref}
              className="font-semibold text-[#377CF3] underline decoration-[#377CF3]/35 underline-offset-2 hover:decoration-[#377CF3]"
            >
              laureolivie.fr/formateurs
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export function FormateursDirectorySection({ formateurs }: DirectorySectionProps) {
  const D = FORMATEURS_DIRECTORY_SECTION;
  const formationOptions = getHubFormationFilterOptions();

  return (
    <section
      className={`${ofcSectionClasses({ tone: 'white', size: 'compact', divide: true })} formateurs-hub-profiles-section`}
      aria-labelledby="formateurs-directory-heading"
    >
      <div className={`${OFC_SECTION_INNER} formateurs-hub-profiles-section__inner`}>
        <div
          id="formateurs-profiles"
          className="scroll-mt-[calc(var(--site-header-height,4rem)+0.5rem)]"
        />
        <div
          id="notre-equipe"
          className="scroll-mt-[calc(var(--site-header-height,4rem)+0.5rem)]"
        />
        <SectionTitleWithRule id="formateurs-directory-heading">{D.heading}</SectionTitleWithRule>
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
  const rdvHref = buildPrendreRdvHref(C.visioSrc);

  return (
    <section
      className="relative overflow-hidden bg-[#101936] py-10 md:py-12"
      aria-labelledby="formateurs-navy-cta"
    >
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-20"
        aria-hidden
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120' fill='none'%3E%3Cpath d='M0 60h120M60 0v120' stroke='%23ffffff' stroke-width='0.5'/%3E%3C/svg%3E")`,
        }}
      />
      <div className={`${OFC_SECTION_INNER} relative`}>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center md:gap-8">
          <div className="min-w-0 space-y-3">
            <h2
              id="formateurs-navy-cta"
              className="font-display text-2xl font-bold text-pretty text-white md:text-3xl"
            >
              {C.heading}
            </h2>
            <Link
              href={LINKS.formations}
              className="inline-flex min-h-11 items-center text-sm font-semibold text-white/90 underline decoration-white/35 underline-offset-2 hover:text-white hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {C.catalogueLinkLabel}
            </Link>
          </div>
          <Link
            href={rdvHref}
            className="inline-flex min-h-11 w-full shrink-0 items-center justify-center rounded-lg bg-white px-6 py-3 text-center text-base font-semibold text-[#101936] shadow-sm motion-safe:transition-colors motion-safe:hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
          >
            {C.buttonLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}

export function FormateursRecrutementBandSection() {
  const R = FORMATEURS_RECRUTEMENT_BAND;

  return (
    <section
      className="border-t border-slate-200/80 bg-[#F8FAFC]"
      aria-labelledby="formateurs-recrutement-band"
    >
      <div className={`${OFC_SECTION_INNER} py-10 md:py-12`}>
        <div className="grid min-w-0 gap-8 lg:grid-cols-2 lg:items-center lg:gap-10">
          <RevealShell className="min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 shadow-md" as="figure">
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
            <div className={`h-1 w-10 rounded-full ${ORANGE_BAR}`} aria-hidden />
            <h2
              id="formateurs-recrutement-band"
              className={`${OFC_TYPE_H2} mt-3 ${INK} text-pretty`}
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