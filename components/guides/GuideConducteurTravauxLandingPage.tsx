import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  ClipboardCheck,
  Download,
  FileText,
  Gift,
  HardHat,
  Layers,
  MapPin,
  PlayCircle,
  Timer,
  Users,
} from 'lucide-react';
import { MaillageRessourceFromConfig } from '@/app/components/MaillageRessource';
import { CtaDevis } from '@/components/CtaDevis';
import { GuideConducteurSkillSkeletonPanel } from '@/components/guides/GuideConducteurSkillSkeletonPanel';
import {
  ACCUEIL_MAQUETTE_ICON_STROKE,
  ACCUEIL_MOTION_REVEAL,
} from '@/components/landing/accueil/accueil-maquette-icons';
import { AccueilMaquetteArrowButton } from '@/components/landing/accueil/AccueilMaquetteArrowButton';
import { AccueilMaquettePill } from '@/components/landing/accueil/AccueilMaquettePill';
import {
  AccueilMaquetteHeading,
  AccueilMaquetteSection,
} from '@/components/landing/accueil/AccueilMaquetteSection';
import { AccueilFaqMaquetteList } from '@/components/landing/accueil/AccueilFaqMaquetteList';
import { RevealGroupShell, RevealShell } from '@/components/motion/RevealShell';
import { RdvLink } from '@/components/RdvLink';
import {
  formationHref,
  getFormationByCode,
  libelleDureeFormation,
  libelleEffectifFormation,
} from '@/data/formations';
import { formatNoteSatisfactionAffichageComplet } from '@/lib/data/indicateurs-resultats';
import {
  GUIDE_CDT_AUDIENCE,
  GUIDE_CDT_EDITION2_NOUVEAUTES,
  GUIDE_CDT_EN_BREF,
  GUIDE_CDT_FAQ,
  GUIDE_CDT_H1,
  GUIDE_CDT_HERO_PHASES,
  GUIDE_CDT_INTRO,
  GUIDE_CDT_PATH,
  GUIDE_CDT_RESSOURCES_LINKS,
  GUIDE_CDT_SKILL_STEPS,
  GUIDE_CDT_SOMMAIRE_PDF,
  GUIDE_CDT_STATS,
  GUIDE_CDT_TUTORIAL_CARDS,
  GUIDE_CDT_WEB_SOMMAIRE,
  GUIDE_CDT_FORMATION_CODE,
} from '@/lib/guide-conducteur-travaux-landing-content';
import { SKILL_IA_LEAD_MAGNET } from '@/lib/lead-magnet-skill-ia';
import { getMaillageRessourceConfig } from '@/lib/maillage-ressources';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER } from '@/lib/ofc-section-classes';
import { PHOTOS } from '@/lib/photos';
import { SCHEMA_LINKEDIN_PROFILE_URL } from '@/lib/schema-constants';
import { LINKS } from '@/lib/internal-links';

const BTN_PRIMARY =
  'inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#0755E8] px-5 py-2.5 text-sm font-semibold text-white motion-safe:transition-[transform,background-color] motion-safe:duration-200 motion-safe:hover:-translate-y-px motion-safe:hover:bg-[#0648c7] motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0755E8] sm:w-auto';

const BTN_SECONDARY =
  'inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg border border-[#0755E8] bg-white px-5 py-2.5 text-sm font-semibold text-[#0755E8] motion-safe:transition-[transform,background-color] motion-safe:duration-200 motion-safe:hover:-translate-y-px motion-safe:hover:bg-[#F5F9FF] motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0755E8] sm:w-auto';

const BANDEAU_ICONS = [FileText, Layers, PlayCircle, Gift] as const;

export function GuideConducteurTravauxLandingPage() {
  const maillage = getMaillageRessourceConfig(GUIDE_CDT_PATH);
  const formation = getFormationByCode(GUIDE_CDT_FORMATION_CODE);
  const cover = PHOTOS.guideConducteurTravauxHero2026;

  return (
    <div className="accueil-maquette min-h-screen bg-white">
      {/* Hero */}
      <section id="guide-cdt-hero" className="relative overflow-hidden bg-white" aria-labelledby="hero-skill-ia">
        <div className={`${OFC_SECTION_INNER} accueil-maquette__inner relative px-4 py-8 sm:px-6 md:py-10 lg:px-8`}>
          <div className="grid min-w-0 items-center gap-8 lg:grid-cols-[minmax(0,0.48fr)_minmax(0,0.52fr)] lg:gap-10">
            <div className="min-w-0">
              <p className="inline-block rounded-full bg-[#EAF3FF] px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#081A3D] sm:text-[11px]">
                Ressource gratuite · BTP
              </p>
              <h1
                id="hero-skill-ia"
                className="mt-3 font-display text-[clamp(1.35rem,1rem+1.2vw,2rem)] font-extrabold leading-[1.14] tracking-tight text-[#081A3D] text-balance"
              >
                {GUIDE_CDT_H1}
              </h1>
              <p className="mt-3 max-w-xl text-[0.875rem] leading-[1.55] text-ofc-ink-muted md:text-[0.9375rem]">
                {GUIDE_CDT_INTRO}
              </p>
              <p
                id="en-bref"
                className="mt-4 rounded-xl border border-[#DAE3F0] bg-[#F8FAFC] px-4 py-3 text-sm leading-relaxed text-[#081A3D]"
              >
                <span className="font-display text-xs font-bold uppercase tracking-wide text-[#0755E8]">
                  En bref
                </span>
                <span className="mt-1 block">{GUIDE_CDT_EN_BREF}</span>
              </p>
              <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <a
                  href={SKILL_IA_LEAD_MAGNET.pdfPublicPath}
                  download={SKILL_IA_LEAD_MAGNET.fileName}
                  className={BTN_PRIMARY}
                  data-cta="guide-cdt-download-hero"
                >
                  <Download className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                  Télécharger le guide PDF
                </a>
                <Link href="#tutoriels" className={BTN_SECONDARY} data-cta="guide-cdt-tutoriels-hero">
                  Consulter les tutoriels
                  <ArrowRight className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                </Link>
              </div>
              <p className="mt-3 text-xs text-ofc-ink-muted">
                Gratuit · Sans inscription · {SKILL_IA_LEAD_MAGNET.editionLabel}
              </p>
            </div>

            <figure className="mx-auto w-full max-w-[280px] lg:mx-0 lg:max-w-[340px]">
              <div className="overflow-hidden rounded-2xl bg-[#F5F9FF] shadow-ofc-md ring-1 ring-[#DAE3F0]">
                <Image
                  src={cover.src}
                  alt={cover.alt}
                  title={cover.title}
                  width={cover.width}
                  height={cover.height}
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

      {/* Bandeau stats */}
      <section
        className="border-y border-[#377CF3]/10 bg-[#EAF3FF] py-4 md:py-5"
        aria-label="Le guide en un coup d’œil"
      >
        <div className={`${OFC_SECTION_INNER} accueil-maquette__inner px-4 sm:px-6 lg:px-8`}>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {GUIDE_CDT_STATS.map(({ k, v }, idx) => {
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

      {/* Sommaire page */}
      <AccueilMaquetteSection tone="white" aria-labelledby="guide-sommaire-web">
        <nav className="mx-auto max-w-3xl rounded-xl border border-[#DAE3F0] bg-white p-5 shadow-sm">
          <h2 id="guide-sommaire-web" className="font-display text-base font-bold text-[#081A3D]">
            Sommaire de la page
          </h2>
          <ol className="mt-3 columns-1 gap-x-8 text-sm sm:columns-2">
            {GUIDE_CDT_WEB_SOMMAIRE.map((item) => (
              <li key={item.id} className="mb-1.5 break-inside-avoid">
                <a href={`#${item.id}`} className={`${OFC_LINK} font-medium`}>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </AccueilMaquetteSection>

      {/* Tutoriels */}
      <AccueilMaquetteSection
        id="tutoriels"
        tone="muted"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="tutoriels-metier-title"
      >
        <AccueilMaquetteHeading
          id="tutoriels-metier-title"
          title="Vos 7 tutoriels opérationnels"
          description="Chaque tutoriel du PDF est relié à une fiche web lorsque le livrable dispose d’un tuto dédié sur laureolivie.fr."
        />
        <RevealGroupShell
          as="ul"
          itemAs="li"
          className="accueil-maquette__grid !mt-4 grid list-none gap-3 sm:grid-cols-2 lg:grid-cols-3"
          staggerMs={ACCUEIL_MOTION_REVEAL.staggerMs}
          distance={ACCUEIL_MOTION_REVEAL.distance}
        >
          {GUIDE_CDT_TUTORIAL_CARDS.map((t) => {
            const Icon = t.Icon;
            const inner = (
              <>
                <div className="flex items-start justify-between gap-2">
                  <span className="accueil-maquette-card__icon flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF3FF] text-[#0755E8]">
                    <Icon
                      className="h-[1.375rem] w-[1.375rem]"
                      strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE}
                      aria-hidden
                    />
                  </span>
                  <AccueilMaquetteArrowButton className="!h-9 !w-9 opacity-90" />
                </div>
                <h3 className="mt-2.5 font-display text-[0.9375rem] font-bold leading-snug text-[#081A3D]">
                  {t.title}
                </h3>
                <p className="mt-1.5 line-clamp-3 flex-1 text-xs leading-relaxed text-ofc-ink-muted">
                  {t.description}
                </p>
                <AccueilMaquettePill variant="accent" className="mt-3">
                  {t.pill}
                </AccueilMaquettePill>
              </>
            );
            if (t.href) {
              return (
                <Link
                  key={t.tuto}
                  href={t.href}
                  className="accueil-maquette-card--interactive group flex h-full min-h-[11.5rem] flex-col rounded-xl border border-[#DAE3F0] bg-white p-4 shadow-sm"
                >
                  {inner}
                </Link>
              );
            }
            return (
              <a
                key={t.tuto}
                href="#sommaire-pdf"
                className="accueil-maquette-card--interactive group flex h-full min-h-[11.5rem] flex-col rounded-xl border border-[#DAE3F0] bg-white p-4 shadow-sm"
              >
                {inner}
              </a>
            );
          })}
        </RevealGroupShell>
      </AccueilMaquetteSection>

      {/* Édition 2 */}
      <AccueilMaquetteSection
        id="edition-2"
        tone="white"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="edition-2-title"
      >
        <RevealShell distance={ACCUEIL_MOTION_REVEAL.distance}>
          <div className="overflow-hidden rounded-2xl border border-[#DAE3F0] bg-white shadow-sm">
            <div className="grid gap-6 p-5 md:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-10">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0755E8] sm:text-[11px]">
                  {SKILL_IA_LEAD_MAGNET.editionLabel.split('·')[0]?.trim() ?? 'Édition 2'}
                </p>
                <h2
                  id="edition-2-title"
                  className="mt-2 font-display text-xl font-extrabold text-[#081A3D] md:text-2xl"
                >
                  Les nouveautés de la version 2
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ofc-ink-muted md:text-[0.9375rem]">
                  Le PDF est pensé pour être utilisé à l&apos;écran, à côté de Claude en français — skills, prompts et
                  tutoriel connecteurs.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-[#081A3D]">
                  {GUIDE_CDT_EDITION2_NOUVEAUTES.map((line) => (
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
                  href={SKILL_IA_LEAD_MAGNET.pdfPublicPath}
                  download={SKILL_IA_LEAD_MAGNET.fileName}
                  className={BTN_PRIMARY}
                >
                  <Download className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                  Télécharger le PDF
                </a>
                <p className="text-center text-xs text-ofc-ink-muted lg:text-right">
                  {SKILL_IA_LEAD_MAGNET.pageCount} pages · {SKILL_IA_LEAD_MAGNET.fileSizeLabel}
                </p>
              </div>
            </div>
          </div>
        </RevealShell>
      </AccueilMaquetteSection>

      {/* 7 étapes skill */}
      <AccueilMaquetteSection
        id="skill-etapes"
        tone="muted"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="skill-etapes-title"
      >
        <AccueilMaquetteHeading
          id="skill-etapes-title"
          title="Créer et utiliser un skill Claude en 7 étapes"
          description="Rappel de la méthode détaillée dans le PDF (à partir de la page 56) — chaque livrable BTP peut devenir un skill réutilisable."
        />
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
          {GUIDE_CDT_SKILL_STEPS.map((s) => (
            <li key={s.step}>
              <SkillStepCard step={s} />
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-relaxed text-ofc-ink-muted">
          Le guide détaille ses propres prompts par livrable&nbsp;; ce rappel résume la logique qui se répète sur chaque
          skill chantier.
        </p>
      </AccueilMaquetteSection>

      {/* Présentation + contenu pédagogique */}
      <AccueilMaquetteSection
        id="presentation"
        tone="white"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="article-guide-cdt"
      >
        <div className="mx-auto max-w-3xl">
          <h2 id="article-guide-cdt" className="font-display text-xl font-extrabold text-[#081A3D] md:text-2xl">
            Présentation du guide ressources
          </h2>
          <GuidePresentationCopy />
        </div>
      </AccueilMaquetteSection>

      {/* Sommaire PDF */}
      <AccueilMaquetteSection
        id="sommaire-pdf"
        tone="muted"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="sommaire-guide"
      >
        <div className="mx-auto max-w-3xl">
          <h2 id="sommaire-guide" className="font-display text-xl font-extrabold text-[#081A3D] md:text-2xl">
            Sommaire du guide PDF
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ofc-ink-muted">
            Les numéros correspondent aux pages de début dans « {SKILL_IA_LEAD_MAGNET.fileName} ». Les six premiers
            tutoriels couvrent un skill métier&nbsp;; le septième est transversal (connecteurs).
          </p>
          <div className="mt-8 space-y-8">
            {GUIDE_CDT_SOMMAIRE_PDF.map((bloc) => (
              <div key={bloc.rubrique}>
                <h3 className="font-display text-base font-bold text-[#081A3D]">{bloc.rubrique}</h3>
                <ul className="mt-3 space-y-2">
                  {bloc.items.map((item) => (
                    <li
                      key={item.tuto}
                      className="rounded-xl border border-[#DAE3F0] bg-white p-4 text-sm text-ofc-ink-muted"
                    >
                      <span className="font-semibold text-[#0755E8]">
                        Tuto {item.tuto}, p. {item.page}
                      </span>
                      {' — '}
                      {item.href ? (
                        <Link href={item.href} className="font-medium text-[#0755E8] hover:underline">
                          {item.title}
                        </Link>
                      ) : (
                        <span>
                          {item.title}{' '}
                          <span className="text-ofc-ink-subtle">(détail : page {item.page} du guide)</span>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </AccueilMaquetteSection>

      {/* Squelette */}
      <AccueilMaquetteSection
        id="template-skill"
        tone="white"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="template-skill-title"
      >
        <div className="mx-auto max-w-3xl">
          <h2 id="template-skill-title" className="font-display text-xl font-extrabold text-[#081A3D] md:text-2xl">
            Squelette de skill (bonus rapide hors PDF détaillé)
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ofc-ink-muted">
            Le fichier « {SKILL_IA_LEAD_MAGNET.fileName} » inclut prompts et consignes spécifiques par livrable. Ce cadre
            générique aide quand vous devez improviser une nouvelle automatisation chantier avant de la figer dans un
            skill définitif (voir aussi page 56 du guide).
          </p>
          <p className="mt-3 text-sm text-ofc-ink-muted">
            Les prompts détaillés par livrable restent dans le PDF et les{' '}
            <Link href={LINKS.ressourcesTutos} className={OFC_LINK}>
              fiches tuto
            </Link>{' '}
            — copiez le squelette ci-dessous puis adaptez-le à votre chantier.
          </p>
          <GuideConducteurSkillSkeletonPanel className="mt-5" />
        </div>
      </AccueilMaquetteSection>

      {/* Public */}
      <AccueilMaquetteSection
        id="pour-qui"
        tone="muted"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="audience-title"
      >
        <AccueilMaquetteHeading id="audience-title" title="À qui ça s'adresse" />
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {GUIDE_CDT_AUDIENCE.map((a, i) => {
            const Icon = [HardHat, Users, Building2][i] ?? HardHat;
            return (
              <li
                key={a.title}
                className="flex gap-3 rounded-xl border border-[#DAE3F0] bg-white p-4 shadow-sm"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF3FF] text-[#0755E8]">
                  <Icon className="h-5 w-5" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-[#081A3D]">{a.title}</p>
                  <p className="mt-0.5 text-xs text-ofc-ink-muted">{a.detail}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <ul className="mx-auto mt-6 max-w-3xl space-y-2 text-sm text-[#081A3D]">
          {GUIDE_CDT_HERO_PHASES.map((line) => (
            <li key={line} className="flex gap-2 rounded-lg border border-[#DAE3F0] bg-white px-3 py-2">
              <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0755E8]" aria-hidden />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </AccueilMaquetteSection>

      {/* Laure */}
      <AccueilMaquetteSection tone="white" aria-labelledby="about-laure">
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
            <h2 id="about-laure" className="font-display text-xl font-extrabold text-[#081A3D] md:text-2xl">
              Qui est Laure Olivié ?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ofc-ink-muted md:text-base">
              Formatrice IA spécialisée BTP — Laure Olivié, organisme certifié Qualiopi. Sessions avec la FFB et de
              nombreuses PME du bâtiment en présentiel (Île-de-France ; intra sur demande à Bordeaux, Lyon, Nantes et
              Rennes).
            </p>
            <p className="mt-2 text-sm font-semibold text-[#081A3D]">
              {formatNoteSatisfactionAffichageComplet()} · Qualiopi · Constructys
            </p>
            <p className="mt-2 text-xs font-medium text-ofc-ink-subtle">Références : FFB · CSFE · Le Moniteur Formations</p>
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
                <div className="mt-6 flex flex-col flex-wrap gap-2.5 sm:flex-row">
                  <Link href={formationHref(formation)} className={BTN_PRIMARY} data-cta="guide-cdt-formation">
                    Voir la formation
                    <ArrowRight className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                  </Link>
                  <CtaDevis
                    variant="secondary"
                    className={`${BTN_SECONDARY} !border-[#DAE3F0] !text-[#0755E8]`}
                  />
                </div>
              </div>
            </div>
          </div>
        </AccueilMaquetteSection>
      ) : null}

      {/* FAQ */}
      <AccueilMaquetteSection
        id="faq"
        tone="white"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="faq-skill-title"
      >
        <div className="grid gap-8 lg:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] lg:items-start">
          <div className="min-w-0">
            <p className="font-display text-3xl font-extrabold tracking-tight text-[#101936]" aria-hidden>
              FAQ
            </p>
            <span className="mt-2 block h-1 w-10 rounded-full bg-[#377CF3]" aria-hidden />
            <h2 id="faq-skill-title" className="mt-4 font-display text-lg font-extrabold text-[#101936] md:text-xl">
              Questions fréquentes
            </h2>
          </div>
          <AccueilFaqMaquetteList items={GUIDE_CDT_FAQ} />
        </div>
      </AccueilMaquetteSection>

      {/* Ressources complémentaires */}
      <AccueilMaquetteSection
        id="ressources-complementaires"
        tone="muted"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="ressources-complementaires-title"
      >
        <div className="mx-auto max-w-3xl">
          <h2
            id="ressources-complementaires-title"
            className="font-display text-xl font-extrabold text-[#081A3D] md:text-2xl"
          >
            Ressources complémentaires
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {GUIDE_CDT_RESSOURCES_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={OFC_LINK}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </AccueilMaquetteSection>

      {maillage ? (
        <AccueilMaquetteSection tone="white">
          <MaillageRessourceFromConfig
            config={maillage}
            currentPath={GUIDE_CDT_PATH}
            excludeHrefs={[LINKS.ressourcesTutos, LINKS.formations, LINKS.claudeAiBtp]}
          />
        </AccueilMaquetteSection>
      ) : null}

      {/* CTA final — carte sombre contenue (accueil) */}
      <section className="bg-white py-8 md:py-10" aria-labelledby="guide-cdt-cta-final">
        <div className={`${OFC_SECTION_INNER} accueil-maquette__inner px-4 sm:px-6 lg:px-8`}>
          <div className="relative overflow-hidden rounded-2xl bg-[#071B42] p-6 md:p-8">
            <div className="relative z-10 max-w-xl">
              <h2 id="guide-cdt-cta-final" className="font-display text-xl font-extrabold text-white md:text-2xl">
                Pas le temps de lire tout de suite ?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/90 md:text-[0.9375rem]">
                Réservez 20 minutes d&apos;échange pour cadrer votre besoin formation IA pour le BTP en présentiel
                Île-de-France.
              </p>
              <div className="mt-5">
                <RdvLink
                  origin="ressources-guide-conducteur-de-travaux-contact-rdv-page-calendly"
                  data-cta="visio-guide-cdt"
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0755E8] hover:bg-white/95 sm:w-auto"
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

/** Carte numérotée — étape skill. */
function SkillStepCard({ step }: { step: (typeof GUIDE_CDT_SKILL_STEPS)[number] }) {
  return (
    <div className="w-full rounded-xl border border-[#DAE3F0] bg-white p-3 text-center shadow-sm">
      <span className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-[#0755E8] text-xs font-bold text-white">
        {step.step}
      </span>
      <p className="mt-2 font-display text-xs font-bold leading-snug text-[#081A3D]">{step.title}</p>
      <p className="mt-1 text-[10px] leading-snug text-ofc-ink-muted">{step.short}</p>
    </div>
  );
}

function GuidePresentationCopy() {
  return (
    <>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-ofc-ink-muted md:text-[0.9375rem]">
        <p>
          Ce guide est destiné aux conducteurs de travaux qui enchaînent les livrables écrits : appels d&apos;offres,
          sécurité, suivi chantier et clôtures contractuelles. L&apos;enjeu n&apos;est pas de « remplacer » le métier —
          c&apos;est de structurer la préparation des documents récurrents (grilles CCAP/CCTP, trames PV, dossiers
          livraison) pendant que les imprévus restent votre priorité chantier.
        </p>
        <p>
          L&apos;édition 2 distingue six skills métier (un par livrable) et sept tutoriels pas à pas : vous pouvez suivre
          le PDF linéairement, ou ouvrir directement la page du tuto urgent — chaque skill précise les informations à
          fournir, le résultat attendu et un exemple, avec des prompts qui demandent de citer les sources et de signaler
          les informations manquantes.
        </p>
        <p>
          Le téléchargement est gratuit et immédiat ({SKILL_IA_LEAD_MAGNET.editionLabel}). Besoin du même niveau de
          détail en fiches web séparées&nbsp;? Consultez l&apos;{' '}
          <Link href={LINKS.ressourcesTutos} className={OFC_LINK}>
            index de tous les tutos PDF
          </Link>
          .
        </p>
        <p>
          Complément utile : les guides page web{' '}
          <Link href={LINKS.guideClaudeBtpConducteur} className={OFC_LINK}>
            Claude BTP
          </Link>{' '}
          et{' '}
          <Link href={LINKS.guideChatgptBtpConducteur} className={OFC_LINK}>
            ChatGPT BTP
          </Link>{' '}
          (V9, 10 prompts à copier) pour l&apos;outil que votre équipe utilise au quotidien — distincts de ce pack TRAVAUX
          orienté skills et tutos.
        </p>
      </div>
    </>
  );
}
