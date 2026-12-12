import Link from 'next/link';
import { ArrowRight, ClipboardCheck, Sparkles, Target } from 'lucide-react';
import { AccueilMaquetteSection } from '@/components/landing/accueil/AccueilMaquetteSection';
import { ACCUEIL_MAQUETTE_ICON_STROKE } from '@/components/landing/accueil/accueil-maquette-icons';
import { ACCUEIL_BTN_PRIMARY } from '@/components/landing/accueil/accueil-maquette-buttons';
import { RevealShell } from '@/components/motion/RevealShell';
import { ACCUEIL_MOTION_REVEAL } from '@/components/landing/accueil/accueil-maquette-icons';
import { LINKS } from '@/lib/internal-links';
import { OFC_TYPE_H2 } from '@/lib/ofc-interaction-classes';

const POINTS = [
  'Score de maturité IA et organisation numérique',
  'Vos 3 priorités d’usage sur devis, DCE, chantier ou administratif',
  'Potentiel de gain de temps et parcours catalogue recommandé',
] as const;

/** Accueil — diagnostic IA BTP gratuit (2 min, sans engagement). */
export function AccueilDiagnosticIaBtpSection() {
  return (
    <AccueilMaquetteSection
      id="accueil-diagnostic-ia"
      className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
      aria-labelledby="accueil-diagnostic-ia-title"
      tone="muted"
    >
      <RevealShell distance={ACCUEIL_MOTION_REVEAL.distance}>
        <div className="overflow-hidden rounded-2xl border border-[#377CF3]/20 bg-gradient-to-br from-[#EAF3FF] via-white to-[#F5F9FF] shadow-sm">
          <div className="grid gap-6 p-5 md:p-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-10">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#377CF3] shadow-sm ring-1 ring-[#377CF3]/15">
                  <Target className="h-5 w-5" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                </span>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#377CF3]">
                  Diagnostic IA gratuit — 2 minutes
                </p>
              </div>
              <h2
                id="accueil-diagnostic-ia-title"
                className={`${OFC_TYPE_H2} mt-3 text-left text-xl font-extrabold text-[#081A3D] md:text-2xl`}
              >
                Diagnostic IA BTP — où gagner du temps en priorité ?
              </h2>
              <p className="mt-2 text-base leading-relaxed text-ofc-ink-muted">
                En 2 minutes, identifiez les tâches à fort potentiel dans votre entreprise : devis, DCE,
                chantier, appels d&apos;offres et pilotage.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-[#081A3D]">
                {POINTS.map((line) => (
                  <li key={line} className="flex gap-2">
                    <ClipboardCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#377CF3]"
                      strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE}
                      aria-hidden
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-ofc-ink-muted">100 % gratuit · sans engagement · Qualiopi</p>
            </div>
            <div className="flex shrink-0 flex-col items-stretch gap-3 sm:flex-row lg:flex-col lg:items-end">
              <Link href={LINKS.diagnostic} data-cta="diagnostic-accueil" className={`${ACCUEIL_BTN_PRIMARY} min-h-11`}>
                <Sparkles className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                Faire le diagnostic IA
                <ArrowRight className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </RevealShell>
    </AccueilMaquetteSection>
  );
}
