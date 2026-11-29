import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowRight,
  BookOpen,
  Box,
  Briefcase,
  ClipboardCheck,
  Download,
  FileText,
  FolderKanban,
  Gift,
  GraduationCap,
  Layers,
  MessageSquare,
  Palette,
  Plug,
  Shield,
  Sparkles,
  Target,
  Timer,
  Wand2,
} from 'lucide-react';
import { MaillageRessourceFromConfig } from '@/app/components/MaillageRessource';
import { GuideBtpAvantApresFigures } from '@/components/guides/GuideBtpAvantApresFigures';
import { GuideClaudePromptsSommaireList } from '@/components/guides/GuideClaudePromptsSommaireList';
import { GuideEbookMockupVisual } from '@/components/guides/GuideEbookMockupVisual';
import {
  ACCUEIL_MAQUETTE_ICON_STROKE,
  ACCUEIL_MOTION_REVEAL,
} from '@/components/landing/accueil/accueil-maquette-icons';
import { AccueilFaqMaquetteList } from '@/components/landing/accueil/AccueilFaqMaquetteList';
import {
  AccueilMaquetteHeading,
  AccueilMaquetteSection,
} from '@/components/landing/accueil/AccueilMaquetteSection';
import { RevealGroupShell, RevealShell } from '@/components/motion/RevealShell';
import { GUIDE_CONDUCTEUR_PROMPTS } from '@/lib/guides-conducteur-btp-prompts';
import type { FAQItem } from '@/lib/faq';
import {
  GUIDE_CHATGPT_BTP_AVANT_APRES,
  GUIDE_CHATGPT_BTP_CHAPTERS,
  GUIDE_CHATGPT_BTP_CHECKLIST,
  GUIDE_CHATGPT_BTP_EN_BREF,
  GUIDE_CHATGPT_BTP_FAQ,
  GUIDE_CHATGPT_BTP_FEATURES,
  GUIDE_CHATGPT_BTP_FEATURE_STRIP,
  GUIDE_CHATGPT_BTP_FINAL_CTA,
  GUIDE_CHATGPT_BTP_FORMATION_CODE,
  GUIDE_CHATGPT_BTP_H1,
  GUIDE_CHATGPT_BTP_HERO_LABEL,
  GUIDE_CHATGPT_BTP_INTRO,
  GUIDE_CHATGPT_BTP_INTRO_SECOND,
  GUIDE_CHATGPT_BTP_PATH,
  GUIDE_CHATGPT_BTP_STATS,
  GUIDE_CHATGPT_BTP_V9_CARDS,
} from '@/lib/guide-chatgpt-btp-landing-content';
import { LINKS } from '@/lib/internal-links';
import { getMaillageRessourceConfig } from '@/lib/maillage-ressources';
import { OFC_SECTION_INNER } from '@/lib/ofc-section-classes';
import { PHOTOS } from '@/lib/photos';
import { SCHEMA_LINKEDIN_PROFILE_URL } from '@/lib/schema-constants';
import { siteGuidePdfFileName } from '@/lib/schema/guide';
import { GUIDES, formatSiteGuideDateFr } from '@/lib/site-config';
import { formationHref, getFormationByCode } from '@/data/formations';

const guide = GUIDES.chatgpt;
const PATH = GUIDE_CHATGPT_BTP_PATH;
const MOCKUP_VISUAL = PHOTOS.guideChatgptBtpMockupHero2026;

const BTN_PRIMARY =
  'inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#377CF3] px-5 py-2.5 text-sm font-semibold text-white motion-safe:transition-[transform,background-color] motion-safe:duration-200 motion-safe:hover:-translate-y-px motion-safe:hover:bg-[#2868d9] motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3] sm:w-auto';

const BTN_SECONDARY =
  'inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#377CF3] bg-white px-5 py-2.5 text-sm font-semibold text-[#377CF3] motion-safe:transition-[transform,background-color] motion-safe:duration-200 motion-safe:hover:-translate-y-px motion-safe:hover:bg-[#EFF6FF] motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3] sm:w-auto';

const BANDEAU_ICONS = [FileText, Sparkles, Gift, FileText] as const;
const V9_ICONS = [BookOpen, Shield, Layers, Target] as const;

const FEATURE_ICON_BY_NAME: Record<string, LucideIcon> = {
  'Le prompt': MessageSquare,
  'Le projet': FolderKanban,
  'Le skill': Wand2,
  'L’Espace': Box,
  'Plugins (connecteurs)': Plug,
  'Mode Work': Briefcase,
  'Images et visuels': Palette,
  'Tâches planifiées': Timer,
};

function editionFooterLabel(): string {
  const raw = formatSiteGuideDateFr(guide.datePublished);
  const parts = raw.split(' ');
  if (parts.length >= 3) {
    const month = parts[1];
    const year = parts[2];
    return `${month.charAt(0).toUpperCase()}${month.slice(1)} ${year}`;
  }
  return raw;
}

function statLabel(k: string): string {
  if (k === 'pages') return `${guide.pages} pages`;
  if (k === 'pdf') return `PDF ${guide.pdfSize}`;
  return k;
}

function guideChatgptFaqItems(): readonly FAQItem[] {
  return GUIDE_CHATGPT_BTP_FAQ.map((item) => ({
    q: item.question,
    a:
      item.question === 'Existe-t-il le même guide pour Claude ?'
        ? `Oui : <a href="${LINKS.guideClaudeBtpConducteur}">le guide Claude BTP</a> (gratuit, PDF).`
        : item.answer,
  }));
}

const featureByKey = Object.fromEntries(GUIDE_CHATGPT_BTP_FEATURES.map((row) => [row.name, row])) as Record<
  string,
  (typeof GUIDE_CHATGPT_BTP_FEATURES)[number]
>;

export function GuideChatgptBtpLandingPage() {
  const maillage = getMaillageRessourceConfig(PATH);
  const formation = getFormationByCode(GUIDE_CHATGPT_BTP_FORMATION_CODE);
  const pdfFileName = siteGuidePdfFileName(guide);
  const editionLabel = `${guide.version} · ${editionFooterLabel()}`;

  return (
    <div className="accueil-maquette min-h-screen bg-white">
      <section
        id="guide-chatgpt-hero"
        className="relative overflow-hidden bg-gradient-to-b from-[#EAF3FF] via-[#F5F9FF] to-white"
        aria-labelledby="hero-guide-chatgpt-btp"
      >
        <div
          aria-hidden
          className="guide-hero-orb pointer-events-none absolute -left-16 top-8 h-48 w-48 rounded-full bg-[#377CF3]/12 blur-3xl"
        />
        <div
          aria-hidden
          className="guide-hero-orb guide-hero-orb--delay pointer-events-none absolute -right-10 bottom-4 h-56 w-56 rounded-full bg-[#377CF3]/10 blur-3xl"
        />
        <div className={`${OFC_SECTION_INNER} accueil-maquette__inner relative px-4 py-10 sm:px-6 md:py-14 lg:px-8 lg:py-16`}>
          <div className="grid min-w-0 items-center gap-8 sm:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,32rem)] lg:items-center lg:gap-12 xl:grid-cols-[minmax(0,1.08fr)_minmax(20rem,36rem)]">
            <RevealShell className="min-w-0" distance={14}>
              <p className="inline-block rounded-full bg-white/90 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#377CF3] shadow-sm ring-1 ring-[#377CF3]/15 sm:text-[11px]">
                {GUIDE_CHATGPT_BTP_HERO_LABEL}
              </p>
              <h1
                id="hero-guide-chatgpt-btp"
                className="mt-4 font-display text-[clamp(1.5rem,1.1rem+1.4vw,2.35rem)] font-extrabold leading-[1.12] tracking-tight text-[#081A3D] text-balance"
              >
                <span className="block">{GUIDE_CHATGPT_BTP_H1.split('—')[0]?.trim()}</span>
                <span className="mt-1 block text-[#377CF3]">
                  {GUIDE_CHATGPT_BTP_H1.includes('—')
                    ? GUIDE_CHATGPT_BTP_H1.split('—').slice(1).join('—').trim()
                    : null}
                </span>
              </h1>
              <p className="mt-3 max-w-xl text-[0.9375rem] leading-[1.65] text-ofc-ink-muted md:text-base">
                {GUIDE_CHATGPT_BTP_INTRO}
              </p>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ofc-ink-muted">{GUIDE_CHATGPT_BTP_INTRO_SECOND}</p>
              <p
                id="en-bref"
                className="mt-4 max-w-xl rounded-xl border border-[#DAE3F0] bg-white/90 px-4 py-3 text-sm leading-relaxed text-[#081A3D] shadow-sm"
              >
                <span className="font-display text-xs font-bold uppercase tracking-wide text-[#377CF3]">En bref</span>
                <span className="mt-1 block text-ofc-ink-muted">{GUIDE_CHATGPT_BTP_EN_BREF}</span>
              </p>
              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <a
                  href={guide.pdfPath}
                  download={pdfFileName}
                  className={BTN_PRIMARY}
                  data-cta="guide-chatgpt-download-hero"
                >
                  <Download className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                  Télécharger le guide PDF
                </a>
                <Link href={LINKS.formations} className={BTN_SECONDARY} data-cta="guide-chatgpt-formations-hero">
                  Découvrir les formations
                  <ArrowRight className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                </Link>
              </div>
              <p className="mt-3 text-xs text-ofc-ink-muted">
                Gratuit · Sans inscription · {editionLabel} · PDF {guide.pdfSize}
              </p>
            </RevealShell>

            <RevealShell
              className="flex w-full min-w-0 justify-center pt-4 sm:pt-6 lg:justify-center lg:pt-0 xl:justify-end"
              delay={90}
              distance={18}
            >
              <GuideEbookMockupVisual visual={MOCKUP_VISUAL} variant="hero" heroScale="large" priority />
            </RevealShell>
          </div>
        </div>
      </section>

      <section className="border-y border-[#377CF3]/10 bg-[#EAF3FF] py-5 md:py-6" aria-label="Le guide en un coup d’œil">
        <div className={`${OFC_SECTION_INNER} accueil-maquette__inner px-4 sm:px-6 lg:px-8`}>
          <RevealGroupShell
            as="ul"
            itemAs="li"
            className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-0"
            staggerMs={ACCUEIL_MOTION_REVEAL.staggerMs}
            distance={10}
          >
            {GUIDE_CHATGPT_BTP_STATS.map(({ k, v }, idx) => {
              const Icon = BANDEAU_ICONS[idx] ?? FileText;
              return (
                <div
                  key={k}
                  className="flex min-w-0 items-start gap-3 md:border-r md:border-[#377CF3]/15 md:px-5 last:md:border-r-0"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#377CF3] shadow-sm ring-1 ring-[#377CF3]/15">
                    <Icon className="h-5 w-5" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-[#101936] md:text-base">{statLabel(k)}</p>
                    <p className="mt-0.5 text-xs leading-snug text-ofc-ink-muted md:text-sm">{v}</p>
                  </div>
                </div>
              );
            })}
          </RevealGroupShell>
        </div>
      </section>

      <AccueilMaquetteSection
        id="nouveautes-v9"
        tone="white"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="nouveautes-v9-title"
      >
        <AccueilMaquetteHeading
          id="nouveautes-v9-title"
          title="Les nouveautés de la V9"
          description="Ce qui change dans l’édition de novembre 2026 par rapport aux versions précédentes."
        />
        <RevealGroupShell
          as="ul"
          itemAs="li"
          className="accueil-maquette__grid !mt-4 grid list-none gap-3 sm:grid-cols-2 lg:grid-cols-4"
          staggerMs={ACCUEIL_MOTION_REVEAL.staggerMs}
          distance={12}
        >
          {GUIDE_CHATGPT_BTP_V9_CARDS.map((card, idx) => {
            const Icon = V9_ICONS[idx] ?? Sparkles;
            return (
              <article
                key={card.title}
                className="flex h-full flex-col rounded-xl border border-[#DAE3F0] bg-white p-4 shadow-sm"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF3FF] text-[#377CF3]">
                  <Icon className="h-[1.25rem] w-[1.25rem]" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                </span>
                <h3 className="mt-3 font-display text-sm font-bold text-[#081A3D]">{card.title}</h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-ofc-ink-muted">{card.text}</p>
              </article>
            );
          })}
        </RevealGroupShell>
      </AccueilMaquetteSection>

      <AccueilMaquetteSection
        id="fonctionnalites-chatgpt"
        tone="muted"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="fonctionnalites-chatgpt-title"
      >
        <AccueilMaquetteHeading
          id="fonctionnalites-chatgpt-title"
          title="Les fonctionnalités de ChatGPT"
          description="Huit briques pour structurer vos usages documentaires sur chantier."
        />
        <RevealGroupShell
          as="ul"
          itemAs="li"
          className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8"
          staggerMs={40}
          distance={8}
        >
          {GUIDE_CHATGPT_BTP_FEATURE_STRIP.map(({ key, label }) => {
            const row = featureByKey[key];
            const Icon = FEATURE_ICON_BY_NAME[key] ?? MessageSquare;
            return (
              <div
                key={key}
                className="flex min-h-[5.5rem] flex-col items-center rounded-xl border border-[#DAE3F0] bg-white px-2 py-3 text-center shadow-sm"
                title={row?.usage}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EAF3FF] text-[#377CF3]">
                  <Icon className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                </span>
                <span className="mt-2 font-display text-[11px] font-bold leading-snug text-[#081A3D] sm:text-xs">
                  {label}
                </span>
              </div>
            );
          })}
        </RevealGroupShell>
      </AccueilMaquetteSection>

      <AccueilMaquetteSection
        id="prompts-chantier"
        tone="white"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="sommaire-prompts-title"
      >
        <h2 id="sommaire-prompts-title" className="sr-only">
          Sommaire du guide et prompts métier
        </h2>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          <RevealShell distance={14}>
            <p className="font-display text-lg font-extrabold text-[#081A3D] md:text-xl">Sommaire du guide</p>
            <p className="mt-1 text-sm text-ofc-ink-muted">Quatre parties alignées sur le PDF V9.</p>
            <RevealGroupShell as="ol" itemAs="li" className="mt-5 list-none space-y-2" staggerMs={50} distance={10}>
              {GUIDE_CHATGPT_BTP_CHAPTERS.map((ch) => (
                <div
                  key={ch.n}
                  className="flex items-center gap-3 rounded-xl border border-[#DAE3F0] bg-[#F8FAFC] px-4 py-3 shadow-sm"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#377CF3]/25 bg-[#EAF3FF] text-sm font-bold text-[#377CF3]">
                    {ch.n}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-sm font-bold text-[#081A3D]">{ch.title}</p>
                    <p className="text-xs text-ofc-ink-muted">{ch.text}</p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#377CF3]"
                    strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE}
                    aria-hidden
                  />
                </div>
              ))}
            </RevealGroupShell>
          </RevealShell>
          <RevealShell delay={80} distance={14}>
            <p className="font-display text-lg font-extrabold text-[#081A3D] md:text-xl">
              Les 10 prompts métier du guide
            </p>
            <p className="mt-1 text-sm text-ofc-ink-muted">
              Identiques au PDF — remplacez les [crochets], joignez vos pièces, relisez avant envoi.
            </p>
            <GuideClaudePromptsSommaireList prompts={GUIDE_CONDUCTEUR_PROMPTS} variant="copy-row" />
          </RevealShell>
        </div>
      </AccueilMaquetteSection>

      <AccueilMaquetteSection
        id="exemple-avant-apres"
        tone="muted"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="exemple-concret-title"
      >
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-start">
          <RevealShell distance={14}>
            <AccueilMaquetteHeading
              id="exemple-concret-title"
              title="Exemple concret"
              description="Illustration alignée sur l’exemple fictif du PDF (chantier « Groupe scolaire des Tilleuls »)."
            />
            <GuideBtpAvantApresFigures
              avant={PHOTOS.guideChatgptBtpAvantNotes2026}
              apres={PHOTOS.guideChatgptBtpApresCr2026}
              avantCaption={GUIDE_CHATGPT_BTP_AVANT_APRES.avant}
              apresCaption={GUIDE_CHATGPT_BTP_AVANT_APRES.apres}
            />
          </RevealShell>
          <RevealShell delay={70} distance={14}>
            <aside
              id="checklist-prudence"
              className="h-full rounded-2xl border border-[#377CF3]/20 bg-[#EAF3FF]/80 p-5 shadow-sm"
            >
              <h3 className="font-display text-base font-extrabold text-[#081A3D]">Vigilance</h3>
              <p className="mt-1 text-xs text-ofc-ink-muted">Chaque livrable généré doit être contrôlé avant diffusion.</p>
              <ul className="mt-4 space-y-2">
                {GUIDE_CHATGPT_BTP_CHECKLIST.map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-[#081A3D]">
                    <ClipboardCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#377CF3]"
                      strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE}
                      aria-hidden
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </RevealShell>
        </div>
      </AccueilMaquetteSection>

      <AccueilMaquetteSection
        id="faq"
        tone="white"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="faq-guide-chatgpt-title"
      >
        <div className="grid gap-8 lg:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] lg:items-start">
          <div className="min-w-0">
            <p className="font-display text-3xl font-extrabold tracking-tight text-[#101936]" aria-hidden>
              FAQ
            </p>
            <span className="mt-2 block h-1 w-10 rounded-full bg-[#377CF3]" aria-hidden />
            <h2 id="faq-guide-chatgpt-title" className="mt-4 font-display text-lg font-extrabold text-[#101936] md:text-xl">
              Questions fréquentes
            </h2>
          </div>
          <AccueilFaqMaquetteList items={guideChatgptFaqItems()} />
        </div>
      </AccueilMaquetteSection>

      {maillage ? (
        <AccueilMaquetteSection tone="muted">
          <MaillageRessourceFromConfig
            config={maillage}
            currentPath={PATH}
            excludeHrefs={[LINKS.ressourcesTutos, LINKS.formations]}
          />
        </AccueilMaquetteSection>
      ) : null}

      <section className="bg-white py-8 md:py-10" aria-labelledby="guide-chatgpt-cta-final">
        <div className={`${OFC_SECTION_INNER} accueil-maquette__inner px-4 sm:px-6 lg:px-8`}>
          <div className="relative overflow-hidden rounded-2xl bg-[#071B42]">
            <div
              className="pointer-events-none absolute -right-8 top-1/2 hidden h-56 w-56 -translate-y-1/2 rounded-full bg-[#377CF3]/30 blur-3xl md:block"
              aria-hidden
            />
            <div className="relative grid gap-8 p-6 md:p-10 lg:grid-cols-[minmax(0,10rem)_minmax(0,1fr)_auto] lg:items-center lg:gap-8">
              <RevealShell className="mx-auto lg:mx-0" distance={12}>
                <GuideEbookMockupVisual
                  visual={MOCKUP_VISUAL}
                  variant="compact"
                  interactive={false}
                  className="guide-ebook-mockup--on-dark guide-ebook-mockup--prerendered"
                />
              </RevealShell>
              <RevealShell className="min-w-0 text-center lg:text-left" delay={60} distance={12}>
                <h2 id="guide-chatgpt-cta-final" className="font-display text-xl font-extrabold text-white md:text-2xl">
                  {GUIDE_CHATGPT_BTP_FINAL_CTA.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/90 md:text-[0.9375rem]">
                  {GUIDE_CHATGPT_BTP_FINAL_CTA.text}
                </p>
                <div className="mt-5 flex justify-center lg:justify-start">
                  <a
                    href={guide.pdfPath}
                    download={pdfFileName}
                    className="inline-flex min-h-11 w-full max-w-sm items-center justify-center gap-2 rounded-lg bg-[#377CF3] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#2868d9] sm:w-auto"
                    data-cta="guide-chatgpt-download-final"
                  >
                    <Download className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                    Télécharger le guide PDF
                  </a>
                </div>
                <p className="mt-3 text-xs text-white/70">
                  {guide.pages} pages · PDF {guide.pdfSize} · {editionLabel} · présentiel Île-de-France
                </p>
              </RevealShell>
              <RevealShell className="flex justify-center lg:justify-end" delay={100} distance={10}>
                <Link
                  href={formation ? formationHref(formation) : LINKS.formations}
                  className="inline-flex max-w-[14rem] flex-col items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-4 text-center text-sm text-white motion-safe:transition-colors motion-safe:hover:bg-white/10"
                  data-cta="guide-chatgpt-formation-final"
                >
                  <GraduationCap className="h-8 w-8 text-[#377CF3]" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                  <span className="font-display font-bold">Découvrir les formations ChatGPT et IA BTP</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                </Link>
              </RevealShell>
            </div>
          </div>
        </div>
      </section>

      <div className={`${OFC_SECTION_INNER} py-8 text-center text-sm text-ofc-ink-subtle`}>
        <Link href={SCHEMA_LINKEDIN_PROFILE_URL} className="text-[#377CF3] hover:underline">
          LinkedIn — Laure Olivié
        </Link>
        {' · '}
        <Link href={LINKS.contact} className="text-[#377CF3] hover:underline">
          Demander un devis
        </Link>
      </div>
    </div>
  );
}