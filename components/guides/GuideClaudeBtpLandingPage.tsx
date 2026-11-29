import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  ClipboardCheck,
  ClipboardList,
  Download,
  FileSearch,
  FileText,
  FolderKanban,
  Gift,
  HardHat,
  Layers,
  Mail,
  MessageSquare,
  Plug,
  RefreshCw,
  Shield,
  Sparkles,
  Target,
  Wand2,
  Box,
} from 'lucide-react';
import { MaillageRessourceFromConfig } from '@/app/components/MaillageRessource';
import { GuideBtpAvantApresFigures } from '@/components/guides/GuideBtpAvantApresFigures';
import { GuideEbookMockupVisual } from '@/components/guides/GuideEbookMockupVisual';
import { GuideClaudePromptsSommaireList } from '@/components/guides/GuideClaudePromptsSommaireList';
import {
  ACCUEIL_MAQUETTE_ICON_STROKE,
  ACCUEIL_MOTION_REVEAL,
} from '@/components/landing/accueil/accueil-maquette-icons';
import { AccueilMaquetteArrowButton } from '@/components/landing/accueil/AccueilMaquetteArrowButton';
import { AccueilFaqMaquetteList } from '@/components/landing/accueil/AccueilFaqMaquetteList';
import {
  AccueilMaquetteHeading,
  AccueilMaquetteSection,
} from '@/components/landing/accueil/AccueilMaquetteSection';
import { RevealGroupShell, RevealShell } from '@/components/motion/RevealShell';
import { GUIDE_CONDUCTEUR_PROMPTS } from '@/lib/guides-conducteur-btp-prompts';
import {
  GUIDE_CLAUDE_BTP_AVANT_APRES,
  GUIDE_CLAUDE_BTP_CHAPTERS,
  GUIDE_CLAUDE_BTP_CHECKLIST,
  GUIDE_CLAUDE_BTP_EN_BREF,
  GUIDE_CLAUDE_BTP_FAQ,
  GUIDE_CLAUDE_BTP_FEATURES,
  GUIDE_CLAUDE_BTP_FEATURES_FOCUS,
  GUIDE_CLAUDE_BTP_FINAL_CTA,
  GUIDE_CLAUDE_BTP_FORMATION_CODE,
  GUIDE_CLAUDE_BTP_H1,
  GUIDE_CLAUDE_BTP_HERO_LABEL,
  GUIDE_CLAUDE_BTP_INTRO,
  GUIDE_CLAUDE_BTP_INTRO_SECOND,
  GUIDE_CLAUDE_BTP_PATH,
  GUIDE_CLAUDE_BTP_QUOTIDIEN,
  GUIDE_CLAUDE_BTP_STATS,
  GUIDE_CLAUDE_BTP_TRUST_PILLS,
  GUIDE_CLAUDE_BTP_V9_CARDS,
} from '@/lib/guide-claude-btp-landing-content';
import { LINKS } from '@/lib/internal-links';
import { getMaillageRessourceConfig } from '@/lib/maillage-ressources';
import { OFC_SECTION_INNER } from '@/lib/ofc-section-classes';
import { SCHEMA_LINKEDIN_PROFILE_URL } from '@/lib/schema-constants';
import { PHOTOS } from '@/lib/photos';
import { siteGuidePdfFileName } from '@/lib/schema/guide';
import { GUIDES, formatSiteGuideDateFr } from '@/lib/site-config';
import { formationHref, getFormationByCode } from '@/data/formations';

const guide = GUIDES.claude;
const PATH = GUIDE_CLAUDE_BTP_PATH;
const MOCKUP_HERO = PHOTOS.guideClaudeBtpMockupHero2026;
const MOCKUP_COMPACT = PHOTOS.guideClaudeBtpMockupCompact2026;

const BTN_PRIMARY =
  'inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#377CF3] px-5 py-2.5 text-sm font-semibold text-white motion-safe:transition-[transform,background-color] motion-safe:duration-200 motion-safe:hover:-translate-y-px motion-safe:hover:bg-[#2868d9] motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3] sm:w-auto';

const BTN_SECONDARY =
  'inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#377CF3] bg-white px-5 py-2.5 text-sm font-semibold text-[#377CF3] motion-safe:transition-[transform,background-color] motion-safe:duration-200 motion-safe:hover:-translate-y-px motion-safe:hover:bg-[#EFF6FF] motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3] sm:w-auto';

const BANDEAU_ICONS = [FileText, Sparkles, RefreshCw, Gift] as const;
const TRUST_ICONS = [Target, HardHat, RefreshCw, BadgeCheck] as const;
const V9_ICONS = [BookOpen, Shield, Layers, Target] as const;
const QUOTIDIEN_ICONS = [ClipboardList, Mail, FileSearch, ClipboardCheck] as const;

const FEATURE_ICON_BY_NAME: Record<string, LucideIcon> = {
  Projets: FolderKanban,
  Skills: Wand2,
  Artefacts: Box,
  Connecteurs: Plug,
  Conversations: MessageSquare,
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
  return k;
}

const featuresFocus = GUIDE_CLAUDE_BTP_FEATURES.filter((row) =>
  (GUIDE_CLAUDE_BTP_FEATURES_FOCUS as readonly string[]).includes(row.name),
);

export function GuideClaudeBtpLandingPage() {
  const maillage = getMaillageRessourceConfig(PATH);
  const formation = getFormationByCode(GUIDE_CLAUDE_BTP_FORMATION_CODE);
  const pdfFileName = siteGuidePdfFileName(guide);
  const editionLabel = `${guide.version} · ${editionFooterLabel()}`;

  return (
    <div className="accueil-maquette min-h-screen bg-white">
      {/* Hero — dégradé léger (maquette) */}
      <section
        id="guide-claude-hero"
        className="relative overflow-hidden bg-gradient-to-b from-[#EAF3FF] via-[#F5F9FF] to-white"
        aria-labelledby="hero-guide-claude-btp"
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
                {GUIDE_CLAUDE_BTP_HERO_LABEL}
              </p>
              <h1
                id="hero-guide-claude-btp"
                className="mt-4 font-display text-[clamp(1.5rem,1.1rem+1.4vw,2.35rem)] font-extrabold leading-[1.12] tracking-tight text-[#081A3D] text-balance"
              >
                <span className="block">{GUIDE_CLAUDE_BTP_H1.split('—')[0]?.trim()}</span>
                <span className="mt-1 block text-[#377CF3]">
                  {GUIDE_CLAUDE_BTP_H1.includes('—')
                    ? GUIDE_CLAUDE_BTP_H1.split('—').slice(1).join('—').trim()
                    : null}
                </span>
              </h1>
              <p className="mt-3 max-w-xl text-[0.9375rem] leading-[1.65] text-ofc-ink-muted md:text-base">
                {GUIDE_CLAUDE_BTP_INTRO}
              </p>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ofc-ink-muted">{GUIDE_CLAUDE_BTP_INTRO_SECOND}</p>
              <p
                id="en-bref"
                className="mt-4 max-w-xl rounded-xl border border-[#DAE3F0] bg-white/90 px-4 py-3 text-sm leading-relaxed text-[#081A3D] shadow-sm"
              >
                <span className="font-display text-xs font-bold uppercase tracking-wide text-[#377CF3]">En bref</span>
                <span className="mt-1 block text-ofc-ink-muted">{GUIDE_CLAUDE_BTP_EN_BREF}</span>
              </p>
              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <a
                  href={guide.pdfPath}
                  download={pdfFileName}
                  className={BTN_PRIMARY}
                  data-cta="guide-claude-download-hero"
                >
                  <Download className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                  Télécharger le guide PDF
                </a>
                {formation ? (
                  <Link
                    href={formationHref(formation)}
                    className={BTN_SECONDARY}
                    data-cta="guide-claude-formation-hero"
                  >
                    Découvrir la formation
                    <ArrowRight className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                  </Link>
                ) : (
                  <Link href={LINKS.formationMaitriserClaudeAiBtp} className={BTN_SECONDARY} data-cta="guide-claude-formation-hero">
                    Découvrir la formation
                    <ArrowRight className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                  </Link>
                )}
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
              <GuideEbookMockupVisual
                visual={MOCKUP_HERO}
                variant="hero"
                heroScale="large"
                priority
                className="guide-ebook-mockup--prerendered"
              />
            </RevealShell>
          </div>
        </div>
      </section>

      {/* Bandeau métriques */}
      <section className="border-y border-[#377CF3]/10 bg-[#EAF3FF] py-5 md:py-6" aria-label="Le guide en un coup d’œil">
        <div className={`${OFC_SECTION_INNER} accueil-maquette__inner px-4 sm:px-6 lg:px-8`}>
          <RevealGroupShell
            as="ul"
            itemAs="li"
            className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-0"
            staggerMs={ACCUEIL_MOTION_REVEAL.staggerMs}
            distance={10}
          >
            {GUIDE_CLAUDE_BTP_STATS.map(({ k, v }, idx) => {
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

      {/* Valeurs — 4 pastilles */}
      <AccueilMaquetteSection tone="white" aria-label="Points forts du guide">
        <RevealGroupShell
          as="ul"
          itemAs="li"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          staggerMs={ACCUEIL_MOTION_REVEAL.staggerMs}
          distance={12}
        >
          {GUIDE_CLAUDE_BTP_TRUST_PILLS.map((pill, idx) => {
            const Icon = TRUST_ICONS[idx] ?? Target;
            return (
              <div
                key={pill.title}
                className="flex flex-col items-center rounded-xl border border-[#DAE3F0] bg-white px-4 py-5 text-center shadow-sm"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF3FF] text-[#377CF3] ring-1 ring-[#377CF3]/10">
                  <Icon className="h-5 w-5" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                </span>
                <p className="mt-3 font-display text-sm font-bold text-[#081A3D]">{pill.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-ofc-ink-muted">{pill.text}</p>
              </div>
            );
          })}
        </RevealGroupShell>
      </AccueilMaquetteSection>

      {/* Nouveautés V9 */}
      <AccueilMaquetteSection
        id="nouveautes-v9"
        tone="muted"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="nouveautes-v9-title"
      >
        <AccueilMaquetteHeading
          id="nouveautes-v9-title"
          title={`Nouveautés de la ${guide.version}`}
          description="Ce qui distingue l’édition de novembre 2026 par rapport aux versions précédentes."
        />
        <RevealGroupShell
          as="ul"
          itemAs="li"
          className="accueil-maquette__grid !mt-4 grid list-none gap-3 sm:grid-cols-2 lg:grid-cols-4"
          staggerMs={ACCUEIL_MOTION_REVEAL.staggerMs}
          distance={ACCUEIL_MOTION_REVEAL.distance}
        >
          {GUIDE_CLAUDE_BTP_V9_CARDS.map((card, idx) => {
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

      {/* Claude au quotidien */}
      <AccueilMaquetteSection
        id="claude-quotidien"
        tone="white"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="claude-quotidien-title"
      >
        <AccueilMaquetteHeading
          id="claude-quotidien-title"
          title="Claude au quotidien sur vos chantiers"
          description="Quatre familles de livrables couvertes dans le guide, avec exemples et prompts."
        />
        <RevealGroupShell
          as="ul"
          itemAs="li"
          className="grid gap-3 sm:grid-cols-2"
          staggerMs={ACCUEIL_MOTION_REVEAL.staggerMs}
          distance={12}
        >
          {GUIDE_CLAUDE_BTP_QUOTIDIEN.map((card, idx) => {
            const Icon = QUOTIDIEN_ICONS[idx] ?? ClipboardList;
            return (
              <a
                key={card.title}
                href={`#${card.anchor}`}
                className="accueil-maquette-card--interactive group flex h-full min-h-[8.5rem] flex-col rounded-xl border border-[#DAE3F0] bg-[#F8FAFC] p-4 shadow-sm"
              >
                  <div className="flex items-start justify-between gap-2">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF3FF] text-[#377CF3]">
                      <Icon className="h-5 w-5" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                    </span>
                    <AccueilMaquetteArrowButton className="!h-9 !w-9 opacity-90" />
                  </div>
                  <h3 className="mt-2.5 font-display text-[0.9375rem] font-bold text-[#081A3D]">{card.title}</h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-ofc-ink-muted">{card.text}</p>
              </a>
            );
          })}
        </RevealGroupShell>
      </AccueilMaquetteSection>

      {/* Fonctionnalités — focus 4 cartes */}
      <AccueilMaquetteSection
        id="fonctionnalites-claude"
        tone="muted"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="fonctionnalites-claude-title"
      >
        <AccueilMaquetteHeading
          id="fonctionnalites-claude-title"
          title="Les fonctionnalités de Claude pour le BTP"
          description="Projets, skills, artefacts et connecteurs — le socle pour structurer vos dossiers chantier."
        />
        <RevealGroupShell
          as="ul"
          itemAs="li"
          className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
          staggerMs={ACCUEIL_MOTION_REVEAL.staggerMs}
          distance={12}
        >
          {featuresFocus.map((row) => {
            const Icon = FEATURE_ICON_BY_NAME[row.name] ?? MessageSquare;
            return (
              <article
                key={row.name}
                className="flex h-full min-h-[10rem] flex-col rounded-xl border border-[#DAE3F0] bg-white p-4 shadow-sm"
              >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF3FF] text-[#377CF3]">
                    <Icon className="h-5 w-5" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                  </span>
                  <h3 className="mt-2.5 font-display text-sm font-bold text-[#081A3D]">{row.name}</h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-ofc-ink-muted">{row.usage}</p>
              </article>
            );
          })}
        </RevealGroupShell>
      </AccueilMaquetteSection>

      {/* Sommaire + aperçu prompts — 2 colonnes */}
      <AccueilMaquetteSection
        id="prompts-claude-btp"
        tone="white"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="sommaire-prompts-title"
      >
        <h2 id="sommaire-prompts-title" className="sr-only">
          Sommaire du guide et aperçu des prompts
        </h2>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          <RevealShell distance={14}>
            <p className="font-display text-lg font-extrabold text-[#081A3D] md:text-xl">Sommaire du guide</p>
            <p className="mt-1 text-sm text-ofc-ink-muted">Six parties pour passer de la prise en main au déploiement.</p>
            <RevealGroupShell
              as="ol"
              itemAs="li"
              className="mt-5 list-none space-y-2"
              staggerMs={50}
              distance={10}
            >
              {GUIDE_CLAUDE_BTP_CHAPTERS.map((ch) => (
                <div key={ch.n} className="flex items-center gap-3 rounded-xl border border-[#DAE3F0] bg-white px-4 py-3 shadow-sm">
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
            <p className="font-display text-lg font-extrabold text-[#081A3D] md:text-xl">Aperçu des 10 prompts métier</p>
            <p className="mt-1 text-sm text-ofc-ink-muted">
              Identiques au PDF — remplacez les [crochets], joignez vos pièces, relisez avant envoi.
            </p>
            <GuideClaudePromptsSommaireList prompts={GUIDE_CONDUCTEUR_PROMPTS} />
            <div className="mt-4">
              <a href={guide.pdfPath} download={pdfFileName} className={BTN_PRIMARY} data-cta="guide-claude-download-prompts">
                <Download className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                Télécharger le guide PDF
              </a>
            </div>
          </RevealShell>
        </div>
      </AccueilMaquetteSection>

      <AccueilMaquetteSection
        id="exemple-avant-apres"
        tone="muted"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="exemple-concret-claude-title"
      >
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-start">
          <RevealShell distance={14}>
            <AccueilMaquetteHeading
              id="exemple-concret-claude-title"
              title="Exemple concret"
              description="Illustration alignée sur l’exemple fictif du PDF (chantier « Groupe scolaire des Tilleuls »)."
            />
            <GuideBtpAvantApresFigures
              avant={PHOTOS.guideChatgptBtpAvantNotes2026}
              apres={PHOTOS.guideChatgptBtpApresCr2026}
              avantCaption={GUIDE_CLAUDE_BTP_AVANT_APRES.avant}
              apresCaption={GUIDE_CLAUDE_BTP_AVANT_APRES.apres}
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
                {GUIDE_CLAUDE_BTP_CHECKLIST.map((item) => (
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

      {/* FAQ */}
      <AccueilMaquetteSection
        id="faq"
        tone="muted"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="faq-guide-claude-title"
      >
        <div className="grid gap-8 lg:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] lg:items-start">
          <div className="min-w-0">
            <p className="font-display text-3xl font-extrabold tracking-tight text-[#101936]" aria-hidden>
              FAQ
            </p>
            <span className="mt-2 block h-1 w-10 rounded-full bg-[#377CF3]" aria-hidden />
            <h2 id="faq-guide-claude-title" className="mt-4 font-display text-lg font-extrabold text-[#101936] md:text-xl">
              Questions fréquentes
            </h2>
          </div>
          <AccueilFaqMaquetteList items={GUIDE_CLAUDE_BTP_FAQ} />
        </div>
      </AccueilMaquetteSection>

      {maillage ? (
        <AccueilMaquetteSection tone="white">
          <MaillageRessourceFromConfig
            config={maillage}
            currentPath={PATH}
            excludeHrefs={[LINKS.ressourcesTutos, LINKS.formations, LINKS.claudeAiBtp]}
          />
        </AccueilMaquetteSection>
      ) : null}

      {/* CTA final — maquette bandeau + couverture */}
      <section className="bg-white py-8 md:py-10" aria-labelledby="guide-claude-cta-final">
        <div className={`${OFC_SECTION_INNER} accueil-maquette__inner px-4 sm:px-6 lg:px-8`}>
          <div className="relative overflow-hidden rounded-2xl bg-[#071B42]">
            <div
              className="pointer-events-none absolute -right-8 top-1/2 hidden h-56 w-56 -translate-y-1/2 rounded-full bg-[#377CF3]/30 blur-3xl md:block"
              aria-hidden
            />
            <div className="relative grid gap-8 p-6 md:p-10 lg:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] lg:items-center lg:gap-10">
              <RevealShell className="mx-auto lg:mx-0" distance={12}>
                <GuideEbookMockupVisual
                  visual={MOCKUP_COMPACT}
                  variant="compact"
                  interactive={false}
                  className="guide-ebook-mockup--on-dark guide-ebook-mockup--prerendered"
                />
              </RevealShell>
              <RevealShell className="min-w-0 text-center lg:text-left" delay={70} distance={12}>
                <h2 id="guide-claude-cta-final" className="font-display text-xl font-extrabold text-white md:text-2xl">
                  {GUIDE_CLAUDE_BTP_FINAL_CTA.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/90 md:text-[0.9375rem]">
                  {GUIDE_CLAUDE_BTP_FINAL_CTA.text}
                </p>
                <div className="mt-5 flex justify-center lg:justify-start">
                  <a
                    href={guide.pdfPath}
                    download={pdfFileName}
                    className="inline-flex min-h-11 w-full max-w-sm items-center justify-center gap-2 rounded-lg bg-[#377CF3] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#2868d9] sm:w-auto"
                    data-cta="guide-claude-download-final"
                  >
                    <Download className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                    Télécharger le guide PDF
                  </a>
                </div>
                <p className="mt-3 text-xs text-white/70">
                  {guide.pages} pages · {editionLabel} · présentiel formations en Île-de-France
                </p>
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