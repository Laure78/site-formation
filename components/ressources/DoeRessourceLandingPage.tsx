import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronRight,
  ClipboardCheck,
  Download,
  FileText,
  Gift,
  Layers,
  MessageSquare,
  PlayCircle,
  Shield,
} from 'lucide-react';
import { MaillageRessourceFromConfig } from '@/app/components/MaillageRessource';
import { AccueilFaqMaquetteList } from '@/components/landing/accueil/AccueilFaqMaquetteList';
import {
  AccueilMaquetteSection,
} from '@/components/landing/accueil/AccueilMaquetteSection';
import { AccueilMaquetteArrowButton } from '@/components/landing/accueil/AccueilMaquetteArrowButton';
import {
  ACCUEIL_MAQUETTE_ICON_STROKE,
  ACCUEIL_MOTION_REVEAL,
} from '@/components/landing/accueil/accueil-maquette-icons';
import { RevealGroupShell, RevealShell } from '@/components/motion/RevealShell';
import { CtaDevis } from '@/components/CtaDevis';
import { CtaVisio } from '@/components/CtaVisio';
import { RdvLink } from '@/components/RdvLink';
import {
  DoeBenefitList,
  DoeEditorialCards,
  DoeLotCards,
  DoeMaquetteStep,
  DoePieceHighlightsGrid,
  DoePromptPanel,
  DoeSidebarNav,
  DoeSkillBundleMaquette,
  DoeWorkflowStrip,
} from '@/components/ressources/doe/DoeMaquetteSections';
import { TutoContentBlock, TutoSommaireTableSection } from '@/components/ressources/tuto-pedagogy-sections';
import { formationHref, getFormationByCode, libelleDureeFormation, libelleEffectifFormation } from '@/data/formations';
import { formatNoteSatisfactionAffichageComplet } from '@/lib/data/indicateurs-resultats';
import {
  DOE_COMPLEMENTARY_LINKS,
  DOE_DATA_PROTECTION,
  DOE_DOWNLOADS,
  DOE_DOWNLOAD_CARDS,
  DOE_EN_BREF,
  DOE_EXEMPLE_ETANCHEITE,
  DOE_FORMATION_CODE,
  DOE_H1,
  DOE_HERO_LABEL,
  DOE_KEY_STATS,
  DOE_MODELE_DISCLAIMER,
  DOE_PROMPT_HERO_ID,
  DOE_PROMPT_IA_TEXT,
  DOE_RESSOURCE_PATH,
  DOE_SECTION_CEST_QUOI,
  DOE_SECTION_CONTENU,
  DOE_SECTION_MARCHES,
  DOE_WEB_SOMMAIRE,
} from '@/lib/doe-ressource-landing-content';
import type { FAQItem } from '@/lib/faq';
import { getMaillageRessourceConfig } from '@/lib/maillage-ressources';
import { LINKS } from '@/lib/internal-links';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER } from '@/lib/ofc-section-classes';
import { PHOTOS } from '@/lib/photos';
import { SCHEMA_LINKEDIN_PROFILE_URL } from '@/lib/schema-constants';
import type { TutoData } from '@/lib/tutos/types';
import { MapPin, Timer, Users } from 'lucide-react';

const BTN_PRIMARY =
  'inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0755E8] px-5 py-2.5 text-sm font-semibold text-white motion-safe:transition-[transform,background-color] motion-safe:duration-200 motion-safe:hover:-translate-y-px motion-safe:hover:bg-[#0648c7] motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0755E8] sm:w-auto';

const BTN_SECONDARY =
  'inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#0755E8] bg-white px-5 py-2.5 text-sm font-semibold text-[#0755E8] motion-safe:transition-[transform,background-color] motion-safe:duration-200 motion-safe:hover:-translate-y-px motion-safe:hover:bg-[#F5F9FF] motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0755E8] sm:w-auto';

const BANDEAU_ICONS = [Gift, Layers, ClipboardCheck, MessageSquare] as const;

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
      {/* Bloc 1 — Hero */}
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
                {tuto.subtitle}
              </p>
              <p id="en-bref" className="mt-3 text-xs leading-relaxed text-ofc-ink-muted md:text-sm">
                <span className="font-semibold text-[#081A3D]">En bref — </span>
                {DOE_EN_BREF}
              </p>
              <DoeBenefitList items={tuto.heroLearnPoints} />
              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <a
                  href={DOE_DOWNLOADS.modeleWord.href}
                  download={DOE_DOWNLOADS.modeleWord.fileName}
                  className={BTN_PRIMARY}
                  data-cta="doe-download-modele-hero"
                >
                  <Download className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                  Télécharger le modèle DOE
                </a>
                <a href="#tutoriel-skill" className={BTN_SECONDARY} data-cta="doe-suivre-tutoriel-hero">
                  <PlayCircle className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                  Suivre le tutoriel
                </a>
              </div>
              <p className="mt-3 text-xs text-ofc-ink-muted">Gratuit · Sans inscription · PDF</p>
              <div className="mt-5 flex items-center gap-3 rounded-xl border border-[#DAE3F0] bg-white px-3 py-2.5 shadow-sm">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-1 ring-[#DAE3F0]">
                  <Image
                    src={PHOTOS.siteAvatar.src}
                    alt={PHOTOS.siteAvatar.alt}
                    width={96}
                    height={96}
                    className="h-full w-full object-cover"
                    sizes="48px"
                    quality={70}
                  />
                </div>
                <p className="text-xs leading-snug text-ofc-ink-muted md:text-sm">
                  <span className="font-semibold text-[#081A3D]">Laure Olivié</span> — organisme de formation Laure Olivié ·
                  Qualiopi · {formatNoteSatisfactionAffichageComplet()}
                </p>
              </div>
            </div>
            <figure className="mx-auto w-full max-w-[280px] lg:mx-0 lg:max-w-[340px]">
              <div className="overflow-hidden rounded-2xl bg-[#F5F9FF] shadow-ofc-md ring-1 ring-[#DAE3F0]">
                <Image
                  src={hero.src}
                  alt={hero.alt}
                  width={hero.width}
                  height={hero.height}
                  className="h-auto w-full object-contain"
                  sizes="(max-width: 1024px) 280px, 340px"
                  priority
                  quality={75}
                />
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* Bloc 2 — Chiffres clés */}
      <section className="border-y border-[#377CF3]/10 bg-[#EAF3FF] py-4 md:py-5" aria-label="Le tutoriel en un coup d’œil">
        <div className={`${OFC_SECTION_INNER} accueil-maquette__inner px-4 sm:px-6 lg:px-8`}>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {DOE_KEY_STATS.map(({ k, v }, idx) => {
              const Icon = BANDEAU_ICONS[idx] ?? FileText;
              return (
                <li key={k} className="flex min-w-0 items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#377CF3] shadow-sm ring-1 ring-[#377CF3]/15">
                    <Icon className="h-5 w-5" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-[#101936] md:text-base">{k}</p>
                    <p className="mt-0.5 text-xs leading-snug text-ofc-ink-muted md:text-sm">{v}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Bloc 3 — Sommaire (mobile / tablette) */}
      <AccueilMaquetteSection tone="white" className="lg:hidden" aria-labelledby="doe-sommaire-web">
        <nav className="mx-auto max-w-3xl rounded-xl border border-[#DAE3F0] bg-white p-5 shadow-sm">
          <h2 id="doe-sommaire-web" className="font-display text-base font-bold text-[#081A3D]">
            Sommaire de la page
          </h2>
          <ol className="mt-3 columns-1 gap-x-8 text-sm sm:columns-2">
            {DOE_WEB_SOMMAIRE.map((item) => (
              <li key={item.id} className="mb-1.5 break-inside-avoid">
                <a href={`#${item.id}`} className={`${OFC_LINK} font-medium`}>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </AccueilMaquetteSection>

      <div className={`${OFC_SECTION_INNER} accueil-maquette__inner px-4 sm:px-6 lg:px-8`}>
        <div className="grid min-w-0 gap-8 lg:grid-cols-[minmax(0,13.5rem)_minmax(0,1fr)] lg:items-start">
          <DoeSidebarNav className="sticky top-[calc(var(--site-header-height,4.5rem)+0.75rem)] hidden lg:block" />

          <div className="min-w-0 space-y-0">
            {/* Comprendre le DOE */}
            <AccueilMaquetteSection
              id="comprendre-doe"
              tone="white"
              innerClassName="!px-0"
              className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)] !py-6 md:!py-8"
              aria-labelledby="comprendre-doe-title"
            >
              <h2 id="comprendre-doe-title" className="font-display text-xl font-extrabold text-[#081A3D] md:text-2xl">
                Comprendre le DOE
              </h2>
              <p
                id="en-bref"
                className="mt-4 rounded-xl border border-[#0755E8]/15 bg-[#EAF3FF] px-4 py-4 text-sm leading-relaxed text-[#081A3D]"
              >
                <span className="font-display text-sm font-bold text-[#0755E8]">
                  Qu&apos;est-ce que le DOE&nbsp;?
                </span>
                <span className="mt-2 block text-ofc-ink-muted">{DOE_SECTION_CEST_QUOI.paragraphs[0]}</span>
              </p>
              <DoePieceHighlightsGrid />
              <div className="mt-8 space-y-4">
                {DOE_SECTION_CEST_QUOI.paragraphs.slice(1).map((para) => (
                  <p key={para.slice(0, 40)} className="text-sm leading-relaxed text-ofc-ink-muted">
                    {para}
                  </p>
                ))}
              </div>
              <DoeEditorialCards
                sections={[
                  {
                    id: 'contenu-doe',
                    title: DOE_SECTION_CONTENU.title,
                    children: (
                      <>
                        <p className="text-sm text-ofc-ink-muted">{DOE_SECTION_CONTENU.intro}</p>
                        <ul className="mt-3 space-y-2">
                          {DOE_SECTION_CONTENU.items.map((item) => (
                            <li key={item.slice(0, 36)} className="flex gap-2 text-sm text-ofc-ink-muted">
                              <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-[#0755E8]" aria-hidden />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    ),
                  },
                  {
                    id: 'marches-publics-prives',
                    title: DOE_SECTION_MARCHES.title,
                    children: (
                      <>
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
                      </>
                    ),
                  },
                  {
                    id: 'exemple-etancheite',
                    title: DOE_EXEMPLE_ETANCHEITE.title,
                    children: (
                      <>
                        <p className="text-sm leading-relaxed text-ofc-ink-muted">{DOE_EXEMPLE_ETANCHEITE.body}</p>
                        <a
                          href={DOE_DOWNLOADS.exemplePdf.href}
                          download={DOE_DOWNLOADS.exemplePdf.fileName}
                          className={`${BTN_SECONDARY} mt-4`}
                        >
                          <Download className="h-4 w-4" aria-hidden />
                          Télécharger l&apos;exemple PDF
                        </a>
                      </>
                    ),
                  },
                ]}
              />
            </AccueilMaquetteSection>

            {tuto.sommaireTable ? (
              <AccueilMaquetteSection
                tone="muted"
                innerClassName="!px-0"
                className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)] !py-6 md:!py-8"
                aria-labelledby="sommaire-doe"
              >
                <TutoSommaireTableSection
                  table={tuto.sommaireTable}
                  downloadHref={DOE_DOWNLOADS.modeleWord.href}
                  downloadLabel="Télécharger le modèle DOE"
                />
              </AccueilMaquetteSection>
            ) : null}

            {tuto.lotsExamples ? (
              <AccueilMaquetteSection
                id="exemples-par-lot"
                tone="white"
                innerClassName="!px-0"
                className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)] !py-6 md:!py-8"
                aria-labelledby="exemples-par-lot-title"
              >
                <h2 id="exemples-par-lot-title" className="font-display text-xl font-extrabold text-[#081A3D] md:text-2xl">
                  {tuto.lotsExamples.title}
                </h2>
                <p className="mt-2 text-sm text-ofc-ink-muted">
                  Trois lots représentatifs — l&apos;exemple PDF étanchéité reste téléchargeable dans la section{' '}
                  <a href="#telechargements" className={OFC_LINK}>
                    Téléchargement
                  </a>
                  .
                </p>
                <DoeLotCards lots={tuto.lotsExamples} />
              </AccueilMaquetteSection>
            ) : null}

            <AccueilMaquetteSection
              id="intro-skill-doe"
              tone="muted"
              innerClassName="!px-0"
              className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)] !py-6 md:!py-8"
              aria-labelledby="intro-skill-doe-title"
            >
              <h2 id="intro-skill-doe-title" className="font-display text-xl font-extrabold text-[#081A3D] md:text-2xl">
                Préparer son DOE avec l’IA
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#0755E8]">{tuto.introTitle}</p>
              <DoeWorkflowStrip />
              <div className="mt-6">
                {tuto.introBlocks.map((b, idx) => (
                  <TutoContentBlock key={idx} block={b} />
                ))}
              </div>
            </AccueilMaquetteSection>

            <AccueilMaquetteSection
              id="tutoriel-skill"
              tone="white"
              innerClassName="!px-0"
              className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)] !py-6 md:!py-8"
              aria-labelledby="tutoriel-skill-title"
            >
              <h2 id="tutoriel-skill-title" className="font-display text-xl font-extrabold text-[#081A3D] md:text-2xl">
                Tutoriel pas à pas
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ofc-ink-muted">
                Skill Claude DOE — les captures détaillées figurent dans le PDF téléchargeable. Texte intégral ci-dessous.
              </p>
              {tuto.steps.map((step) => (
                <DoeMaquetteStep key={step.number} step={step} />
              ))}
            </AccueilMaquetteSection>
          </div>
        </div>
      </div>

      {/* Bloc 8 — Prompt */}
      <AccueilMaquetteSection
        tone="muted"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby={DOE_PROMPT_HERO_ID}
      >
        <DoePromptPanel
          id={DOE_PROMPT_HERO_ID}
          title="Prompt IA — DOE bâtiment"
          description="À utiliser dans ChatGPT ou Claude sur des pièces non confidentielles, après relecture humaine."
          promptText={DOE_PROMPT_IA_TEXT}
          txtHref={DOE_DOWNLOADS.promptTxt.href}
          txtFileName={DOE_DOWNLOADS.promptTxt.fileName}
        />
      </AccueilMaquetteSection>

      {/* Bloc 9 — Utilisation skill */}
      {tuto.skillBundle ? (
        <AccueilMaquetteSection
          tone="white"
          className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        >
          <DoeSkillBundleMaquette bundle={tuto.skillBundle} />
        </AccueilMaquetteSection>
      ) : null}

      {/* Bloc 10 — Téléchargement */}
      <AccueilMaquetteSection
        id="telechargements"
        tone="muted"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="doe-telechargements-title"
      >
        <RevealShell distance={ACCUEIL_MOTION_REVEAL.distance}>
          <div className="overflow-hidden rounded-2xl border border-[#DAE3F0] bg-white shadow-sm">
            <div className="grid gap-6 p-5 md:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-10">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0755E8]">Pack gratuit</p>
                <h2 id="doe-telechargements-title" className="mt-2 font-display text-xl font-extrabold text-[#081A3D] md:text-2xl">
                  Télécharger le tutoriel et les modèles
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ofc-ink-muted">
                  PDF tutoriel, modèle Word, checklist Excel, prompt .txt et archive skill — {DOE_MODELE_DISCLAIMER}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-[#081A3D]">
                  {[
                    'Tutoriel PDF pas à pas (skill Claude)',
                    'Modèle de sommaire DOE (Word)',
                    'Checklist des pièces',
                    'Exemple lot étanchéité (PDF)',
                  ].map((line) => (
                    <li key={line} className="flex gap-2">
                      <ClipboardCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0755E8]"
                        strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE}
                        aria-hidden
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex shrink-0 flex-col items-stretch gap-2 sm:min-w-[14rem] lg:items-end">
                <a
                  href={DOE_DOWNLOADS.tutoPdf.href}
                  download={DOE_DOWNLOADS.tutoPdf.fileName}
                  className={BTN_PRIMARY}
                  data-cta="doe-download-tuto-pdf"
                >
                  <Download className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                  Télécharger le PDF
                </a>
                <p className="text-center text-xs text-ofc-ink-muted lg:text-right">
                  {DOE_DOWNLOADS.tutoPdf.fileName}
                </p>
              </div>
            </div>
          </div>
        </RevealShell>

        <RevealGroupShell
          as="ul"
          itemAs="li"
          className="mx-auto mt-6 grid max-w-4xl list-none gap-4 sm:grid-cols-2 lg:grid-cols-4"
          staggerMs={ACCUEIL_MOTION_REVEAL.staggerMs}
          distance={ACCUEIL_MOTION_REVEAL.distance}
        >
          {DOE_DOWNLOAD_CARDS.map((card) => {
            const Icon = card.Icon;
            return (
              <li key={card.id} className="h-full">
                <div className="flex h-full flex-col rounded-xl border border-[#DAE3F0] bg-white p-4 shadow-sm">
                  <div className="flex items-start justify-between gap-2">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF3FF] text-[#0755E8]">
                      <Icon className="h-5 w-5" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                    </span>
                    <AccueilMaquetteArrowButton className="!h-8 !w-8 opacity-80" aria-hidden />
                  </div>
                  <h3 className="mt-3 font-display text-sm font-bold text-[#081A3D]">{card.title}</h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-ofc-ink-muted">{card.description}</p>
                  <a
                    href={card.href}
                    download={card.fileName}
                    className={`${BTN_SECONDARY} mt-4 !min-h-10 text-xs`}
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden />
                    Télécharger
                  </a>
                </div>
              </li>
            );
          })}
        </RevealGroupShell>
      </AccueilMaquetteSection>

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

      {/* Bloc 11 — FAQ */}
      <AccueilMaquetteSection
        id="faq-doe"
        tone="white"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="faq-doe-skill-title"
      >
        <div className="grid gap-8 lg:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] lg:items-start">
          <div className="min-w-0">
            <p className="font-display text-3xl font-extrabold tracking-tight text-[#101936]" aria-hidden>
              FAQ
            </p>
            <span className="mt-2 block h-1 w-10 rounded-full bg-[#377CF3]" aria-hidden />
            <h2 id="faq-doe-skill-title" className="mt-4 font-display text-lg font-extrabold text-[#101936] md:text-xl">
              {tuto.faqTitle}
            </h2>
          </div>
          <AccueilFaqMaquetteList items={doeFaqItems(tuto)} />
        </div>
      </AccueilMaquetteSection>

      <AccueilMaquetteSection
        id="ressources-complementaires"
        tone="muted"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="doe-ressources-complementaires-title"
      >
        <div className="mx-auto max-w-3xl">
          <h2
            id="doe-ressources-complementaires-title"
            className="font-display text-xl font-extrabold text-[#081A3D] md:text-2xl"
          >
            Ressources complémentaires
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {DOE_COMPLEMENTARY_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={OFC_LINK}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </AccueilMaquetteSection>

      {formation ? (
        <AccueilMaquetteSection
          id="formation-associee"
          tone="white"
          className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
          aria-labelledby="formation-associee-doe-title"
        >
          <div className="overflow-hidden rounded-2xl border border-[#DAE3F0] bg-white shadow-sm">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] lg:items-center">
              <div className="relative min-h-[12rem] bg-[#F5F9FF] lg:min-h-[16rem]">
                <Image
                  src={formation.image}
                  alt={`Visuel formation ${formation.titre}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  loading="lazy"
                  quality={70}
                />
              </div>
              <div className="flex flex-col p-5 md:p-8">
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0755E8]">Formation associée</p>
                <h2
                  id="formation-associee-doe-title"
                  className="mt-2 font-display text-xl font-extrabold text-[#081A3D] md:text-2xl"
                >
                  {formation.titre}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ofc-ink-muted">{formation.promesse}</p>
                <ul className="mt-4 flex flex-wrap gap-4 text-xs text-[#081A3D] md:text-sm">
                  <li className="flex items-center gap-2">
                    <Timer className="h-4 w-4 text-[#0755E8]" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                    {libelleDureeFormation(formation)}
                  </li>
                  <li className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#0755E8]" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                    Présentiel · Île-de-France
                  </li>
                  <li className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-[#0755E8]" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                    {libelleEffectifFormation(formation)}
                  </li>
                </ul>
                <div className="mt-6 flex flex-col flex-wrap gap-2.5 sm:flex-row">
                  <Link href={formationHref(formation)} className={BTN_PRIMARY} data-cta="doe-formation">
                    Voir la formation
                    <ArrowRight className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                  </Link>
                  <CtaDevis variant="secondary" className={`${BTN_SECONDARY} !border-[#DAE3F0] !text-[#0755E8]`} />
                </div>
              </div>
            </div>
          </div>
        </AccueilMaquetteSection>
      ) : null}

      {/* CTA programme — contenu tuto conservé */}
      <AccueilMaquetteSection tone="muted" aria-labelledby="doe-cta-programme">
        <div className="mx-auto max-w-3xl">
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0755E8]">{tuto.cta.eyebrow}</p>
          <h2 id="doe-cta-programme" className="mt-2 font-display text-xl font-extrabold text-[#081A3D] md:text-2xl">
            {tuto.cta.title}
          </h2>
          <p className="mt-2 text-sm text-ofc-ink-muted">{tuto.cta.subtitle}</p>
          <div className="mt-5 rounded-xl border border-[#DAE3F0] bg-white p-5 shadow-sm">
            <p className="font-display text-base font-bold text-[#081A3D]">{tuto.cta.programTitle}</p>
            <ul className="mt-3 space-y-2">
              {tuto.cta.programItems.map((p) => (
                <li key={p} className="flex gap-2 text-sm text-ofc-ink-muted">
                  <PlayCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#0755E8]" aria-hidden />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <CtaVisio src="ressources-tuto-doe-dossier-ouvrages-executes-rdv" />
          </div>
          <p className="mt-4 text-sm text-ofc-ink-muted">
            Atelier en groupe — Qualiopi ·{' '}
            <Link href={LINKS.financement} className={OFC_LINK}>
              financement OPCO/Constructys selon éligibilité
            </Link>
            .
          </p>
        </div>
      </AccueilMaquetteSection>

      {maillage ? (
        <AccueilMaquetteSection tone="white">
          <MaillageRessourceFromConfig
            config={maillage}
            currentPath={DOE_RESSOURCE_PATH}
            excludeHrefs={[LINKS.ressourcesTutos, LINKS.formations, LINKS.guideConducteurTravauxIaBtp]}
          />
        </AccueilMaquetteSection>
      ) : null}

      <section className="bg-white py-8 md:py-10" aria-labelledby="doe-cta-final">
        <div className={`${OFC_SECTION_INNER} accueil-maquette__inner px-4 sm:px-6 lg:px-8`}>
          <div className="relative overflow-hidden rounded-2xl bg-[#071B42] p-6 md:p-8">
            <div className="relative z-10 max-w-xl">
              <h2 id="doe-cta-final" className="font-display text-xl font-extrabold text-white md:text-2xl">
                Pas le temps de tout lire ?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/90 md:text-[0.9375rem]">
                Téléchargez le PDF ou réservez une visio découverte pour cadrer votre formation IA BTP en présentiel
                Île-de-France.
              </p>
              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={DOE_DOWNLOADS.tutoPdf.href}
                  download={DOE_DOWNLOADS.tutoPdf.fileName}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0755E8] hover:bg-white/95"
                >
                  <Download className="h-4 w-4" aria-hidden />
                  PDF tutoriel
                </a>
                <RdvLink
                  origin="ressources-tuto-doe-dossier-ouvrages-executes-rdv"
                  data-cta="visio-doe"
                  className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/30 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className={`${OFC_SECTION_INNER} py-8 text-center text-sm text-ofc-ink-subtle`}>
        <Link href={SCHEMA_LINKEDIN_PROFILE_URL} className="text-[#0755E8] hover:underline">
          LinkedIn — Laure Olivié
        </Link>
        {' · '}
        <Link href={LINKS.contact} className="text-[#0755E8] hover:underline">
          Demander un devis
        </Link>
      </div>
    </div>
  );
}