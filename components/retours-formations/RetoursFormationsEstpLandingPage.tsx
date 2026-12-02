import Image from 'next/image';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  Download,
  FileText,
  GraduationCap,
  MapPin,
  MessageSquare,
  Shield,
  Sparkles,
  Timer,
  Users,
  Wand2,
} from 'lucide-react';
import { CtaDevis } from '@/components/CtaDevis';
import { CtaVisio } from '@/components/CtaVisio';
import { CopyPromptButton } from '@/components/CopyPromptButton';
import { EdubimCarousel } from '@/components/retours-formations/EdubimCarousel';
import {
  ACCUEIL_MAQUETTE_ICON_STROKE,
} from '@/components/landing/accueil/accueil-maquette-icons';
import {
  AccueilMaquetteHeading,
  AccueilMaquetteSection,
} from '@/components/landing/accueil/AccueilMaquetteSection';
import { AccueilFaqMaquetteList } from '@/components/landing/accueil/AccueilFaqMaquetteList';
import { RevealGroupShell, RevealShell } from '@/components/motion/RevealShell';
import { formationHref, getFormationByCode, libelleDureeFormation, libelleEffectifFormation } from '@/data/formations';
import {
  EDUBIM_2026_ASSETS,
  formatRetourFormationFileSize,
  getRetourFormationBySlug,
  RETOURS_FORMATIONS_HUB_LINKS,
} from '@/lib/retours-formations';
import {
  EDUBIM_CONCEPT_CARDS,
  EDUBIM_DEMONSTRATIONS,
  EDUBIM_EN_BREF,
  EDUBIM_FAQ,
  EDUBIM_HIGHLIGHT_PHRASE,
  EDUBIM_HERO,
  EDUBIM_PEDAGOGY_COLUMNS,
  EDUBIM_PROMPTS,
  EDUBIM_RESSOURCES_COMPLEMENTAIRES,
  EDUBIM_RCTFCC,
  EDUBIM_SOMMAIRE,
  EDUBIM_STATS,
  EDUBIM_CARROUSEL_SLIDES,
  EDUBIM_CAS_PRATIQUE,
  EDUBIM_VIGILANCE_CHECKLIST,
  EDUBIM_VIGILANCE_EXAMPLES,
} from '@/lib/retours-formations-edubim-content';
import { LINKS } from '@/lib/internal-links';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER } from '@/lib/ofc-section-classes';
import { PHOTOS } from '@/lib/photos';
import { SCHEMA_LINKEDIN_PROFILE_URL } from '@/lib/schema-constants';
import { SITE } from '@/lib/site-config';
import { QualiopiBadge } from '@/components/QualiopiLogo';

const BTN_PRIMARY =
  'inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#377CF3] px-5 py-2.5 text-sm font-semibold text-white motion-safe:transition-[transform,background-color] motion-safe:duration-200 motion-safe:hover:-translate-y-px motion-safe:hover:bg-[#2868d9] motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3] sm:w-auto';

const BTN_SECONDARY =
  'inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#377CF3] bg-white px-5 py-2.5 text-sm font-semibold text-[#377CF3] motion-safe:transition-[transform,background-color] motion-safe:duration-200 motion-safe:hover:-translate-y-px motion-safe:hover:bg-[#EFF6FF] motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3] sm:w-auto';

const STAT_ICONS = [Timer, Sparkles, MessageSquare, Wand2] as const;

const FORMATION_CODE = 'NIV-03';

export function RetoursFormationsEstpLandingPage() {
  const formation = getFormationByCode(FORMATION_CODE);
  const intervention = getRetourFormationBySlug('estp-edubim-2026');
  const logoAlt = intervention?.logoAlt ?? 'Logo ESTP — École d’ingénieurs accueillant EduBIM 2026 à Cachan';
  const coverAlt =
    intervention?.coverAlt ??
    'Atelier EduBIM 2026 de Laure Olivié : intelligence artificielle et gestion de chantier';

  return (
    <div className="accueil-maquette min-h-screen bg-white">
      {/* Hero */}
      <section
        id="presentation"
        className="relative scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)] overflow-hidden bg-gradient-to-b from-[#EAF3FF] via-[#F5F9FF] to-white"
        aria-labelledby="hero-edubim"
      >
        <div className={`${OFC_SECTION_INNER} relative px-4 py-10 sm:px-6 md:py-14 lg:px-8 lg:py-16`}>
          <div className="grid min-w-0 items-center gap-8 sm:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,28rem)] lg:gap-12">
            <RevealShell className="min-w-0">
              <p className="inline-block rounded-full bg-white/90 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#377CF3] shadow-sm ring-1 ring-[#377CF3]/15 sm:text-[11px]">
                {EDUBIM_HERO.badge}
              </p>
              <h1
                id="hero-edubim"
                className="mt-4 font-display text-[clamp(1.35rem,1rem+1.2vw,2.1rem)] font-extrabold leading-[1.14] tracking-tight text-[#081A3D] text-balance"
              >
                {EDUBIM_HERO.h1}
              </h1>
              <p className="mt-3 max-w-xl text-base font-medium text-[#377CF3]">{EDUBIM_HERO.subtitle}</p>
              {EDUBIM_HERO.intro.map((p) => (
                <p key={p.slice(0, 24)} className="mt-3 max-w-xl text-sm leading-relaxed text-ofc-ink-muted md:text-[0.9375rem]">
                  {p}
                </p>
              ))}
              <p
                id="en-bref"
                className="mt-4 max-w-xl rounded-xl border border-[#DAE3F0] bg-white/90 px-4 py-3 text-sm leading-relaxed text-[#081A3D] shadow-sm"
              >
                <span className="font-display text-xs font-bold uppercase tracking-wide text-[#377CF3]">En bref</span>
                <span className="mt-1 block text-ofc-ink-muted">{EDUBIM_EN_BREF}</span>
                <span className="mt-2 block text-sm">
                  <Link
                    href={RETOURS_FORMATIONS_HUB_LINKS.formationCdt}
                    className="font-semibold text-[#377CF3] hover:underline"
                  >
                    Formation IA conduite de travaux
                  </Link>
                  {' · '}
                  <Link href={RETOURS_FORMATIONS_HUB_LINKS.hub} className="font-semibold text-[#377CF3] hover:underline">
                    Autres retours de formation
                  </Link>
                </span>
              </p>
              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <Link href="#supports" className={BTN_PRIMARY}>
                  <Download className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                  Télécharger les supports
                </Link>
                <Link href={LINKS.formations} className={BTN_SECONDARY}>
                  Découvrir nos formations IA BTP
                  <ArrowRight className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                </Link>
              </div>
              <p className="mt-3 text-xs text-ofc-ink-muted">{EDUBIM_HERO.micro}</p>
            </RevealShell>
            <RevealShell className="flex flex-col items-center gap-4" delay={80}>
              <figure className="w-full max-w-[280px] rounded-2xl border border-[#DAE3F0] bg-white p-4 shadow-sm">
                <Image
                  src="/images/retours-formations/edubim-2026/logo-estp.webp"
                  alt={logoAlt}
                  width={520}
                  height={200}
                  className="h-auto w-full object-contain"
                  sizes="280px"
                  priority
                />
              </figure>
              <figure className="w-full max-w-[300px] overflow-hidden rounded-2xl border border-[#DAE3F0] bg-[#F5F9FF] shadow-ofc-md ring-1 ring-[#DAE3F0]">
                <Image
                  src="/images/retours-formations/edubim-2026/carrousel-cover.webp"
                  alt={coverAlt}
                  width={800}
                  height={500}
                  className="h-auto w-full object-contain"
                  sizes="300px"
                />
              </figure>
            </RevealShell>
          </div>
        </div>
      </section>

      <section className="border-y border-[#377CF3]/10 bg-[#EAF3FF] py-5 md:py-6" aria-label="Chiffres clés de l’atelier">
        <div className={`${OFC_SECTION_INNER} px-4 sm:px-6 lg:px-8`}>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-0">
            {EDUBIM_STATS.map(({ k, v }, idx) => {
              const Icon = STAT_ICONS[idx] ?? FileText;
              return (
                <li
                  key={v}
                  className="flex min-w-0 items-start gap-3 md:border-r md:border-[#377CF3]/15 md:px-5 last:md:border-r-0"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#377CF3] shadow-sm ring-1 ring-[#377CF3]/15">
                    <Icon className="h-5 w-5" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold text-[#101936] md:text-base">{k}</p>
                    <p className="mt-0.5 text-xs text-ofc-ink-muted md:text-sm">{v}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <AccueilMaquetteSection tone="white" aria-labelledby="sommaire-edubim">
        <nav className="mx-auto max-w-3xl rounded-xl border border-[#DAE3F0] bg-white p-5 shadow-sm">
          <h2 id="sommaire-edubim" className="font-display text-base font-bold text-[#081A3D]">
            Sommaire de la page
          </h2>
          <ol className="mt-3 columns-1 gap-x-8 text-sm sm:columns-2">
            {EDUBIM_SOMMAIRE.map((item) => (
              <li key={item.id} className="mb-1.5 break-inside-avoid">
                <a href={`#${item.id}`} className={`${OFC_LINK} font-medium`}>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </AccueilMaquetteSection>

      <AccueilMaquetteSection
        tone="muted"
        aria-labelledby="contexte-ia-chantier"
      >
        <AccueilMaquetteHeading
          id="contexte-ia-chantier"
          title="Comment intégrer l’intelligence artificielle dans la gestion de chantier ?"
        />
        <div className="prose prose-sm max-w-none text-ofc-ink-muted">
          <p>
            Le conducteur de travaux doit quotidiennement analyser des documents techniques, rédiger des comptes rendus,
            consulter des fournisseurs et coordonner les différents intervenants du chantier.
          </p>
          <p className="mt-3">
            L’intelligence artificielle générative peut l’aider à structurer ces informations, préparer ses documents et
            identifier les points nécessitant une vérification.
          </p>
          <p className="mt-3">
            L’atelier EduBIM 2026 a été construit autour de démonstrations en direct avec ChatGPT et Claude, à partir de
            documents représentatifs des situations rencontrées dans les entreprises du BTP.
          </p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {EDUBIM_PEDAGOGY_COLUMNS.map((col) => (
            <div key={col.title} className="rounded-xl border border-[#DAE3F0] bg-white p-5 shadow-sm">
              <h3 className="font-display text-sm font-bold text-[#081A3D]">{col.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ofc-ink-muted">{col.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 rounded-xl border border-[#377CF3]/25 bg-[#EFF6FF] px-4 py-3 text-center text-sm font-semibold text-[#081A3D]">
          {EDUBIM_HIGHLIGHT_PHRASE}
        </p>
        <p className="mt-4 text-sm">
          <a
            href="https://edubim2026.sciencesconf.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#377CF3] hover:underline"
          >
            Site officiel EduBIM 2026
          </a>
        </p>
      </AccueilMaquetteSection>

      <AccueilMaquetteSection
        id="cas-pratique"
        tone="white"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="cas-pratique-title"
      >
        <AccueilMaquetteHeading
          id="cas-pratique-title"
          title="Un cas pratique de réhabilitation et d’extension d’un groupe scolaire"
        />
        <div className="rounded-xl border border-[#DAE3F0] bg-[#F8FAFC] p-5 md:p-6">
          <ul className="space-y-2 text-sm text-[#081A3D]">
            {EDUBIM_CAS_PRATIQUE.items.map((line) => (
              <li key={line} className="flex gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#377CF3]" aria-hidden />
                <span>{line}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm italic text-ofc-ink-muted">{EDUBIM_CAS_PRATIQUE.disclaimer}</p>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {EDUBIM_2026_ASSETS.chantierFiles.map((f) => (
            <li key={f.fileName} className="rounded-lg border border-[#DAE3F0] bg-white px-4 py-3 text-sm">
              <span className="font-medium text-[#081A3D]">{f.label}</span>
              <span className="ml-2 text-ofc-ink-muted">
                {f.format} · {formatRetourFormationFileSize(f.bytes)}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <a
            href={EDUBIM_2026_ASSETS.dossierZip.href}
            download={EDUBIM_2026_ASSETS.dossierZip.fileName}
            className={BTN_PRIMARY}
          >
            <Download className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
            Télécharger le dossier chantier complet
          </a>
        </div>
      </AccueilMaquetteSection>

      <AccueilMaquetteSection
        id="demonstrations"
        tone="muted"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="demonstrations-title"
      >
        <AccueilMaquetteHeading
          id="demonstrations-title"
          title="Trois applications concrètes de ChatGPT et Claude pour le conducteur de travaux"
        />
        <RevealGroupShell className="grid gap-6 lg:grid-cols-3" staggerMs={60}>
          {EDUBIM_DEMONSTRATIONS.map((demo, demoIndex) => (
            <article
              key={demo.id}
              className="flex flex-col rounded-2xl border border-[#DAE3F0] bg-white p-5 shadow-sm"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#377CF3]">
                DÉMO {String(demoIndex + 1).padStart(2, '0')}
                <span className="sr-only"> — {demo.duration}</span>
              </p>
              <p className="mt-1 text-xs font-semibold text-ofc-ink-muted">{demo.duration}</p>
              <h3 className="mt-2 font-display text-base font-bold text-[#081A3D]">{demo.title}</h3>
              <ul className="mt-3 flex-1 space-y-1 text-sm text-ofc-ink-muted">
                {demo.applications.map((app) => (
                  <li key={app} className="flex gap-2">
                    <span className="text-[#377CF3]" aria-hidden>
                      ·
                    </span>
                    {app}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm">
                <strong className="text-[#081A3D]">Résultat attendu :</strong> {demo.result}
              </p>
              <p className="mt-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-950">
                <strong>Point de vigilance :</strong> {demo.vigilance}
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <Link href={`#${demo.id === 'cr' ? 'prompt-cr' : demo.id === 'cctp' ? 'prompt-cctp' : 'prompt-devis'}`} className={`${BTN_SECONDARY} text-center`}>
                  Copier le prompt
                </Link>
                <a href={demo.skillHref} download className={`${BTN_SECONDARY} text-center`}>
                  Télécharger le skill
                </a>
                <a href={demo.docsHref} download className={`${BTN_SECONDARY} text-center`}>
                  {demo.docsLabel}
                </a>
              </div>
            </article>
          ))}
        </RevealGroupShell>
      </AccueilMaquetteSection>

      <AccueilMaquetteSection
        id="prompts"
        tone="white"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="prompts-title"
      >
        <AccueilMaquetteHeading id="prompts-title" title="Prompts interactifs à copier" />
        <div className="space-y-6">
          {EDUBIM_PROMPTS.map((prompt) => (
            <div
              key={prompt.id}
              id={prompt.id}
              className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)] rounded-xl border border-[#DAE3F0] bg-[#F8FAFC] p-4 md:p-5"
            >
              <h3 className="font-display text-sm font-bold text-[#081A3D]">{prompt.title}</h3>
              <pre className="mt-3 max-h-80 overflow-auto whitespace-pre-wrap rounded-lg border border-[#DAE3F0] bg-white p-4 text-xs leading-relaxed text-[#081A3D]">
                {prompt.text}
              </pre>
              <div className="mt-3">
                <CopyPromptButton text={prompt.text} label="Copier le prompt" />
              </div>
            </div>
          ))}
        </div>
      </AccueilMaquetteSection>

      <AccueilMaquetteSection
        id="rctfcc"
        tone="muted"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="rctfcc-title"
      >
        <AccueilMaquetteHeading
          id="rctfcc-title"
          title="Une méthode de prompt adaptée aux métiers du BTP"
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {EDUBIM_RCTFCC.map((item) => (
            <div key={`${item.letter}-${item.title}`} className="rounded-xl border border-[#DAE3F0] bg-white p-4">
              <p className="font-display text-lg font-extrabold text-[#377CF3]">{item.letter}</p>
              <p className="font-display text-sm font-bold text-[#081A3D]">{item.title}</p>
              <p className="mt-1 text-sm text-ofc-ink-muted">{item.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm leading-relaxed text-ofc-ink-muted">
          Exemple concret : le prompt du compte rendu de chantier ci-dessus reprend chaque lettre de la méthode. Les
          documents sources (fiche chantier, CCTP, notes de réunion et devis) restent indispensables.
        </p>
      </AccueilMaquetteSection>

      <AccueilMaquetteSection
        id="projets-skills"
        tone="white"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="projets-skills-title"
      >
        <AccueilMaquetteHeading
          id="projets-skills-title"
          title="Passer d’une utilisation ponctuelle de l’IA à une méthode de travail"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EDUBIM_CONCEPT_CARDS.map((card) => (
            <div key={card.title} className="rounded-xl border border-[#DAE3F0] bg-[#F8FAFC] p-5">
              <h3 className="font-display text-sm font-bold text-[#377CF3]">{card.title}</h3>
              <p className="mt-2 text-sm text-ofc-ink-muted">{card.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-ofc-ink-muted">
          Les démonstrations de l’atelier n’utilisent pas de connecteur. La disponibilité des fonctionnalités dépend de
          l’outil, de l’offre et des paramètres du compte.
        </p>
        <p className="mt-4 font-display text-sm font-bold text-[#081A3D]">
          Prompt pour tester. Projet pour organiser. Skill pour répéter.
        </p>
      </AccueilMaquetteSection>

      <AccueilMaquetteSection
        id="carrousel"
        tone="muted"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="carrousel-title"
      >
        <AccueilMaquetteHeading
          id="carrousel-title"
          title="L’IA au service du chantier : la méthode"
          description="Les principaux enseignements de l’atelier EduBIM 2026 en 10 slides."
        />
        <EdubimCarousel />
        <ul className="sr-only">
          {EDUBIM_CARROUSEL_SLIDES.map((title, i) => (
            <li key={title}>
              Slide {i + 1} : {title}
            </li>
          ))}
        </ul>
      </AccueilMaquetteSection>

      <AccueilMaquetteSection tone="white" aria-labelledby="vigilance-title">
        <AccueilMaquetteHeading id="vigilance-title" title="L’intelligence artificielle peut se tromper" />
        <VigilanceBlock />
      </AccueilMaquetteSection>

      <AccueilMaquetteSection
        id="supports"
        tone="muted"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="supports-title"
      >
        <AccueilMaquetteHeading
          id="supports-title"
          title="Retrouvez tous les supports de l’atelier EduBIM 2026"
          description="Reproduisez les démonstrations avec ChatGPT ou Claude à partir des documents pédagogiques de l’atelier."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {[EDUBIM_2026_ASSETS.supportPdf, EDUBIM_2026_ASSETS.livretPdf, EDUBIM_2026_ASSETS.dossierZip, EDUBIM_2026_ASSETS.carrouselPdf].map(
            (asset) => (
              <DownloadCard key={asset.label} asset={asset} />
            ),
          )}
        </div>
      </AccueilMaquetteSection>

      <AccueilMaquetteSection tone="white" aria-labelledby="docs-chantier-title">
        <AccueilMaquetteHeading
          id="docs-chantier-title"
          title="Les documents du chantier à utiliser dans les démonstrations"
        />
        <ul className="divide-y divide-[#DAE3F0] rounded-xl border border-[#DAE3F0] bg-white">
          {EDUBIM_2026_ASSETS.chantierFiles.map((f) => (
            <li key={f.fileName} className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium text-[#081A3D]">{f.label}</p>
                <p className="text-xs text-ofc-ink-muted">
                  {f.format} · {formatRetourFormationFileSize(f.bytes)}
                </p>
              </div>
              <a
                href={f.href}
                download={f.fileName}
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-[#377CF3] px-4 py-2 text-sm font-semibold text-[#377CF3] hover:bg-[#EFF6FF]"
              >
                <Download className="h-4 w-4" aria-hidden />
                Télécharger
              </a>
            </li>
          ))}
        </ul>
      </AccueilMaquetteSection>

      <AccueilMaquetteSection
        id="skills"
        tone="muted"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="skills-title"
      >
        <AccueilMaquetteHeading
          id="skills-title"
          title="Téléchargez les trois skills métier de l’atelier"
          description="Transformez les prompts présentés pendant l’atelier en méthodes réutilisables pour vos prochains chantiers."
        />
        <div className="grid gap-4 lg:grid-cols-3">
          {EDUBIM_2026_ASSETS.skills.map((skill) => (
            <article key={skill.fileName} className="flex flex-col rounded-xl border border-[#DAE3F0] bg-white p-5">
              <h3 className="font-display text-base font-bold text-[#081A3D]">{skill.title}</h3>
              <p className="mt-2 text-sm text-ofc-ink-muted">{skill.description}</p>
              <p className="mt-3 text-xs text-ofc-ink-muted">
                Commande d’exemple : <em>{skill.example}</em>
              </p>
              <p className="mt-2 text-xs text-ofc-ink-muted">
                ZIP · {formatRetourFormationFileSize(skill.bytes)}
              </p>
              <a
                href={skill.href}
                download={skill.fileName}
                className={`${BTN_PRIMARY} mt-4`}
              >
                Télécharger le skill
              </a>
            </article>
          ))}
        </div>
        <div className="mt-6 rounded-xl border border-[#DAE3F0] bg-[#F8FAFC] px-4 py-3 text-sm text-ofc-ink-muted">
          Chaque archive ZIP correspond à un seul skill. Ne pas importer l’archive globale contenant les trois ZIP. Les
          procédures d’installation varient selon l’outil et l’abonnement — voir le{' '}
          <a
            href={EDUBIM_2026_ASSETS.livretPdf.href}
            download
            className="font-semibold text-[#377CF3] hover:underline"
          >
            livret du participant
          </a>
          .
        </div>
      </AccueilMaquetteSection>

      <AccueilMaquetteSection tone="white" aria-labelledby="about-laure-edubim">
        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-[200px_1fr] md:items-start">
          <LaureImageBlock />
          <div>
            <h2 id="about-laure-edubim" className="font-display text-xl font-extrabold text-[#081A3D] md:text-2xl">
              Laure Olivié, formatrice IA spécialisée BTP
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ofc-ink-muted md:text-base">
              Ancienne dirigeante d&apos;une entreprise de travaux publics, Laure Olivié dispose de sept années
              d&apos;expérience dans le BTP. Elle accompagne les PME du bâtiment et des travaux publics dans
              l&apos;intégration de l&apos;intelligence artificielle à leurs pratiques professionnelles : devis, appels
              d&apos;offres, conduite de travaux, analyse de documents techniques et assistants IA personnalisés. Ses
              formations s&apos;appuient sur les documents et situations rencontrés quotidiennement par les professionnels
              du BTP.
            </p>
            <ul className="mt-4 flex flex-wrap gap-3 text-xs font-medium text-[#081A3D]">
              <li className="flex items-center gap-1">
                <Shield className="h-4 w-4 text-[#377CF3]" aria-hidden />
                Qualiopi n° {SITE.qualiopi.numero}
              </li>
              <li className="flex items-center gap-1">
                <MapPin className="h-4 w-4 text-[#377CF3]" aria-hidden />
                Présentiel · Île-de-France
              </li>
            </ul>
            <div className="mt-4">
              <QualiopiBadge />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={LINKS.aPropos} className={BTN_SECONDARY}>
                Découvrir notre organisme de formation
              </Link>
              <Link
                href={SCHEMA_LINKEDIN_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[#377CF3] hover:underline"
              >
                Profil LinkedIn
              </Link>
            </div>
            <p className="mt-6 text-sm text-ofc-ink-muted">
              Merci à l&apos;ESTP et aux organisateurs d&apos;EduBIM 2026 pour l&apos;accueil de cet atelier.
            </p>
          </div>
        </div>
      </AccueilMaquetteSection>

      {formation ? (
        <AccueilMaquetteSection
          id="formation-associee"
          tone="muted"
          className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
          aria-labelledby="formation-edubim-title"
        >
          <AccueilMaquetteHeading
            id="formation-edubim-title"
            title="Formation IA et conduite de travaux"
            description="Apprenez à utiliser ChatGPT, Claude et les assistants IA dans vos missions de conduite de travaux : comptes rendus, analyse des documents techniques, suivi de chantier et préparation des livrables."
          />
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
                />
              </div>
              <div className="flex flex-col p-5 md:p-8">
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#377CF3]">Formation associée</p>
                <h3 className="mt-2 font-display text-xl font-extrabold text-[#081A3D]">{formation.titre}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ofc-ink-muted">{formation.promesse}</p>
                <ul className="mt-4 flex flex-wrap gap-4 text-xs text-[#081A3D] md:text-sm">
                  <li className="flex items-center gap-2">
                    <Timer className="h-4 w-4 text-[#377CF3]" aria-hidden />
                    {libelleDureeFormation(formation)}
                  </li>
                  <li className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#377CF3]" aria-hidden />
                    Présentiel · Île-de-France
                  </li>
                  <li className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-[#377CF3]" aria-hidden />
                    {libelleEffectifFormation(formation)}
                  </li>
                </ul>
                <div className="mt-6 flex flex-col flex-wrap gap-2.5 sm:flex-row">
                  <Link href={formationHref(formation)} className={BTN_PRIMARY}>
                    Découvrir le programme
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                  <CtaDevis variant="secondary" className={BTN_SECONDARY} />
                </div>
              </div>
            </div>
          </div>
        </AccueilMaquetteSection>
      ) : null}

      <AccueilMaquetteSection tone="white" aria-labelledby="aller-plus-loin">
        <AccueilMaquetteHeading id="aller-plus-loin" title="Pour aller plus loin" />
        <div className="grid gap-4 md:grid-cols-2">
          {EDUBIM_RESSOURCES_COMPLEMENTAIRES.map((res) => (
            <Link
              key={res.href}
              href={res.href}
              className="block rounded-xl border border-[#DAE3F0] bg-[#F8FAFC] p-5 hover:border-[#377CF3]/40"
            >
              <p className="font-display text-base font-bold text-[#081A3D]">{res.title}</p>
              <p className="mt-2 text-sm text-ofc-ink-muted">{res.description}</p>
              <span className="mt-3 inline-flex text-sm font-semibold text-[#377CF3]">Accéder →</span>
            </Link>
          ))}
        </div>
        <nav className="mt-8 flex flex-wrap gap-x-4 gap-y-2 text-sm" aria-label="Liens complémentaires">
          <Link
            href={RETOURS_FORMATIONS_HUB_LINKS.parcoursConducteur}
            className="font-semibold text-[#377CF3] hover:underline"
          >
            Parcours conducteur de travaux
          </Link>
          <Link href={RETOURS_FORMATIONS_HUB_LINKS.financement} className="font-semibold text-[#377CF3] hover:underline">
            Financement des formations OPCO
          </Link>
        </nav>
      </AccueilMaquetteSection>

      <AccueilMaquetteSection
        id="faq"
        tone="muted"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="faq-edubim"
      >
        <div className="grid gap-8 lg:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] lg:items-start">
          <div>
            <p className="font-display text-3xl font-extrabold text-[#101936]" aria-hidden>
              FAQ
            </p>
            <span className="mt-2 block h-1 w-10 rounded-full bg-[#377CF3]" aria-hidden />
            <h2 id="faq-edubim" className="mt-4 font-display text-lg font-extrabold text-[#101936]">
              Questions fréquentes
            </h2>
          </div>
          <AccueilFaqMaquetteList items={EDUBIM_FAQ} />
        </div>
      </AccueilMaquetteSection>

      <section className="bg-white py-10 md:py-12" aria-labelledby="cta-final-edubim">
        <div className={`${OFC_SECTION_INNER} px-4 sm:px-6 lg:px-8`}>
          <div className="relative overflow-hidden rounded-2xl bg-[#071B42] p-6 md:p-10">
            <h2 id="cta-final-edubim" className="font-display text-xl font-extrabold text-white md:text-2xl">
              Formez vos équipes à l’intelligence artificielle dans le BTP
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/90">
              Intégrez ChatGPT, Claude et les assistants IA dans les pratiques quotidiennes de vos équipes : devis, appels
              d&apos;offres, suivi de chantier et activités administratives.
            </p>
            <ul className="mt-4 grid gap-2 text-sm text-white/85 sm:grid-cols-2">
              {[
                'Organisme de formation certifié Qualiopi',
                'Formations en présentiel en Île-de-France',
                'Formations intra et inter-entreprises',
                'Cas pratiques adaptés aux métiers du BTP',
                'Prise en charge OPCO/Constructys selon éligibilité',
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#377CF3]" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <CtaVisio src="retours-formations-estp-edubim-2026" />
              <Link
                href={LINKS.formations}
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/30 px-6 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                Découvrir les formations IA BTP
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function VigilanceBlock() {
  return (
    <>
      <div className="rounded-xl border border-amber-300 bg-amber-50 p-5">
        <div className="flex gap-3">
          <AlertTriangle className="h-6 w-6 shrink-0 text-amber-700" aria-hidden />
          <div>
            <p className="font-display text-sm font-bold text-amber-950">Exemples observés lors de l’atelier</p>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-amber-950">
              {EDUBIM_VIGILANCE_EXAMPLES.map((ex) => (
                <li key={ex}>{ex}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <h3 className="mt-6 font-display text-sm font-bold text-[#081A3D]">Checklist avant diffusion</h3>
      <ul className="mt-3 space-y-2">
        {EDUBIM_VIGILANCE_CHECKLIST.map((item) => (
          <li key={item} className="flex gap-2 text-sm text-ofc-ink-muted">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#377CF3]" aria-hidden />
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm font-semibold text-[#377CF3]">Méthode de contrôle : « Es-tu sûr ? »</p>
    </>
  );
}

function DownloadCard({
  asset,
}: {
  asset: {
    href: string;
    fileName: string;
    label: string;
    format: string;
    bytes: number;
    pages?: number;
  };
}) {
  return (
    <article className="flex flex-col rounded-xl border border-[#DAE3F0] bg-white p-5 shadow-sm">
      <h3 className="font-display text-base font-bold text-[#081A3D]">{asset.label}</h3>
      <p className="mt-2 text-sm text-ofc-ink-muted">
        {asset.format}
        {asset.pages ? ` · ${asset.pages} pages` : ''} · {formatRetourFormationFileSize(asset.bytes)}
      </p>
      <a href={asset.href} download={asset.fileName} className={`${BTN_PRIMARY} mt-4`}>
        <Download className="h-4 w-4" aria-hidden />
        Télécharger
      </a>
    </article>
  );
}

function LaureImageBlock() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[200px] overflow-hidden rounded-2xl border border-[#DAE3F0] shadow-sm">
      <Image
        src={PHOTOS.siteAvatar.src}
        alt={PHOTOS.siteAvatar.alt}
        width={400}
        height={400}
        className="h-full w-full object-cover"
        sizes="200px"
        loading="lazy"
      />
    </div>
  );
}
