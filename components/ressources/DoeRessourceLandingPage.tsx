import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronRight, Download, Shield } from 'lucide-react';
import { MaillageRessourceFromConfig } from '@/app/components/MaillageRessource';
import { AccueilFaqMaquetteList } from '@/components/landing/accueil/AccueilFaqMaquetteList';
import {
  AccueilMaquetteHeading,
  AccueilMaquetteSection,
} from '@/components/landing/accueil/AccueilMaquetteSection';
import { AccueilMaquetteArrowButton } from '@/components/landing/accueil/AccueilMaquetteArrowButton';
import {
  ACCUEIL_MAQUETTE_ICON_STROKE,
  ACCUEIL_MOTION_REVEAL,
} from '@/components/landing/accueil/accueil-maquette-icons';
import { CopyPromptButton } from '@/components/CopyPromptButton';
import { CtaVisio } from '@/components/CtaVisio';
import { FormationAssocieeMoeLigne } from '@/components/FormationAssocieeMoeLigne';
import { RevealGroupShell } from '@/components/motion/RevealShell';
import {
  TutoContentBlock,
  TutoLotsExamplesSection,
  TutoSkillBundleSection,
  TutoSommaireTableSection,
  TutoStepArticle,
  TutoDownloadButton,
} from '@/components/ressources/tuto-pedagogy-sections';
import { formationHref, getFormationByCode } from '@/data/formations';
import {
  DOE_DATA_PROTECTION,
  DOE_DOWNLOADS,
  DOE_DOWNLOAD_CARDS,
  DOE_EN_BREF,
  DOE_EXEMPLE_ETANCHEITE,
  DOE_H1,
  DOE_HERO_LABEL,
  DOE_INTRO,
  DOE_MODELE_DISCLAIMER,
  DOE_PROMPT_HERO_ID,
  DOE_PROMPT_IA_TEXT,
  DOE_RESSOURCE_PATH,
  DOE_SECTION_CEST_QUOI,
  DOE_SECTION_CONTENU,
  DOE_SECTION_MARCHES,
  DOE_STATS,
  DOE_WEB_SOMMAIRE,
  DOE_FORMATION_CODE,
} from '@/lib/doe-ressource-landing-content';
import { getMaillageRessourceConfig } from '@/lib/maillage-ressources';
import { LINKS } from '@/lib/internal-links';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER } from '@/lib/ofc-section-classes';
import { PHOTOS } from '@/lib/photos';
import type { TutoData } from '@/lib/tutos/types';
import type { FAQItem } from '@/lib/faq';

const BTN_PRIMARY =
  'inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0755E8] px-5 py-2.5 text-sm font-semibold text-white motion-safe:transition-[transform,background-color] motion-safe:duration-200 motion-safe:hover:-translate-y-px motion-safe:hover:bg-[#0648c7] motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0755E8] sm:w-auto';

const BTN_SECONDARY =
  'inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#0755E8] bg-white px-5 py-2.5 text-sm font-semibold text-[#0755E8] motion-safe:transition-[transform,background-color] motion-safe:duration-200 motion-safe:hover:-translate-y-px motion-safe:hover:bg-[#F5F9FF] motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0755E8] sm:w-auto';

function doeFaqItems(tuto: TutoData): readonly FAQItem[] {
  return tuto.faq.map((it) => ({
    q: it.q,
    a: [it.a, it.aDetail].filter(Boolean).join(' '),
  }));
}

export function DoeRessourceLandingPage({ tuto }: { tuto: TutoData }) {
  const maillage = getMaillageRessourceConfig(DOE_RESSOURCE_PATH);
  const formation = getFormationByCode(DOE_FORMATION_CODE);
  const hero = PHOTOS.tutoDoeHero2026;

  return (
    <div className="accueil-maquette min-h-screen bg-white">
      {/* Hero */}
      <section id="doe-hero" className="relative overflow-hidden bg-white" aria-labelledby="doe-h1">
        <div
          className={`${OFC_SECTION_INNER} accueil-maquette__inner relative px-4 py-8 sm:px-6 md:py-10 lg:px-8`}
        >
          <div className="grid min-w-0 items-start gap-8 lg:grid-cols-[minmax(0,0.55fr)_minmax(0,0.45fr)] lg:gap-10">
            <div className="min-w-0">
              <p className="inline-block rounded-full bg-[#EAF3FF] px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#081A3D] sm:text-[11px]">
                {DOE_HERO_LABEL}
              </p>
              <h1
                id="doe-h1"
                className="mt-3 font-display text-[clamp(1.35rem,1rem+1.2vw,2rem)] font-extrabold leading-[1.14] tracking-tight text-[#081A3D] text-balance"
              >
                {DOE_H1}
              </h1>
              <p className="mt-3 max-w-xl text-[0.875rem] leading-[1.55] text-ofc-ink-muted md:text-[0.9375rem]">
                {DOE_INTRO}
              </p>
              <p
                id="en-bref"
                className="mt-4 rounded-xl border border-[#DAE3F0] bg-[#F8FAFC] px-4 py-3 text-sm leading-relaxed text-[#081A3D]"
              >
                <span className="font-display text-xs font-bold uppercase tracking-wide text-[#0755E8]">
                  En bref
                </span>
                <span className="mt-1 block">{DOE_EN_BREF}</span>
              </p>
              <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <a
                  href={DOE_DOWNLOADS.modeleWord.href}
                  download={DOE_DOWNLOADS.modeleWord.fileName}
                  className={BTN_PRIMARY}
                  data-cta="doe-download-modele-hero"
                >
                  <Download className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                  Télécharger le modèle DOE
                </a>
                <a href={`#${DOE_PROMPT_HERO_ID}`} className={BTN_SECONDARY} data-cta="doe-copier-prompt-hero">
                  Copier le prompt IA
                  <ArrowRight className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                </a>
              </div>
              <p className="mt-3 text-xs text-ofc-ink-muted">
                Gratuit · Sans inscription · {DOE_MODELE_DISCLAIMER}
              </p>
            </div>
            <figure className="mx-auto w-full max-w-md lg:mx-0">
              <div className="overflow-hidden rounded-2xl bg-[#F5F9FF] shadow-ofc-md ring-1 ring-[#DAE3F0]">
                <Image
                  src={hero.src}
                  alt={hero.alt}
                  title={hero.title}
                  width={hero.width}
                  height={hero.height}
                  className="h-auto w-full object-cover"
                  sizes="(max-width: 1024px) 100vw, 420px"
                  priority
                  quality={75}
                />
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* Téléchargements — immédiatement après le hero */}
      <section
        id="telechargements"
        className="border-y border-[#DAE3F0] bg-[#F8FAFC] py-6 md:py-8"
        aria-labelledby="doe-telechargements-title"
      >
        <div className={`${OFC_SECTION_INNER} px-4 sm:px-6 lg:px-8`}>
          <h2 id="doe-telechargements-title" className="sr-only">
            Ressources téléchargeables
          </h2>
          <RevealGroupShell
            as="ul"
            itemAs="li"
            className="grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-4"
            staggerMs={ACCUEIL_MOTION_REVEAL.staggerMs}
            distance={ACCUEIL_MOTION_REVEAL.distance}
          >
            {DOE_DOWNLOAD_CARDS.map((card) => {
              const Icon = card.Icon;
              return (
                <li key={card.id} className="h-full">
                  <div className="flex h-full flex-col overflow-hidden rounded-xl border border-[#DAE3F0] bg-white shadow-sm">
                    <div className="relative h-28 w-full bg-[#EAF3FF]">
                      <Image
                        src={card.imageSrc}
                        alt={card.imageAlt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, 25vw"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <DownloadCardHeader Icon={Icon} title={card.title} />
                      <p className="mt-1.5 flex-1 text-xs leading-relaxed text-ofc-ink-muted">
                        {card.description}
                      </p>
                      <a
                        href={card.href}
                        download={card.fileName}
                        className={`${BTN_PRIMARY} mt-3 !min-h-9 text-xs`}
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden />
                        Télécharger
                      </a>
                    </div>
                  </div>
                </li>
              );
            })}
          </RevealGroupShell>
        </div>
      </section>

      {/* Bandeau */}
      <section className="border-b border-[#377CF3]/10 bg-[#EAF3FF] py-4 md:py-5" aria-label="Ressources en un coup d’œil">
        <div className={`${OFC_SECTION_INNER} px-4 sm:px-6 lg:px-8`}>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {DOE_STATS.map(({ k, v }) => (
              <li key={k} className="min-w-0">
                <p className="font-display text-sm font-bold text-[#101936] md:text-base">{k}</p>
                <p className="mt-0.5 text-xs leading-snug text-ofc-ink-muted md:text-sm">{v}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <AccueilMaquetteSection tone="white" aria-labelledby="doe-hub-title">
        <AccueilMaquetteHeading
          id="doe-hub-title"
          title="Tout pour produire un DOE bâtiment de qualité"
          description="Objectif : structurer vos pièces, vérifier les manques et remettre un dossier lisible — sans confondre exigences contractuelles, DIUO et réception."
        />
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,20rem)]">
          <div className="space-y-4">
            <ContentCard id="quest-ce-doe" title={DOE_SECTION_CEST_QUOI.title}>
              {DOE_SECTION_CEST_QUOI.paragraphs.map((para) => (
                <p key={para.slice(0, 40)} className="text-sm leading-relaxed text-ofc-ink-muted">
                  {para}
                </p>
              ))}
            </ContentCard>
            <ContentCard id="contenu-doe" title={DOE_SECTION_CONTENU.title}>
              <p className="text-sm text-ofc-ink-muted">{DOE_SECTION_CONTENU.intro}</p>
              <ul className="mt-3 space-y-2">
                {DOE_SECTION_CONTENU.items.map((item) => (
                  <li key={item.slice(0, 36)} className="flex gap-2 text-sm text-ofc-ink-muted">
                    <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-[#0755E8]" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </ContentCard>
            <ContentCard id="marches-publics-prives" title={DOE_SECTION_MARCHES.title}>
              <h3 className="font-display text-sm font-bold text-[#081A3D]">
                {DOE_SECTION_MARCHES.public.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-ofc-ink-muted">
                {DOE_SECTION_MARCHES.public.body}
              </p>
              <h3 className="mt-4 font-display text-sm font-bold text-[#081A3D]">
                {DOE_SECTION_MARCHES.prive.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-ofc-ink-muted">
                {DOE_SECTION_MARCHES.prive.body}
              </p>
            </ContentCard>
            <ContentCard id="exemple-etancheite" title={DOE_EXEMPLE_ETANCHEITE.title}>
              <p className="text-sm leading-relaxed text-ofc-ink-muted">{DOE_EXEMPLE_ETANCHEITE.body}</p>
              <a
                href={DOE_DOWNLOADS.exemplePdf.href}
                download={DOE_DOWNLOADS.exemplePdf.fileName}
                className={`${BTN_SECONDARY} mt-4`}
              >
                <Download className="h-4 w-4" aria-hidden />
                Télécharger l&apos;exemple PDF
              </a>
            </ContentCard>
          </div>
          <aside className="space-y-4">
            <nav className="rounded-xl border border-[#DAE3F0] bg-white p-4 shadow-sm">
              <h2 className="font-display text-sm font-bold text-[#081A3D]">Sommaire de la page</h2>
              <ol className="mt-2 space-y-1 text-sm">
                {DOE_WEB_SOMMAIRE.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className={`${OFC_LINK} font-medium`}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            {formation ? (
              <div className="rounded-xl border border-[#0755E8]/25 bg-[#EAF3FF] p-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0755E8]">Formation associée</p>
                <p className="mt-1 font-display text-sm font-bold text-[#081A3D]">{formation.titre}</p>
                <p className="mt-1 text-xs text-ofc-ink-muted">
                  Présentiel Île-de-France · prise en charge OPCO/Constructys selon éligibilité
                </p>
                <Link href={formationHref(formation.code)} className={`${BTN_PRIMARY} mt-3`}>
                  Découvrir la formation
                </Link>
              </div>
            ) : null}
          </aside>
        </div>
      </AccueilMaquetteSection>

      {/* Données confidentielles */}
      <AccueilMaquetteSection
        id="donnees-confidentielles"
        tone="muted"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="doe-data-title"
      >
        <div className="mx-auto max-w-3xl rounded-xl border border-amber-200 bg-amber-50/80 p-5 md:p-6">
          <div className="flex gap-3">
            <Shield className="mt-0.5 h-5 w-5 shrink-0 text-amber-800" aria-hidden />
            <div>
              <h2 id="doe-data-title" className="font-display text-lg font-bold text-[#081A3D]">
                {DOE_DATA_PROTECTION.title}
              </h2>
              <ul className="mt-3 space-y-2">
                {DOE_DATA_PROTECTION.items.map((line) => (
                  <li key={line.slice(0, 48)} className="text-sm leading-relaxed text-[#081A3D]/90">
                    {line}
                  </li>
                ))}
              </ul>
              <Link href={DOE_DATA_PROTECTION.linkHref} className={`${OFC_LINK} mt-3 inline-block text-sm font-medium`}>
                {DOE_DATA_PROTECTION.linkLabel}
              </Link>
            </div>
          </div>
        </div>
      </AccueilMaquetteSection>

      {/* Prompt copiable */}
      <section id={DOE_PROMPT_HERO_ID} className="border-t border-[#DAE3F0] bg-white py-8">
        <div className={`${OFC_SECTION_INNER} max-w-3xl px-4 sm:px-6 lg:px-8`}>
          <h2 className="font-display text-xl font-extrabold text-[#081A3D]">Prompt IA — DOE bâtiment</h2>
          <p className="mt-2 text-sm text-ofc-ink-muted">
            À utiliser dans ChatGPT ou Claude sur des pièces non confidentielles, après relecture humaine.
          </p>
          <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] shadow-sm">
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#377CF3]">Prompt à copier</p>
              <CopyPromptButton text={DOE_PROMPT_IA_TEXT} />
            </div>
            <pre className="overflow-x-auto whitespace-pre-wrap px-5 py-5 font-mono text-[0.85rem] leading-relaxed text-slate-800">
              {DOE_PROMPT_IA_TEXT}
            </pre>
          </div>
          <a
            href={DOE_DOWNLOADS.promptTxt.href}
            download={DOE_DOWNLOADS.promptTxt.fileName}
            className={`${BTN_SECONDARY} mt-4`}
          >
            <Download className="h-4 w-4" aria-hidden />
            Télécharger le fichier .txt
          </a>
        </div>
      </section>

      {/* Tableau sommaire */}
      {tuto.sommaireTable ? (
        <section className="border-t border-slate-200 bg-white py-10">
          <TutoSommaireTableSection
            table={tuto.sommaireTable}
            downloadHref={DOE_DOWNLOADS.modeleWord.href}
            downloadLabel="Télécharger le modèle Word"
          />
        </section>
      ) : null}

      {tuto.lotsExamples ? (
        <section className="border-t border-slate-200 bg-[#F8FAFC] py-10">
          <TutoLotsExamplesSection lots={tuto.lotsExamples} />
        </section>
      ) : null}

      {/* Intro pédagogique */}
      <section id="intro-skill-doe" className="border-t border-slate-200 bg-white py-10">
        <div className="ofc-section-inner max-w-4xl">
          <h2 className="font-display text-2xl font-bold text-slate-900">{tuto.introTitle}</h2>
          <div>
            {tuto.introBlocks.map((b, idx) => (
              <TutoContentBlock key={idx} block={b} />
            ))}
          </div>
        </div>
      </section>

      {tuto.skillBundle ? (
        <section className="border-t border-slate-200 bg-[#F8FAFC] py-10">
          <TutoSkillBundleSection bundle={tuto.skillBundle} />
        </section>
      ) : null}

      {/* Tutoriel skill — conservé */}
      <section
        id="tutoriel-skill"
        className="border-t border-slate-200 bg-white py-10"
        aria-label="Tutoriel skill Claude DOE"
      >
        <div className="ofc-section-inner max-w-4xl">
          <h2 className="font-display text-2xl font-bold text-slate-900">Tutoriel skill Claude DOE</h2>
          <p className="mt-2 text-slate-700">
            Méthode pas à pas pour personnaliser un skill — contenu pédagogique conservé. Vérifiez les
            prérequis Claude sur la documentation officielle avant de commencer.
          </p>
          {tuto.steps.map((s) => (
            <TutoStepArticle key={s.number} step={s} />
          ))}
        </div>
      </section>

      <AccueilMaquetteSection id="faq-doe" tone="muted" aria-labelledby="faq-doe-title">
        <AccueilMaquetteHeading id="faq-doe-title" title={tuto.faqTitle} />
        <AccueilFaqMaquetteList items={doeFaqItems(tuto)} />
      </AccueilMaquetteSection>

      <div className="border-t border-slate-200 py-6">
        <div className="ofc-section-inner max-w-4xl">
          <FormationAssocieeMoeLigne />
        </div>
      </div>

      {maillage ? (
        <MaillageRessourceFromConfig
          config={maillage}
          currentPath={DOE_RESSOURCE_PATH}
          excludeHrefs={[LINKS.financement]}
          layout="narrow"
        />
      ) : null}

      <section className="border-t border-slate-200 bg-white py-10" aria-labelledby="doe-cta-fin">
        <DoeCtaFinSection tuto={tuto} />
      </section>
    </div>
  );
}

function DownloadCardHeader({
  Icon,
  title,
}: {
  Icon: (typeof DOE_DOWNLOAD_CARDS)[number]['Icon'];
  title: string;
}) {
  return (
    <div>
      <div className="flex items-start justify-between gap-2">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF3FF] text-[#0755E8]">
          <Icon className="h-[1.125rem] w-[1.125rem]" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
        </span>
        <AccueilMaquetteArrowButton className="!h-8 !w-8 opacity-80" />
      </div>
      <h3 className="mt-2 font-display text-sm font-bold text-[#081A3D]">{title}</h3>
    </div>
  );
}

function ContentCard({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <article
      id={id}
      className="scroll-mt-28 rounded-xl border border-[#DAE3F0] bg-white p-4 shadow-sm md:p-5"
    >
      <h2 className="font-display text-base font-bold text-[#081A3D] md:text-lg">{title}</h2>
      <div className="mt-3">{children}</div>
    </article>
  );
}

function DoeCtaFinSection({ tuto }: { tuto: TutoData }) {
  return (
    <div className="ofc-section-inner max-w-4xl">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#377CF3]">{tuto.cta.eyebrow}</p>
      <h2 id="doe-cta-fin" className="mt-2 font-display text-2xl font-bold text-slate-900">
        {tuto.cta.title}
      </h2>
      <p className="mt-3 text-slate-700">{tuto.cta.subtitle}</p>
      <div className="mt-6 rounded-2xl bg-[#377CF3] p-6 text-white md:p-8">
        <p className="font-display text-lg font-bold">{tuto.cta.programTitle}</p>
        <ul className="mt-3 space-y-2">
          {tuto.cta.programItems.map((p) => (
            <li key={p} className="flex gap-2 text-sm text-white/95">
              <ChevronRight className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>
      <label className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <CtaVisio src="ressources-tuto-doe-dossier-ouvrages-executes-rdv" />
        <TutoDownloadButton href={DOE_DOWNLOADS.tutoPdf.href} variant="outline" label="Télécharger le tutoriel PDF" />
      </label>
      <p className="mt-4 text-sm text-slate-600">
        Atelier en groupe — Qualiopi ·{' '}
        <Link href={LINKS.financement} className="text-[#377CF3] hover:underline">
          financement OPCO/Constructys selon éligibilité
        </Link>
        .
      </p>
    </div>
  );
}