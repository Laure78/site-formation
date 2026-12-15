import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Building2 } from 'lucide-react';
import { EnBref } from '@/app/components/EnBref';
import {
  CasClientsPedagogyIcon,
  CasClientsTrustIcon,
} from '@/components/cas-clients/CasClientHubIcons';
import { CasClientsFilterGrid } from '@/components/cas-clients/CasClientsFilterGrid';
import { CtaVisio } from '@/components/CtaVisio';
import { EtudeCasHubCard } from '@/components/etudes-de-cas/EtudeCasHubCard';
import { RevealGroupShell, RevealShell } from '@/components/motion/RevealShell';
import {
  CAS_CLIENTS_HUB,
  casClientByline,
} from '@/lib/cas-clients';
import {
  CAS_CLIENTS_PEDAGOGY,
  CAS_CLIENTS_TRUST_ITEMS,
  getCasClientHubCards,
} from '@/lib/cas-clients-hub-presentation';
import { ETUDES_DE_CAS_HUB_CARDS } from '@/lib/etudes-de-cas-hub';
import { LINKS } from '@/lib/internal-links';
import {
  OFC_EYEBROW,
  OFC_LINK,
  OFC_TYPE_H2,
  OFC_TYPE_LEAD,
} from '@/lib/ofc-interaction-classes';
import { OFC_SEC, OFC_SECTION_INNER, OFC_SECTION_INNER_WIDE } from '@/lib/ofc-section-classes';
import { PHOTOS } from '@/lib/photos';

function splitTitle(full: string, accent: string) {
  const idx = full.indexOf(accent);
  if (idx < 0) return { before: full, accent: '', after: '' };
  return {
    before: full.slice(0, idx),
    accent,
    after: full.slice(idx + accent.length),
  };
}

export function CasClientsHubContent() {
  const cards = getCasClientHubCards();
  /** Photo HD existante (chantier / tablette) — évite le bandeau 406×162 trop léger. */
  const heroPhoto = PHOTOS.accueilCtaFinalChantier;
  const h1 = splitTitle(CAS_CLIENTS_HUB.h1, CAS_CLIENTS_HUB.h1Accent);
  const pedagogy = splitTitle(CAS_CLIENTS_HUB.pedagogyTitle, CAS_CLIENTS_HUB.pedagogyTitleAccent);
  const finalCta = splitTitle(CAS_CLIENTS_HUB.finalCtaTitle, CAS_CLIENTS_HUB.finalCtaTitleAccent);

  return (
    <div>
      {/* ——— Hero ——— */}
      <section
        className="relative overflow-hidden scroll-mt-[var(--site-header-height)] bg-gradient-to-br from-[#EAF3FF] via-[#F5F9FF] to-white"
        aria-labelledby="cas-clients-h1"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          aria-hidden
          style={{
            backgroundImage:
              'radial-gradient(ellipse 80% 60% at 85% 20%, rgba(55,124,243,0.14), transparent 55%)',
          }}
        />
        <div className={`${OFC_SECTION_INNER_WIDE} relative py-12 md:py-16 lg:py-20`}>
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
            <div className="ofc-hero-enter max-w-xl">
              <p className={`${OFC_EYEBROW} text-[#377CF3]`}>{CAS_CLIENTS_HUB.eyebrow}</p>
              <h1
                id="cas-clients-h1"
                className="mt-4 font-display text-[1.85rem] font-bold leading-[1.15] tracking-tight text-[#0B1220] text-balance sm:text-4xl md:text-[2.65rem]"
              >
                {h1.before}
                <span className="text-[#377CF3]">{h1.accent}</span>
                {h1.after}
              </h1>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[#475569] md:text-lg">
                {CAS_CLIENTS_HUB.lead}
              </p>
              <p className="mt-3 text-sm text-slate-500">
                {casClientByline(CAS_CLIENTS_HUB.dateModified)}
              </p>
              <EnBref text={CAS_CLIENTS_HUB.enBref} className="mt-6" />
              <div className="mt-8">
                <a
                  href="#cas-clients-grille"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[8px] bg-[#377CF3] px-7 py-3 text-base font-semibold text-white shadow-sm transition-[background-color,transform] duration-200 hover:bg-[#2D66D6] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3] motion-reduce:active:scale-100"
                >
                  Explorer les cas clients
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] shadow-[0_20px_50px_-24px_rgba(9,35,77,0.35)] ring-1 ring-[#DCE4EF]/80">
                <Image
                  src={heroPhoto.src}
                  alt={heroPhoto.alt}
                  width={heroPhoto.width}
                  height={heroPhoto.height}
                  className="h-full w-full object-cover object-[50%_30%]"
                  sizes="(max-width: 1024px) 90vw, 520px"
                  priority
                  fetchPriority="high"
                  quality={78}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Trust bar */}
        <div className="border-t border-[#DCE4EF]/90 bg-[#F2F2F2]/80">
          <div className={`${OFC_SECTION_INNER_WIDE} py-5 md:py-6`}>
            <ul className="grid gap-4 sm:grid-cols-3 sm:gap-6">
              {CAS_CLIENTS_TRUST_ITEMS.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center gap-3 text-sm font-medium text-[#0B1220] md:text-[0.95rem]"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-white text-[#377CF3] shadow-sm ring-1 ring-[#DCE4EF]">
                    <CasClientsTrustIcon icon={item.icon} />
                  </span>
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ——— Filtres + grille ——— */}
      <section
        id="cas-clients-grille"
        className={`${OFC_SEC.white} scroll-mt-28`}
        aria-labelledby="cas-clients-filtres-titre"
      >
        <div className={OFC_SECTION_INNER_WIDE}>
          <CasClientsFilterGrid
            cards={cards}
            filtersTitle={CAS_CLIENTS_HUB.filtersTitle}
            filtersTitleAccent={CAS_CLIENTS_HUB.filtersTitleAccent}
          />
        </div>
      </section>

      {/* ——— Pédagogie ——— */}
      <section className={OFC_SEC.muted} aria-labelledby="cas-clients-pedagogie-titre">
        <div className={OFC_SECTION_INNER_WIDE}>
          <RevealShell className="mx-auto max-w-3xl text-center">
            <h2
              id="cas-clients-pedagogie-titre"
              className={`${OFC_TYPE_H2} text-balance`}
            >
              {pedagogy.before}
              <span className="text-[#377CF3]">{pedagogy.accent}</span>
              {pedagogy.after}
            </h2>
            <p className={`mx-auto mt-3 ${OFC_TYPE_LEAD} text-center`}>
              Ce que partagent ces interventions : documents métier, méthode CRAFT, livrables
              actionnables et validation humaine systématique. Voir aussi le{' '}
              <Link href={LINKS.formations} className={OFC_LINK}>
                catalogue des formations IA BTP
              </Link>
              .
            </p>
          </RevealShell>

          <RevealGroupShell
            className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
            staggerMs={70}
            distance={10}
            itemAs="div"
          >
            {CAS_CLIENTS_PEDAGOGY.map((item) => (
              <article
                key={item.id}
                className="h-full rounded-[8px] border border-[#DCE4EF] bg-white px-5 py-6 text-center shadow-[0_4px_18px_rgba(15,23,42,0.04)]"
              >
                <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#EFF6FF] text-[#377CF3]">
                  <CasClientsPedagogyIcon icon={item.icon} />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-[#0B1220]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{item.detail}</p>
              </article>
            ))}
          </RevealGroupShell>

          <ul className="mx-auto mt-10 max-w-3xl list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-slate-700 md:text-base">
            {CAS_CLIENTS_HUB.pointsCommuns.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ——— Études de cas détaillées (maillage SEO) ——— */}
      <section className={OFC_SEC.white} aria-labelledby="cas-clients-etudes-titre">
        <div className={`${OFC_SECTION_INNER} max-w-[75rem]`}>
          <RevealShell>
            <h2 id="cas-clients-etudes-titre" className={OFC_TYPE_H2}>
              Études de cas détaillées
            </h2>
            <p className={`mt-3 max-w-3xl ${OFC_TYPE_LEAD}`}>
              Retours terrain documentés : méthode, étapes et limites observées — FFB &amp; CSFE,
              compte rendu de chantier avec l&apos;IA.
            </p>
          </RevealShell>
          <div className="mt-8 grid gap-6 md:grid-cols-2 md:gap-8">
            {ETUDES_DE_CAS_HUB_CARDS.map((etude) => (
              <EtudeCasHubCard key={etude.href} etude={etude} headingLevel="h3" />
            ))}
          </div>
        </div>
      </section>

      {/* ——— CTA final ——— */}
      <section
        className="scroll-mt-28 bg-[#081A3D]"
        aria-labelledby="cas-clients-cta-titre"
      >
        <div
          className={`${OFC_SECTION_INNER_WIDE} flex flex-col items-center gap-8 py-12 md:flex-row md:justify-between md:gap-10 md:py-14`}
        >
          <div className="flex items-start gap-5 text-center md:text-left">
            <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-[8px] border border-white/15 bg-white/5 text-[#377CF3] sm:inline-flex">
              <Building2 className="h-7 w-7" aria-hidden strokeWidth={1.5} />
            </span>
            <div>
              <h2
                id="cas-clients-cta-titre"
                className="font-display text-xl font-bold leading-snug text-white text-balance md:text-2xl lg:text-[1.65rem]"
              >
                {finalCta.before}
                <span className="text-[#377CF3]">{finalCta.accent}</span>
                {finalCta.after}
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300 md:text-base">
                Visio découverte gratuite pour cadrer une formation intra ou inter en Île-de-France,
                adaptée à votre métier.
              </p>
            </div>
          </div>
          <div className="shrink-0">
            <CtaVisio src={CAS_CLIENTS_HUB.ctaSrc} />
          </div>
        </div>
      </section>

    </div>
  );
}
