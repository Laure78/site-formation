import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarDays, Timer } from 'lucide-react';
import {
  ACCUEIL_FORMATS_FORMATION_IA,
  getAccueilMaquetteFormations,
} from '@/lib/accueil-config';
import {
  ACCUEIL_MAQUETTE_ICON_STROKE,
  accueilMaquetteFormationIcon,
} from '@/components/landing/accueil/accueil-maquette-icons';
import { AccueilMaquetteArrowButton } from '@/components/landing/accueil/AccueilMaquetteArrowButton';
import { AccueilMaquettePill } from '@/components/landing/accueil/AccueilMaquettePill';
import {
  AccueilMaquetteHeading,
  AccueilMaquetteSection,
} from '@/components/landing/accueil/AccueilMaquetteSection';
import { ACCUEIL_BTN_PRIMARY, ACCUEIL_LINK_ACCENT } from '@/components/landing/accueil/accueil-maquette-buttons';
import { RevealGroupShell } from '@/components/motion/RevealShell';
import { ACCUEIL_MOTION_REVEAL } from '@/components/landing/accueil/accueil-maquette-icons';
import { LINKS } from '@/lib/internal-links';
import { CATALOGUE_PUBLIC_COUNT } from '@/lib/catalogue-public-meta';

const FORMAT_ICONS = {
  timer: Timer,
  calendar: CalendarDays,
} as const;

/** Formations IA — bandeaux débutant / avancé / approfondi + cartes catalogue (maquette). */
export function AccueilFormationsIaMaquetteSection() {
  const formations = getAccueilMaquetteFormations();
  const catalogueCount = CATALOGUE_PUBLIC_COUNT;

  return (
    <AccueilMaquetteSection
      id="accueil-formations-ia"
      tone="muted"
      className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
      aria-labelledby="accueil-formations-ia-title"
    >
      <AccueilMaquetteHeading
        id="accueil-formations-ia-title"
        align="start"
        eyebrow="Catalogue"
        title="Notre catalogue de formations IA"
        description="Des formats adaptés à vos besoins et au temps disponible de vos équipes."
      />

      <RevealGroupShell
        className="accueil-maquette__grid grid gap-3 sm:grid-cols-3"
        staggerMs={ACCUEIL_MOTION_REVEAL.staggerMs}
        distance={ACCUEIL_MOTION_REVEAL.distance}
      >
        {ACCUEIL_FORMATS_FORMATION_IA.map((band) => {
          const Icon = FORMAT_ICONS[band.icon as keyof typeof FORMAT_ICONS];
          return (
            <div
              key={band.id}
              className="flex gap-3 rounded-xl border border-[#DAE3F0] bg-white p-4 shadow-sm"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#EAF3FF] text-[#377CF3]">
                <Icon className="h-5 w-5" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-[#081A3D] md:text-base">{band.titre}</p>
                <p className="mt-1 text-xs leading-relaxed text-ofc-ink-muted md:text-sm">
                  {band.description}
                </p>
              </div>
            </div>
          );
        })}
      </RevealGroupShell>

      <RevealGroupShell
        as="ul"
        itemAs="li"
        className="accueil-maquette__grid !mt-5 grid list-none gap-3 sm:grid-cols-2 lg:grid-cols-3"
        staggerMs={ACCUEIL_MOTION_REVEAL.staggerMs}
        distance={ACCUEIL_MOTION_REVEAL.distance}
      >
        {formations.map((f) => {
          const FormationIcon = accueilMaquetteFormationIcon(f.code);
          return (
            <Link
              key={f.code}
              href={f.href}
              className="accueil-maquette-card--interactive ofc-formation-card group flex h-full flex-col overflow-hidden rounded-xl border border-[#DAE3F0] bg-white shadow-sm motion-reduce:transition-none"
            >
              <div className="accueil-maquette-card__media ofc-media-frame relative aspect-[16/9] w-full overflow-hidden bg-[#F5F9FF]">
                <Image
                  src={f.imageSrc}
                  alt={f.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="ofc-media-zoom object-cover object-center"
                />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-start justify-between gap-2">
                  <span className="accueil-maquette-card__icon flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF3FF] text-[#377CF3]">
                    <FormationIcon
                      className="h-[1.375rem] w-[1.375rem]"
                      strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE}
                      aria-hidden
                    />
                  </span>
                  <AccueilMaquetteArrowButton className="!h-9 !w-9 opacity-90" />
                </div>
                <h3 className="mt-2.5 font-display text-base font-bold leading-snug text-[#081A3D]">
                  {f.titre}
                </h3>
                <p className="mt-1.5 line-clamp-3 flex-1 text-xs leading-relaxed text-ofc-ink-muted">
                  {f.description}
                </p>
                <AccueilMaquettePill variant="accent" className="mt-3">
                  {f.badge}
                </AccueilMaquettePill>
              </div>
            </Link>
          );
        })}
      </RevealGroupShell>

      <div className="mt-6 flex flex-col items-center gap-3 text-center">
        <Link href={LINKS.formations} className={ACCUEIL_BTN_PRIMARY}>
          Consulter le catalogue de formations
          <ArrowRight className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
        </Link>
        <p className="text-sm text-ofc-ink-muted">
          {catalogueCount} formations publiées ·{' '}
          <Link href={LINKS.formationIaMenuisierBtp} className={ACCUEIL_LINK_ACCENT}>
            Focus menuiserie
          </Link>
        </p>
      </div>
    </AccueilMaquetteSection>
  );
}
