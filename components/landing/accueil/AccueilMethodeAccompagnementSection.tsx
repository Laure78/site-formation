import { Fragment } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import {
  ACCUEIL_METHODE_ACCOMPAGNEMENT_ETAPES,
  ACCUEIL_METHODE_ACCOMPAGNEMENT_LEAD,
} from '@/lib/accueil-config';
import {
  AccueilMaquetteHeading,
  AccueilMaquetteSection,
} from '@/components/landing/accueil/AccueilMaquetteSection';
import { ACCUEIL_MAQUETTE_ICON_STROKE } from '@/components/landing/accueil/accueil-maquette-icons';
import { RevealShell } from '@/components/motion/RevealShell';
import { ACCUEIL_MOTION_REVEAL } from '@/components/landing/accueil/accueil-maquette-icons';

/** Méthode en 4 étapes — flux horizontal avec flèches (maquette). */
export function AccueilMethodeAccompagnementSection() {
  const etapes = ACCUEIL_METHODE_ACCOMPAGNEMENT_ETAPES;

  return (
    <AccueilMaquetteSection tone="muted" aria-labelledby="accueil-methode-title">
      <AccueilMaquetteHeading
        id="accueil-methode-title"
        align="start"
        eyebrow="Méthode"
        title="Notre méthode, en 4 étapes"
        description={ACCUEIL_METHODE_ACCOMPAGNEMENT_LEAD}
      />

      <ol className="accueil-maquette__grid flex list-none flex-col gap-1 lg:flex-row lg:items-stretch lg:gap-0">
        {etapes.map((etape, index) => (
          <Fragment key={etape.n}>
            {index > 0 ? (
              <li
                className="flex list-none items-center justify-center py-0.5 lg:w-6 lg:shrink-0 lg:py-0"
                aria-hidden
              >
                <ArrowDown className="h-5 w-5 text-[#C5C5C5] lg:hidden" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} />
                <ArrowRight
                  className="hidden h-5 w-5 text-[#C5C5C5] lg:block"
                  strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE}
                />
              </li>
            ) : null}
            <RevealShell
              as="li"
              className="min-w-0 flex-1 list-none"
              delay={index * ACCUEIL_MOTION_REVEAL.staggerMs}
              distance={ACCUEIL_MOTION_REVEAL.distance}
            >
              <article className="accueil-maquette-card--interactive flex h-full items-start gap-3 rounded-xl border border-ofc-border bg-white p-4 shadow-sm motion-reduce:transition-none lg:min-h-[5.75rem]">
                <span
                  className="font-display text-sm font-semibold tabular-nums tracking-tight text-[#377CF3]"
                  aria-hidden
                >
                  {String(etape.n).padStart(2, '0')}
                </span>
                <div className="min-w-0 pt-0.5">
                  <h3 className="font-display text-sm font-bold leading-snug text-[#101936]">{etape.titre}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-ofc-ink-muted">{etape.detail}</p>
                </div>
              </article>
            </RevealShell>
          </Fragment>
        ))}
      </ol>
    </AccueilMaquetteSection>
  );
}
