import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, Laptop, HardHat } from 'lucide-react';
import {
  AccueilMaquetteHeading,
  AccueilMaquetteSection,
} from '@/components/landing/accueil/AccueilMaquetteSection';
import { AccueilMaquettePill } from '@/components/landing/accueil/AccueilMaquettePill';
import { ACCUEIL_MAQUETTE_ICON_STROKE } from '@/components/landing/accueil/accueil-maquette-icons';
import {
  ACCUEIL_BTN_PRIMARY_FULL,
  ACCUEIL_BTN_SECONDARY_FULL,
} from '@/components/landing/accueil/accueil-maquette-buttons';
import { RevealGroupShell } from '@/components/motion/RevealShell';
import { ACCUEIL_MOTION_REVEAL } from '@/components/landing/accueil/accueil-maquette-icons';
import { CtaVisio } from '@/components/CtaVisio';
import { LINKS } from '@/lib/internal-links';
import { PHOTOS } from '@/lib/photos';
import { isParcoursMetiers2027Visible } from '@/lib/parcours-metiers-2027-visibility';
import { AccueilParcoursMetiersAlerteTally } from '@/components/landing/accueil/AccueilParcoursMetiersAlerteTally';
import { CATALOGUE_PUBLIC_COUNT } from '@/lib/catalogue-public-meta';
import { libelleTarifParticipantCatalogue, TARIF_PARTICIPANT_NIV01_HT } from '@/lib/tarifs-catalogue-participant';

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
  const catalogueCount = CATALOGUE_PUBLIC_COUNT;
  const tarifApartir = libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV01_HT);

  return (
    <AccueilMaquetteSection
      id="formations-parcours"
      className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
      aria-labelledby="accueil-deux-offres-title"
    >
      <AccueilMaquetteHeading
        id="accueil-deux-offres-title"
        align="start"
        eyebrow="Offre"
        title="Deux façons de faire progresser vos équipes avec l'IA"
        description="Une formation courte pour démarrer vite, ou un parcours métier complet. Tout en présentiel avec l’équipe pédagogique — session collective ou intra selon votre zone."
      />

      <RevealGroupShell
        className={`accueil-maquette__grid grid gap-4 lg:gap-5 ${parcoursVisible ? 'lg:grid-cols-2' : 'lg:grid-cols-1'}`}
        staggerMs={ACCUEIL_MOTION_REVEAL.staggerMs}
        distance={ACCUEIL_MOTION_REVEAL.distance}
      >
        <article className="accueil-maquette-card--interactive flex h-full flex-col overflow-hidden rounded-2xl border border-[#DAE3F0] bg-[#F5F9FF] shadow-sm">
          <div className="flex flex-1 flex-col p-5 pb-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#EAF3FF] text-[#377CF3]">
                <Laptop className="h-5 w-5" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
              </span>
              <h3 className="font-display text-lg font-bold text-[#081A3D]">Formations IA BTP</h3>
              <AccueilMaquettePill variant="accent">Disponible maintenant</AccueilMaquettePill>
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
                    `À partir de ${tarifApartir}, prise en charge OPCO (Constructys, Atlas) selon éligibilité`,
                  ].map((line) => (
                    <li key={line} className="flex gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#377CF3]" strokeWidth={2.5} aria-hidden />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <OffreCarteMedia photo={photoFormations} />
            </div>
            <div className="mt-4 flex flex-col gap-2">
              <Link href={LINKS.formations} className={ACCUEIL_BTN_PRIMARY_FULL}>
                Voir les {catalogueCount} formations
                <ArrowRight className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
              </Link>
              <CtaVisio
                src="accueil-deux-offres"
                variant="secondary"
                className={ACCUEIL_BTN_SECONDARY_FULL}
              />
            </div>
          </div>
        </article>

        {parcoursVisible ? (
          <article className="accueil-maquette-card--interactive flex h-full flex-col overflow-hidden rounded-2xl border border-[#DAE3F0] bg-[#F5F9FF] shadow-sm">
            <div className="flex flex-1 flex-col p-5 pb-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#EAF3FF] text-[#377CF3]">
                  <HardHat className="h-5 w-5" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                </span>
                <h3 className="font-display text-lg font-bold text-[#081A3D]">
                  Parcours métiers BTP avec l&apos;IA
                </h3>
                <AccueilMaquettePill variant="violet">Sur programmation</AccueilMaquettePill>
              </div>
              <div className="mt-3 grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
                <div className="min-w-0">
                  <p className="text-sm leading-relaxed text-ofc-ink-muted">
                    Un parcours complet par métier, pour rendre vos équipes autonomes avec l&apos;IA.
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-[#081A3D]">
                    {[
                      'Conducteur de travaux, chargé d’affaires, maître d’œuvre (MOE)',
                      'Mises en situation sur vos documents de chantier',
                      'Une progression par étapes, avec une évaluation à chaque étape',
                    ].map((line) => (
                      <li key={line} className="flex gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#377CF3]" strokeWidth={2.5} aria-hidden />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <OffreCarteMedia photo={photoParcours} />
              </div>
              <AccueilParcoursMetiersAlerteTally className={`${ACCUEIL_BTN_SECONDARY_FULL} mt-4`} />
            </div>
          </article>
        ) : null}
      </RevealGroupShell>
    </AccueilMaquetteSection>
  );
}
