import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  accueilParcoursMetierIcon,
  ACCUEIL_MAQUETTE_ICON_STROKE,
} from '@/components/landing/accueil/accueil-maquette-icons';
import { AccueilMaquetteArrowButton } from '@/components/landing/accueil/AccueilMaquetteArrowButton';
import { AccueilMaquettePill } from '@/components/landing/accueil/AccueilMaquettePill';
import {
  AccueilMaquetteHeading,
  AccueilMaquetteSection,
} from '@/components/landing/accueil/AccueilMaquetteSection';
import { ACCUEIL_BTN_SECONDARY } from '@/components/landing/accueil/accueil-maquette-buttons';
import { RevealGroupShell, RevealShell } from '@/components/motion/RevealShell';
import { ACCUEIL_MOTION_REVEAL } from '@/components/landing/accueil/accueil-maquette-icons';
import {
  accueilParcoursMetiersCarteHref,
  getAccueilParcoursMetiersMaquette,
} from '@/lib/accueil-offre-catalogue';
import { isParcoursMetiers2027Visible } from '@/lib/parcours-metiers-2027-visibility';
import { AccueilParcoursMetiersAlerteTally } from '@/components/landing/accueil/AccueilParcoursMetiersAlerteTally';
import { LINKS } from '@/lib/internal-links';
import { PHOTOS } from '@/lib/photos';

/** Parcours métiers — ouverture 2027 (maquette). */
export function AccueilParcoursMetiersMaquetteSection() {
  if (!isParcoursMetiers2027Visible()) return null;

  const parcours = getAccueilParcoursMetiersMaquette();
  const featured = parcours.find((p) => p.id === 'maitre-oeuvre') ?? parcours[0];
  const others = featured ? parcours.filter((p) => p.id !== featured.id) : parcours;
  const featuredHref = featured
    ? accueilParcoursMetiersCarteHref(featured.id, featured.href)
    : LINKS.parcoursMetiers;
  const featuredPhoto = PHOTOS.accueilCarteParcoursMetiers;

  return (
    <AccueilMaquetteSection
      id="accueil-parcours-metiers"
      className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
      aria-labelledby="accueil-parcours-metiers-title"
    >
      <div className="flex flex-col items-start gap-2">
        <AccueilMaquetteHeading
          id="accueil-parcours-metiers-title"
          align="start"
          eyebrow="Parcours"
          title="Parcours métiers 2027"
        />
        <AccueilMaquettePill variant="violet">
          Ouverture des parcours et modules en 2027
        </AccueilMaquettePill>
      </div>

      {featured ? (
        <RevealShell
          className="accueil-maquette__grid mt-6"
          distance={ACCUEIL_MOTION_REVEAL.distance}
        >
          <Link
            href={featuredHref}
            className="accueil-maquette-card--interactive group grid overflow-hidden rounded-2xl border border-[#DAE3F0] bg-white shadow-sm md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]"
          >
            <div className="relative min-h-[12rem] overflow-hidden bg-[#F5F9FF] md:min-h-[14rem]">
              <Image
                src={featuredPhoto.src}
                alt={featuredPhoto.alt}
                fill
                sizes="(max-width: 768px) 100vw, 55vw"
                className="object-cover object-center"
              />
            </div>
            <div className="flex flex-col justify-center gap-3 p-5 md:p-7">
              <AccueilMaquettePill variant="accent">À venir · 2027</AccueilMaquettePill>
              <h3 className="font-display text-xl font-extrabold text-[#081A3D] md:text-2xl">
                {featured.titre}
              </h3>
              <p className="text-sm leading-relaxed text-ofc-ink-muted">
                {featured.benefice ||
                  'Parcours dédié aux maîtres d’œuvre, MOE et OPC — usages IA sur CCTP, DCE, CR et suivi d’exécution, avec validation humaine.'}
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#377CF3]">
                Voir le parcours
                <ArrowRight className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
              </span>
            </div>
          </Link>
        </RevealShell>
      ) : null}

      {others.length > 0 ? (
        <RevealGroupShell
          as="ul"
          itemAs="li"
          className={`accueil-maquette__grid !mt-4 grid list-none gap-2.5 sm:grid-cols-2 ${
            others.length <= 2 ? 'md:max-w-2xl md:mx-auto' : 'md:grid-cols-3 lg:grid-cols-4'
          }`}
          staggerMs={ACCUEIL_MOTION_REVEAL.staggerMs}
          distance={ACCUEIL_MOTION_REVEAL.distance}
        >
          {others.map((p) => {
            const Icon = accueilParcoursMetierIcon(p.id);
            const href = accueilParcoursMetiersCarteHref(p.id, p.href);
            return (
              <Link
                key={p.id}
                href={href}
                className="accueil-maquette-metier-card group flex h-full min-h-[4.5rem] flex-col justify-between gap-2 rounded-xl border border-[#DAE3F0] bg-white px-3 py-3 shadow-sm motion-reduce:transition-none"
              >
                <div className="flex items-start gap-2">
                  <span className="accueil-maquette-metier-card__icon flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF3FF] text-[#377CF3]">
                    <Icon className="h-5 w-5" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                  </span>
                  <h3 className="min-w-0 flex-1 text-left text-sm font-semibold leading-snug text-[#081A3D] sm:text-base">
                    {p.titre}
                  </h3>
                </div>
                <div className="flex justify-end">
                  <AccueilMaquetteArrowButton className="!h-8 !w-8" />
                </div>
              </Link>
            );
          })}
        </RevealGroupShell>
      ) : null}

      <div className="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <AccueilParcoursMetiersAlerteTally className={ACCUEIL_BTN_SECONDARY} />
        <Link href={LINKS.parcoursMetiers} className="text-sm font-semibold text-[#377CF3] hover:underline">
          Tous les parcours métiers
        </Link>
      </div>
    </AccueilMaquetteSection>
  );
}
