import Image from 'next/image';
import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowRight,
  Box,
  Briefcase,
  Building2,
  ClipboardCheck,
  ClipboardList,
  Download,
  FileText,
  FolderKanban,
  Gift,
  HardHat,
  Layers,
  MapPin,
  MessageSquare,
  Palette,
  Plug,
  Timer,
  UserCog,
  Users,
  Wand2,
} from 'lucide-react';
import { MaillageRessourceFromConfig } from '@/app/components/MaillageRessource';
import { CtaDevis } from '@/components/CtaDevis';
import { GuideClaudePromptsMaquette } from '@/components/guides/GuideClaudePromptsMaquette';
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
import { RdvLink } from '@/components/RdvLink';
import {
  formationHref,
  getFormationByCode,
  libelleDureeFormation,
  libelleEffectifFormation,
} from '@/data/formations';
import { formatNoteSatisfactionAffichageComplet } from '@/lib/data/indicateurs-resultats';
import { GUIDE_CONDUCTEUR_PROMPTS } from '@/lib/guides-conducteur-btp-prompts';
import type { FAQItem } from '@/lib/faq';
import {
  GUIDE_CHATGPT_BTP_A_RETENIR,
  GUIDE_CHATGPT_BTP_AUDIENCE,
  GUIDE_CHATGPT_BTP_AUTHOR_BIO,
  GUIDE_CHATGPT_BTP_AVANT_APRES,
  GUIDE_CHATGPT_BTP_CHECKLIST,
  GUIDE_CHATGPT_BTP_EDITIONS_ANTERIEURES,
  GUIDE_CHATGPT_BTP_EN_BREF,
  GUIDE_CHATGPT_BTP_FAQ,
  GUIDE_CHATGPT_BTP_FEATURES,
  GUIDE_CHATGPT_BTP_FORMATION_CODE,
  GUIDE_CHATGPT_BTP_H1,
  GUIDE_CHATGPT_BTP_INTRO,
  GUIDE_CHATGPT_BTP_INTRO_SECOND,
  GUIDE_CHATGPT_BTP_PARCOURS,
  GUIDE_CHATGPT_BTP_PATH,
  GUIDE_CHATGPT_BTP_RESSOURCES_LINKS,
  GUIDE_CHATGPT_BTP_SOMMAIRE_PDF,
  GUIDE_CHATGPT_BTP_STATS,
  GUIDE_CHATGPT_BTP_V9_NOUVEAUTES,
  GUIDE_CHATGPT_BTP_WEB_SOMMAIRE,
} from '@/lib/guide-chatgpt-btp-landing-content';
import { LINKS } from '@/lib/internal-links';
import { getMaillageRessourceConfig } from '@/lib/maillage-ressources';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER } from '@/lib/ofc-section-classes';
import { PHOTOS } from '@/lib/photos';
import { SCHEMA_LINKEDIN_PROFILE_URL } from '@/lib/schema-constants';
import { siteGuideOgAlt, siteGuidePdfFileName } from '@/lib/schema/guide';
import { GUIDES, formatSiteGuideDateFr } from '@/lib/site-config';

const guide = GUIDES.chatgpt;
const PATH = GUIDE_CHATGPT_BTP_PATH;

const BTN_PRIMARY =
  'inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#0755E8] px-5 py-2.5 text-sm font-semibold text-white motion-safe:transition-[transform,background-color] motion-safe:duration-200 motion-safe:hover:-translate-y-px motion-safe:hover:bg-[#0648c7] motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0755E8] sm:w-auto';

const BTN_SECONDARY =
  'inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg border border-[#0755E8] bg-white px-5 py-2.5 text-sm font-semibold text-[#0755E8] motion-safe:transition-[transform,background-color] motion-safe:duration-200 motion-safe:hover:-translate-y-px motion-safe:hover:bg-[#F5F9FF] motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0755E8] sm:w-auto';

const BANDEAU_ICONS = [FileText, Layers, Gift, FileText] as const;

const AUDIENCE_ICONS = [HardHat, Users, Briefcase, ClipboardList, UserCog, Building2] as const;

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

const PRESENTATION_BULLETS = [
  'Prise en main Chat et mode Work avec la méthode CRAFT.',
  'Démonstration pas à pas d’un compte rendu de chantier.',
  'Dix prompts métier prêts à copier pour les livrables récurrents.',
  'Projets, skills, Espace, plugins et tâches planifiées sur des cas chantier.',
  'Sécurité, RGPD, comparatif Claude / ChatGPT et plan sur 30 jours.',
] as const;

const NOUVEAUTES_VISUAL = {
  src: guide.ogImageWebp,
  alt: 'Couverture du guide ChatGPT BTP — conducteur de travaux augmenté',
  width: 1200,
  height: 630,
} as const;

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

function guideChatgptFaqItems(): readonly FAQItem[] {
  return GUIDE_CHATGPT_BTP_FAQ.map((item) => ({
    q: item.question,
    a:
      item.question === 'Existe-t-il le même guide pour Claude ?'
        ? `Oui : <a href="${LINKS.guideClaudeBtpConducteur}">le guide Claude BTP</a> (gratuit, PDF).`
        : item.answer,
  }));
}

export function GuideChatgptBtpLandingPage() {
  const maillage = getMaillageRessourceConfig(PATH);
  const formation = getFormationByCode(GUIDE_CHATGPT_BTP_FORMATION_CODE);
  const pdfFileName = siteGuidePdfFileName(guide);
  const editionLabel = `${guide.version} · ${editionFooterLabel()}`;

  return (
    <div className="accueil-maquette min-h-screen bg-white">
      {/* Hero */}
      <section
        id="guide-chatgpt-hero"
        className="relative overflow-hidden bg-white"
        aria-labelledby="hero-guide-chatgpt-btp"
      >
        <div className={`${OFC_SECTION_INNER} accueil-maquette__inner relative px-4 py-8 sm:px-6 md:py-10 lg:px-8`}>
          <div className="grid min-w-0 items-center gap-8 lg:grid-cols-[minmax(0,0.48fr)_minmax(0,0.52fr)] lg:gap-10">
            <div className="min-w-0">
              <p className="inline-block rounded-full bg-[#EAF3FF] px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#081A3D] sm:text-[11px]">
                Ressource gratuite · BTP
              </p>
              <h1
                id="hero-guide-chatgpt-btp"
                className="mt-3 font-display text-[clamp(1.35rem,1rem+1.35vw,2.25rem)] font-extrabold leading-[1.14] tracking-tight text-[#081A3D] text-balance"
              >
                {GUIDE_CHATGPT_BTP_H1}
              </h1>
              <p className="mt-3 max-w-xl text-[0.9375rem] leading-[1.65] text-ofc-ink-muted md:text-base">
                {GUIDE_CHATGPT_BTP_INTRO}
              </p>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ofc-ink-muted">
                {GUIDE_CHATGPT_BTP_INTRO_SECOND}
              </p>
              <p
                id="en-bref"
                className="mt-4 rounded-xl border border-[#DAE3F0] bg-[#F8FAFC] px-4 py-3 text-sm leading-relaxed text-[#081A3D]"
              >
                <span className="font-display text-xs font-bold uppercase tracking-wide text-[#0755E8]">En bref</span>
                <span className="mt-1 block">{GUIDE_CHATGPT_BTP_EN_BREF}</span>
              </p>
              <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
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
                Gratuit · Sans inscription · {editionLabel} · {guide.pages} pages · PDF {guide.pdfSize}
              </p>
            </div>

            <figure className="relative mx-auto w-full max-w-[300px] lg:mx-0 lg:max-w-[360px]">
              <div className="absolute -inset-4 overflow-hidden rounded-3xl" aria-hidden>
                <Image
                  src={PHOTOS.aProposExperienceChantier.src}
                  alt=""
                  width={PHOTOS.aProposExperienceChantier.width}
                  height={PHOTOS.aProposExperienceChantier.height}
                  className="h-full w-full object-cover"
                  sizes="360px"
                />
                <div className="absolute inset-0 bg-[#EAF3FF]/85" />
              </div>
              <div className="relative rotate-[-2deg] overflow-hidden rounded-2xl bg-[#F5F9FF] shadow-ofc-md ring-1 ring-[#DAE3F0] motion-safe:transition-transform motion-safe:hover:rotate-0">
                <Image
                  src={guide.ogImageWebp}
                  alt={siteGuideOgAlt(guide)}
                  width={1200}
                  height={630}
                  className="h-auto w-full object-cover"
                  sizes="(max-width: 1024px) 300px, 360px"
                  priority
                  quality={80}
                />
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* Bandeau chiffres clés */}
      <section
        className="border-y border-[#377CF3]/10 bg-[#EAF3FF] py-4 md:py-5"
        aria-label="Le guide en un coup d’œil"
      >
        <div className={`${OFC_SECTION_INNER} accueil-maquette__inner px-4 sm:px-6 lg:px-8`}>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-0">
            {GUIDE_CHATGPT_BTP_STATS.map(({ k, v }, idx) => {
              const Icon = BANDEAU_ICONS[idx] ?? FileText;
              return (
                <li
                  key={k}
                  className="flex min-w-0 items-start gap-3 md:border-r md:border-[#377CF3]/15 md:px-4 last:md:border-r-0"
                >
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

      {/* Sommaire page */}
      <AccueilMaquetteSection tone="white" aria-labelledby="guide-sommaire-web">
        <nav className="mx-auto max-w-3xl rounded-xl border border-[#DAE3F0] bg-white p-5 shadow-sm">
          <h2 id="guide-sommaire-web" className="font-display text-base font-bold text-[#081A3D]">
            Sommaire de la page
          </h2>
          <ol className="mt-3 columns-1 gap-x-8 text-sm sm:columns-2">
            {GUIDE_CHATGPT_BTP_WEB_SOMMAIRE.map((item) => (
              <li key={item.id} className="mb-1.5 break-inside-avoid">
                <a href={`#${item.id}`} className={`${OFC_LINK} font-medium`}>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </AccueilMaquetteSection>

      {/* Présentation */}
      <AccueilMaquetteSection
        id="presentation-guide-chatgpt"
        tone="muted"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="presentation-guide-chatgpt-title"
      >
        <div className="mx-auto max-w-3xl">
          <h2
            id="presentation-guide-chatgpt-title"
            className="font-display text-xl font-extrabold text-[#081A3D] md:text-2xl"
          >
            Que contient le guide ChatGPT BTP ?
          </h2>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-ofc-ink-muted md:text-[0.9375rem]">
            <p>
              Vous y trouvez la prise en main (Chat et Work), la méthode CRAFT, une démonstration de compte rendu, dix
              prompts chantier, puis projets, skills, Espace partagé, plugins, navigation assistée, application de
              bureau, Codex et usages dans Excel, Word et PowerPoint.
            </p>
            <ul className="list-disc space-y-2 pl-5 text-[#081A3D]">
              {PRESENTATION_BULLETS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              Des chapitres dédiés couvrent la sécurité des données, le RGPD, un comparatif Claude / ChatGPT, les grilles
              tarifaires relevées fin novembre 2026 et un plan sur 30 jours pour installer des routines fiables dans
              l&apos;équipe travaux.
            </p>
            <p className="text-xs text-ofc-ink-subtle">
              Mis à jour le {formatSiteGuideDateFr(guide.dateModified)} — {guide.version} — {guide.pages} pages.
            </p>
          </div>
        </div>
      </AccueilMaquetteSection>

      {/* Fonctionnalités */}
      <AccueilMaquetteSection
        id="fonctionnalites-chatgpt"
        tone="white"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="fonctionnalites-chatgpt-title"
      >
        <AccueilMaquetteHeading
          id="fonctionnalites-chatgpt-title"
          title="Les fonctionnalités de ChatGPT appliquées au BTP"
          description="Des usages concrets et opérationnels pour vos missions de chantier et vos documents."
        />
        <p className="mx-auto mt-2 max-w-2xl text-center text-xs text-ofc-ink-muted">
          Toutes les briques ne sont pas incluses dans chaque abonnement. Le guide détaille les conditions ; synthèse
          ci-dessous.
        </p>
        <RevealGroupShell
          as="ul"
          itemAs="li"
          className="accueil-maquette__grid !mt-6 grid list-none gap-3 sm:grid-cols-2 lg:grid-cols-4"
          staggerMs={ACCUEIL_MOTION_REVEAL.staggerMs}
          distance={ACCUEIL_MOTION_REVEAL.distance}
        >
          {GUIDE_CHATGPT_BTP_FEATURES.map((row) => {
            const Icon = FEATURE_ICON_BY_NAME[row.name] ?? MessageSquare;
            return (
              <article
                key={row.name}
                className="flex h-full min-h-[10.5rem] flex-col rounded-xl border border-[#DAE3F0] bg-white p-4 shadow-sm"
              >
                <span className="accueil-maquette-card__icon flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF3FF] text-[#0755E8]">
                  <Icon className="h-[1.375rem] w-[1.375rem]" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                </span>
                <h3 className="mt-2.5 font-display text-[0.9375rem] font-bold leading-snug text-[#081A3D]">{row.name}</h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-ofc-ink-muted">{row.usage}</p>
                <p className="mt-2 text-[10px] leading-snug text-ofc-ink-subtle">{row.note}</p>
              </article>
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
        <RevealShell distance={ACCUEIL_MOTION_REVEAL.distance}>
          <div className="overflow-hidden rounded-2xl border border-[#DAE3F0] bg-white shadow-sm">
            <div className="grid gap-6 p-5 md:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)_auto] lg:items-center lg:gap-8">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0755E8] sm:text-[11px]">
                  Nouveautés {guide.version}
                </p>
                <h2 id="nouveautes-v9-title" className="mt-2 font-display text-xl font-extrabold text-[#081A3D] md:text-2xl">
                  Ce qui change dans cette nouvelle version
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ofc-ink-muted md:text-[0.9375rem]">
                  La V9 enrichit le socle des éditions précédentes. Les thèmes ci-dessous sont ceux mis à jour dans le PDF
                  de novembre 2026.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-[#081A3D]">
                  {GUIDE_CHATGPT_BTP_V9_NOUVEAUTES.map((line) => (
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
              <figure className="relative mx-auto w-full max-w-md overflow-hidden rounded-xl border border-[#DAE3F0] bg-[#F5F9FF]">
                <Image
                  src={NOUVEAUTES_VISUAL.src}
                  alt={NOUVEAUTES_VISUAL.alt}
                  width={NOUVEAUTES_VISUAL.width}
                  height={NOUVEAUTES_VISUAL.height}
                  className="h-auto w-full object-cover"
                  sizes="(max-width: 1024px) 100vw, 320px"
                  loading="lazy"
                  quality={72}
                />
              </figure>
              <div className="flex shrink-0 flex-col items-stretch gap-2 sm:min-w-[14rem] lg:items-end">
                <a href={guide.pdfPath} download={pdfFileName} className={BTN_PRIMARY} data-cta="guide-chatgpt-download-v9">
                  <Download className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                  Télécharger le guide PDF
                </a>
                <p className="text-center text-xs text-ofc-ink-muted lg:text-right">
                  {guide.pages} pages · PDF {guide.pdfSize} · {editionLabel}
                </p>
              </div>
            </div>
          </div>
        </RevealShell>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {GUIDE_CHATGPT_BTP_EDITIONS_ANTERIEURES.map((t) => (
            <li key={t} className="rounded-xl border border-[#DAE3F0] bg-white p-4 text-sm text-[#081A3D] shadow-sm">
              <p className="text-[10px] font-bold uppercase tracking-wide text-ofc-ink-subtle">Déjà au cœur du guide</p>
              <p className="mt-1 font-medium">{t}</p>
            </li>
          ))}
        </ul>
      </AccueilMaquetteSection>

      {/* Prompts */}
      <AccueilMaquetteSection
        id="prompts-chantier"
        tone="white"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="prompts-chantier-title"
      >
        <AccueilMaquetteHeading
          id="prompts-chantier-title"
          title="Votre bibliothèque de prompts métier"
          description="Des modèles prêts à l'emploi pour gagner du temps sur vos documents du quotidien."
        />
        <p className="mx-auto mt-2 max-w-2xl text-center text-xs text-ofc-ink-muted">
          Contenu aligné sur le PDF (p. 7). Remplacez les [crochets], joignez vos pièces, relisez avant envoi.
        </p>
        <GuideClaudePromptsMaquette prompts={GUIDE_CONDUCTEUR_PROMPTS} />
      </AccueilMaquetteSection>

      {/* Parcours 4 parties */}
      <AccueilMaquetteSection
        id="parcours-sommaire"
        tone="muted"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="parcours-sommaire-title"
      >
        <AccueilMaquetteHeading
          id="parcours-sommaire-title"
          title="Le sommaire du guide"
          description="Quatre parties pour passer de la prise en main au déploiement en entreprise."
        />
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {GUIDE_CHATGPT_BTP_PARCOURS.map((step) => (
            <li key={step.step}>
              <a
                href={`#${step.anchor}`}
                className="group flex h-full flex-col rounded-xl border border-[#DAE3F0] bg-white p-4 shadow-sm motion-safe:transition-shadow motion-safe:hover:shadow-md"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0755E8] text-sm font-bold text-white">
                  {step.step}
                </span>
                <h3 className="mt-3 font-display text-sm font-bold text-[#081A3D]">{step.title}</h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-ofc-ink-muted">{step.description}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0755E8]">
                  Voir le détail
                  <ArrowRight
                    className="h-3.5 w-3.5 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
                    strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE}
                    aria-hidden
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </AccueilMaquetteSection>

      {/* Sommaire PDF détaillé */}
      <AccueilMaquetteSection
        id="sommaire-pdf"
        tone="white"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="sommaire-pdf-chatgpt-title"
      >
        <div className="mx-auto max-w-3xl">
          <h2 id="sommaire-pdf-chatgpt-title" className="font-display text-xl font-extrabold text-[#081A3D] md:text-2xl">
            Sommaire du guide PDF
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ofc-ink-muted">
            Organisation en quatre parties. Les numéros de page renvoient au fichier « {pdfFileName} » ({guide.version}
            ).
          </p>
          <div className="mt-8 space-y-8">
            {GUIDE_CHATGPT_BTP_SOMMAIRE_PDF.map((bloc) => (
              <div key={bloc.rubrique}>
                <h3 className="font-display text-base font-bold text-[#081A3D]">{bloc.rubrique}</h3>
                <ul className="mt-3 space-y-2">
                  {bloc.items.map((item) => (
                    <li
                      key={`${bloc.rubrique}-${item.page}-${item.label.slice(0, 32)}`}
                      className="rounded-xl border border-[#DAE3F0] bg-[#F8FAFC] p-4 text-sm text-ofc-ink-muted"
                    >
                      <span className="font-semibold text-[#0755E8]">p. {item.page}</span>
                      {' — '}
                      {item.label}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </AccueilMaquetteSection>

      {/* Avant / après */}
      <AccueilMaquetteSection
        id="exemple-avant-apres"
        tone="muted"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="exemple-avant-apres-title"
      >
        <AccueilMaquetteHeading
          id="exemple-avant-apres-title"
          title="Démonstration : compte rendu de chantier"
          description="Illustration alignée sur l'exemple fictif du PDF (chantier « Groupe scolaire des Tilleuls »)."
        />
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[#DAE3F0] bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wide text-ofc-ink-subtle">Avant</p>
            <p className="mt-2 text-sm leading-relaxed text-[#081A3D]">{GUIDE_CHATGPT_BTP_AVANT_APRES.avant}</p>
          </div>
          <div className="rounded-xl border border-[#0755E8]/40 bg-white p-5 shadow-sm ring-1 ring-[#0755E8]/20">
            <p className="text-xs font-bold uppercase tracking-wide text-[#0755E8]">Après — avec vigilance</p>
            <p className="mt-2 text-sm leading-relaxed text-[#081A3D]">{GUIDE_CHATGPT_BTP_AVANT_APRES.apres}</p>
          </div>
        </div>
      </AccueilMaquetteSection>

      {/* Piège */}
      <AccueilMaquetteSection
        id="piege"
        tone="white"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="piege-title"
      >
        <div className="mx-auto max-w-3xl">
          <h2 id="piege-title" className="font-display text-xl font-extrabold text-[#081A3D] md:text-2xl">
            Le piège à connaître : relire chaque ligne
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ofc-ink-muted md:text-[0.9375rem]">
            Dans la démonstration du guide, ChatGPT ajoute parfois une action qui ne figurait pas dans vos notes —
            formulation plausible, mais fausse. La relecture ligne par ligne reste obligatoire : validez les faits, les
            dates, les entreprises citées et les réserves avant tout envoi ou archivage dans le dossier chantier.
          </p>
        </div>
      </AccueilMaquetteSection>

      {/* Checklist + prudence */}
      <AccueilMaquetteSection
        id="checklist-prudence"
        tone="muted"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="checklist-prudence-title"
      >
        <div className="mx-auto max-w-3xl">
          <h2 id="checklist-prudence-title" className="font-display text-xl font-extrabold text-[#081A3D] md:text-2xl">
            Les règles de prudence
          </h2>
          <p className="mt-2 text-sm text-ofc-ink-muted">
            Comptes entreprise, interdiction des pièces confidentielles non anonymisées, double contrôle des montants ou
            des délais, vérification des références réglementaires : ces règles valent pour chaque livrable IA, du
            courrier à la synthèse de CCTP.
          </p>
          <h3 className="mt-6 font-display text-base font-bold text-[#081A3D]">Checklist « Es-tu sûr ? »</h3>
          <p className="mt-1 text-sm text-ofc-ink-muted">
            Les livrables générés sont des documents de travail : ils doivent être contrôlés avant diffusion.
          </p>
          <ul className="mt-5 space-y-2">
            {GUIDE_CHATGPT_BTP_CHECKLIST.map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-xl border border-[#DAE3F0] bg-white px-4 py-3 text-sm text-[#081A3D]"
              >
                <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0755E8]" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </AccueilMaquetteSection>

      {/* À retenir */}
      <AccueilMaquetteSection
        id="a-retenir"
        tone="white"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="a-retenir-title"
      >
        <div className="mx-auto max-w-3xl">
          <h2 id="a-retenir-title" className="font-display text-xl font-extrabold text-[#081A3D] md:text-2xl">
            À retenir
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ofc-ink-muted md:text-[0.9375rem]">
            {GUIDE_CHATGPT_BTP_A_RETENIR.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </AccueilMaquetteSection>

      {/* Audience */}
      <AccueilMaquetteSection
        id="audience-chatgpt"
        tone="muted"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="audience-chatgpt-title"
      >
        <AccueilMaquetteHeading id="audience-chatgpt-title" title="Pour qui est ce guide ?" />
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDE_CHATGPT_BTP_AUDIENCE.map((card, idx) => {
            const Icon = AUDIENCE_ICONS[idx] ?? HardHat;
            return (
              <li key={card.title} className="flex gap-3 rounded-xl border border-[#DAE3F0] bg-white p-4 shadow-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF3FF] text-[#0755E8]">
                  <Icon className="h-5 w-5" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-[#081A3D]">{card.title}</p>
                  <p className="mt-0.5 text-xs text-ofc-ink-muted">{card.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </AccueilMaquetteSection>

      {/* Laure */}
      <AccueilMaquetteSection tone="white" aria-labelledby="about-laure-chatgpt">
        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-[200px_1fr] md:items-center">
          <div className="relative mx-auto aspect-square w-full max-w-[200px] overflow-hidden rounded-2xl border border-[#DAE3F0] shadow-sm">
            <Image
              src={PHOTOS.siteAvatar.src}
              alt={PHOTOS.siteAvatar.alt}
              width={400}
              height={400}
              className="h-full w-full object-cover"
              sizes="200px"
              loading="lazy"
              quality={70}
            />
          </div>
          <div>
            <h2 id="about-laure-chatgpt" className="font-display text-xl font-extrabold text-[#081A3D] md:text-2xl">
              Qui est Laure Olivié ?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ofc-ink-muted md:text-base">
              Formatrice IA spécialisée BTP — Laure Olivié, organisme certifié Qualiopi. Sessions avec la FFB, le CNAM et
              de nombreuses PME du bâtiment en Île-de-France.
            </p>
            <p className="mt-2 text-sm font-semibold text-[#081A3D]">
              {formatNoteSatisfactionAffichageComplet()} · Qualiopi · Constructys
            </p>
            <p className="mt-2 text-xs font-medium text-ofc-ink-subtle">Références : FFB · CNAM</p>
          </div>
        </div>
      </AccueilMaquetteSection>

      {/* Formation associée */}
      {formation ? (
        <AccueilMaquetteSection
          id="formation-associee"
          tone="muted"
          className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
          aria-labelledby="formation-associee-title"
        >
          <div className="overflow-hidden rounded-2xl border border-[#DAE3F0] bg-[#EAF3FF]/60 shadow-sm">
            <div className="grid gap-0 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] lg:items-stretch">
              <div className="relative min-h-[12rem] bg-[#EAF3FF] lg:min-h-[16rem]">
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
              <div className="flex flex-col bg-white p-5 md:p-8">
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0755E8]">Formation associée</p>
                <h2
                  id="formation-associee-title"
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
                <p className="mt-4 text-sm leading-relaxed text-ofc-ink-muted">
                  Pour aller au-delà du PDF, la formation IA et conduite de travaux permet de pratiquer en présentiel en
                  Île-de-France sur vos dossiers anonymisés — Débutant, Avancé et Approfondi, inter ou intra. Prise en
                  charge OPCO/Constructys selon éligibilité.
                </p>
                <div className="mt-6 flex flex-col flex-wrap gap-2.5 sm:flex-row">
                  <Link href={formationHref(formation)} className={BTN_PRIMARY} data-cta="guide-chatgpt-formation">
                    Découvrir la formation
                    <ArrowRight className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                  </Link>
                  <CtaDevis
                    href={`${LINKS.contact}?formation=ia-conduite-travaux-suivi-chantier`}
                    variant="secondary"
                    className={`${BTN_SECONDARY} !border-[#DAE3F0]`}
                  />
                </div>
              </div>
            </div>
          </div>
        </AccueilMaquetteSection>
      ) : null}

      {/* Auteur */}
      <AccueilMaquetteSection
        id="auteur"
        tone="white"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="guide-author"
      >
        <div className="mx-auto max-w-3xl rounded-xl border border-[#DAE3F0] bg-white p-6 shadow-sm">
          <h2 id="guide-author" className="font-display text-lg font-bold text-[#081A3D]">
            Qui a écrit ce guide ?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ofc-ink-muted md:text-base">{GUIDE_CHATGPT_BTP_AUTHOR_BIO}</p>
        </div>
      </AccueilMaquetteSection>

      {/* FAQ */}
      <AccueilMaquetteSection
        id="faq"
        tone="muted"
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

      {/* Historique */}
      <AccueilMaquetteSection
        id="historique"
        tone="white"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="guide-changelog"
      >
        <div className="mx-auto max-w-3xl">
          <h2 id="guide-changelog" className="font-display text-lg font-bold text-[#081A3D]">
            Historique des mises à jour
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-ofc-ink-muted">
            {guide.changelog.map((entry) => (
              <li key={`${entry.date}-${entry.text.slice(0, 24)}`}>
                <time dateTime={entry.date}>{formatSiteGuideDateFr(entry.date)}</time>
                {' — '}
                {entry.text}
              </li>
            ))}
          </ul>
        </div>
      </AccueilMaquetteSection>

      {/* Ressources complémentaires — cartes */}
      <AccueilMaquetteSection
        id="ressources-complementaires"
        tone="muted"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="ressources-complementaires-title"
      >
        <AccueilMaquetteHeading
          id="ressources-complementaires-title"
          title="Ressources complémentaires"
          description="Guides, tutoriels et formations pour poursuivre votre montée en compétences IA."
        />
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDE_CHATGPT_BTP_RESSOURCES_LINKS.slice(0, 6).map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="accueil-maquette-card--interactive group flex h-full min-h-[7rem] flex-col rounded-xl border border-[#DAE3F0] bg-white p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF3FF] text-[#0755E8]">
                    <FileText className="h-5 w-5" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                  </span>
                  <AccueilMaquetteArrowButton className="!h-9 !w-9 opacity-90" />
                </div>
                <p className="mt-2 font-display text-sm font-bold leading-snug text-[#081A3D]">{link.label}</p>
              </Link>
            </li>
          ))}
        </ul>
        <ul className="mx-auto mt-4 max-w-3xl space-y-2 text-sm">
          {GUIDE_CHATGPT_BTP_RESSOURCES_LINKS.slice(6).map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={OFC_LINK}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </AccueilMaquetteSection>

      {maillage ? (
        <AccueilMaquetteSection tone="white">
          <MaillageRessourceFromConfig
            config={maillage}
            currentPath={PATH}
            excludeHrefs={[LINKS.ressourcesTutos, LINKS.formations]}
          />
        </AccueilMaquetteSection>
      ) : null}

      {/* CTA final */}
      <section className="bg-white py-8 md:py-10" aria-labelledby="guide-chatgpt-cta-final">
        <div className={`${OFC_SECTION_INNER} accueil-maquette__inner px-4 sm:px-6 lg:px-8`}>
          <div className="relative overflow-hidden rounded-2xl bg-[#071B42] p-6 md:p-8">
            <div className="relative z-10 max-w-xl">
              <h2 id="guide-chatgpt-cta-final" className="font-display text-xl font-extrabold text-white md:text-2xl">
                Vous souhaitez intégrer ChatGPT dans votre entreprise du BTP ?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/90 md:text-[0.9375rem]">
                Échangeons sur vos besoins et vos cas d&apos;usage métier pour construire une formation adaptée à vos
                équipes — présentiel en Île-de-France.
              </p>
              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <RdvLink
                  origin="ressources-guide-chatgpt-btp-contact-rdv-page-calendly"
                  data-cta="visio-guide-chatgpt"
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0755E8] hover:bg-white/95 sm:w-auto"
                />
                <CtaDevis
                  variant="secondary"
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border-2 border-white bg-transparent px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 sm:w-auto"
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