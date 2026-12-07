import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, Laptop, HardHat } from 'lucide-react';
import {
  AccueilMaquetteHeading,
  AccueilMaquetteSection,
} from '@/components/landing/accueil/AccueilMaquetteSection';
import { AccueilMaquettePill } from '@/components/landing/accueil/AccueilMaquettePill';
import { ACCUEIL_MAQUETTE_ICON_STROKE } from '@/components/landing/accueil/accueil-maquette-icons';
import { RevealGroupShell } from '@/components/motion/RevealShell';
import { ACCUEIL_MOTION_REVEAL } from '@/components/landing/accueil/accueil-maquette-icons';
import { CALENDLY_URL } from '@/lib/constants';
import { LINKS } from '@/lib/internal-links';
import { PHOTOS } from '@/lib/photos';
import { isParcoursMetiers2027Visible } from '@/lib/parcours-metiers-2027-visibility';
import { catalogueDemandeHref } from '@/lib/training-page-helpers';

const MAQUETTE_BTN_PRIMARY =
  'inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#0755E8] px-4 py-2.5 text-sm font-semibold text-white motion-safe:transition-[transform,background-color] motion-safe:duration-200 motion-safe:hover:-translate-y-px motion-safe:hover:bg-[#0648c7] motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0755E8]';

const MAQUETTE_BTN_SECONDARY =
  'inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg border border-[#0755E8] bg-white px-4 py-2.5 text-sm font-semibold text-[#0755E8] motion-safe:transition-[transform,background-color] motion-safe:duration-200 motion-safe:hover:-translate-y-px motion-safe:hover:bg-[#F5F9FF] motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0755E8]';

type OffrePhoto = (typeof PHOTOS)['accueilCarteFormationsIa'];

function OffreCarteMedia({ photo }: { photo: OffrePhoto }) {
  return (
    <div className="accueil-maquette-deux-offres__media relative mx-auto w-full max-w-[8.75rem] shrink-0 overflow-hidden rounded-lg bg-[#F5F9FF] ring-1 ring-[#DAE3F0] sm:mx-0 sm:max-w-[7.5rem]">
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes="(max-width: 640px) 140px, 120px"
        className="h-auto w-full object-cover object-center"
      />
    </div>
  );
}

/** Deux cartes commerciales — Formations IA vs Parcours métiers (maquette). */
export function AccueilDeuxOffresSection() {
  const parcoursVisible = isParcoursMetiers2027Visible();
  const photoFormations = PHOTOS.accueilCarteFormationsIa;
  const photoParcours = PHOTOS.accueilCarteParcoursMetiers;

  return (
    <AccueilMaquetteSection
      id="formations-parcours"
      className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
      aria-labelledby="accueil-deux-offres-title"
    >
      <AccueilMaquetteHeading
        id="accueil-deux-offres-title"
        title="Deux façons de faire progresser vos équipes avec l'IA"
        description="Une formation courte pour démarrer vite, ou un parcours métier complet. En présentiel en Île-de-France."
      />

      <RevealGroupShell
        className={`accueil-maquette__grid grid gap-4 lg:gap-5 ${parcoursVisible ? 'lg:grid-cols-2' : 'lg:grid-cols-1'}`}
        staggerMs={ACCUEIL_MOTION_REVEAL.staggerMs}
        distance={ACCUEIL_MOTION_REVEAL.distance}
      >
        <article className="accueil-maquette-card--interactive flex h-full flex-col overflow-hidden rounded-xl border border-[#DAE3F0] bg-white shadow-sm">
          <div className="flex flex-1 flex-col p-5 pb-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#EAF3FF] text-[#0755E8]">
                <Laptop className="h-5 w-5" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
              </span>
              <h3 className="font-display text-lg font-bold text-[#081A3D]">Formations IA BTP</h3>
              <AccueilMaquettePill variant="accent" className="text-[10px]">
                Disponible maintenant
              </AccueilMaquettePill>
            </div>
            <div className="mt-3 grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
              <div className="min-w-0">
                <p className="text-sm leading-relaxed text-ofc-ink-muted">
                  Des formations opérationnelles pour utiliser l&apos;IA dans vos missions du quotidien.
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[#081A3D]">
                  {[
                    '3 niveaux : Débutant 4 h · Avancé 7 h · Approfondi 14 h',
                    'Exercices sur vos propres documents (devis, DCE, CR, CCTP)',
                    'Pour les dirigeants, conducteurs de travaux, assistantes travaux et bureaux d’études',
                    'À partir de 150 € HT par participant, prise en charge OPCO (Constructys, Atlas) selon éligibilité',
                  ].map((line) => (
                    <li key={line} className="flex gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0755E8]" strokeWidth={2.5} aria-hidden />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <OffreCarteMedia photo={photoFormations} />
            </div>
            <div className="mt-4 flex flex-col gap-2">
              <Link href={LINKS.formations} className={MAQUETTE_BTN_PRIMARY}>
                Voir les 9 formations
                <ArrowRight className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
              </Link>
              <Link href={CALENDLY_URL} className={MAQUETTE_BTN_SECONDARY}>
                Réserver un appel découverte
              </Link>
            </div>
          </div>
        </article>

        {parcoursVisible ? (
          <article className="accueil-maquette-card--interactive flex h-full flex-col overflow-hidden rounded-xl border border-[#DAE3F0] bg-white shadow-sm">
            <div className="flex flex-1 flex-col p-5 pb-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#EAF3FF] text-[#0755E8]">
                  <HardHat className="h-5 w-5" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                </span>
                <h3 className="font-display text-lg font-bold text-[#081A3D]">
                  Parcours métiers BTP avec l&apos;IA
                </h3>
                <AccueilMaquettePill variant="violet" className="text-[10px]">
                  Ouverture 2027
                </AccueilMaquettePill>
              </div>
              <div className="mt-3 grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
                <div className="min-w-0">
                  <p className="text-sm leading-relaxed text-ofc-ink-muted">
                    Un parcours complet par métier, pour rendre vos équipes autonomes avec l&apos;IA.
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-[#081A3D]">
                    {[
                      'Conducteur de travaux, chargé d’affaires, maître d’œuvre / MOEX',
                      'Mises en situation sur vos documents de chantier',
                      'Une progression par étapes, avec une évaluation à chaque étape',
                    ].map((line) => (
                      <li key={line} className="flex gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0755E8]" strokeWidth={2.5} aria-hidden />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <OffreCarteMedia photo={photoParcours} />
              </div>
              <Link
                href={`${catalogueDemandeHref({
                  formationOuParcours: 'Parcours métiers BTP — alerte ouverture',
                  nature: 'choix-formation',
                })}#contact-form`}
                className={`${MAQUETTE_BTN_SECONDARY} mt-4`}
              >
                Être prévenu de l&apos;ouverture
                <ArrowRight className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
              </Link>
            </div>
          </article>
        ) : null}
      </RevealGroupShell>
    </AccueilMaquetteSection>
  );
}
