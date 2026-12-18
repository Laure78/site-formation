import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { FormateurShowcaseCard } from '@/components/formateurs/FormateurShowcaseCard';
import {
  AccueilMaquetteHeading,
  AccueilMaquetteSection,
} from '@/components/landing/accueil/AccueilMaquetteSection';
import { AccueilMaquettePill } from '@/components/landing/accueil/AccueilMaquettePill';
import { ACCUEIL_MAQUETTE_ICON_STROKE } from '@/components/landing/accueil/accueil-maquette-icons';
import { ACCUEIL_LINK_ACCENT } from '@/components/landing/accueil/accueil-maquette-buttons';
import { RevealGroupShell, RevealShell } from '@/components/motion/RevealShell';
import { ACCUEIL_MOTION_REVEAL } from '@/components/landing/accueil/accueil-maquette-icons';
import { getFormateursHubProfiles, type FormateurProfile } from '@/lib/formateurs';
import { LINKS } from '@/lib/internal-links';

const ACCUEIL_FORMATEURS_TEASER_COUNT = 3;
const ACCUEIL_FORMATEUR_LAURE_ID = 'laure-olivie';

/** Teaser accueil — Laure en tête, puis les autres profils hub. */
function getAccueilFormateursTeaser(): readonly FormateurProfile[] {
  const all = getFormateursHubProfiles();
  const laure = all.find((f) => f.id === ACCUEIL_FORMATEUR_LAURE_ID);
  const others = all.filter((f) => f.id !== ACCUEIL_FORMATEUR_LAURE_ID);
  const ordered = laure ? [laure, ...others] : [...all];
  return ordered.slice(0, ACCUEIL_FORMATEURS_TEASER_COUNT);
}

/** Équipe pédagogique — aperçu des profils publiés (maquette accueil). */
export function AccueilFormateursMaquetteSection() {
  const formateurs = getAccueilFormateursTeaser();

  return (
    <AccueilMaquetteSection
      id="accueil-formateurs"
      tone="white"
      className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
      aria-labelledby="accueil-formateurs-title"
    >
      <div className="flex flex-col items-center gap-3">
        <AccueilMaquettePill>Équipe pédagogique</AccueilMaquettePill>
        <AccueilMaquetteHeading
          id="accueil-formateurs-title"
          title="Nos formateurs IA spécialisés BTP"
          description="Laure Olivié et l’équipe pédagogique animent vos sessions en présentiel — session collective en Île-de-France, intra dans vos locaux. Profils, programmes et zones d’intervention par formateur sur la page dédiée."
        />
      </div>

      <RevealGroupShell
        as="ul"
        itemAs="li"
        className="accueil-maquette__grid !mt-6 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-3"
        staggerMs={ACCUEIL_MOTION_REVEAL.staggerMs}
        distance={ACCUEIL_MOTION_REVEAL.distance}
      >
        {formateurs.map((formateur, index) => (
          <FormateurShowcaseCard
            key={formateur.id}
            formateur={formateur}
            portraitPriority={index === 0}
          />
        ))}
      </RevealGroupShell>

      <RevealShell
        className="mt-6 flex flex-col items-center gap-2 sm:flex-row sm:justify-center sm:gap-4"
        delay={ACCUEIL_MOTION_REVEAL.contentDelayMs}
        distance={ACCUEIL_MOTION_REVEAL.distance}
      >
        <Link
          href={LINKS.formateurs}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#377CF3] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#2f6bd4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
        >
          Découvrir toute l&apos;équipe
          <ArrowRight className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
        </Link>
        <Link href={LINKS.aPropos} className={`text-sm ${ACCUEIL_LINK_ACCENT}`}>
          Notre organisme OFC
        </Link>
      </RevealShell>
    </AccueilMaquetteSection>
  );
}
