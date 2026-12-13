import Link from 'next/link';
import {
  ACCUEIL_RESULTATS_PRODUITS_MAQUETTE,
} from '@/lib/accueil-config';
import {
  ACCUEIL_MAQUETTE_ICON_STROKE,
  ACCUEIL_RESULTAT_ICONS,
} from '@/components/landing/accueil/accueil-maquette-icons';
import { AccueilMaquetteArrowButton } from '@/components/landing/accueil/AccueilMaquetteArrowButton';
import { AccueilMaquetteSection } from '@/components/landing/accueil/AccueilMaquetteSection';
import { RevealGroupShell } from '@/components/motion/RevealShell';
import { ACCUEIL_MOTION_REVEAL } from '@/components/landing/accueil/accueil-maquette-icons';
import { AccueilMaquetteEyebrow } from '@/components/landing/accueil/AccueilMaquetteSection';
import { OFC_TYPE_H2 } from '@/lib/ofc-interaction-classes';

/**
 * Résultats concrets — grille maquette.
 * Le bloc « Pourquoi choisir Laure Olivié » est remplacé par
 * AccueilPositionnementTerrainSection (expérience terrain + équipe + bénéfices).
 */
export function AccueilResultatsPourquoiSection() {
  return (
    <AccueilMaquetteSection tone="muted" aria-labelledby="accueil-resultats-title">
      <RevealGroupShell distance={ACCUEIL_MOTION_REVEAL.distance}>
        <div className="min-w-0">
          <AccueilMaquetteEyebrow>Résultats</AccueilMaquetteEyebrow>
          <h2
            id="accueil-resultats-title"
            className={`${OFC_TYPE_H2} text-[clamp(1.625rem,1.15rem+1.4vw,2.5rem)] font-semibold leading-[1.18] tracking-tight text-[#081A3D]`}
          >
            Ce que vos équipes sauront produire
          </h2>
          <ul className="mt-4 grid list-none gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ACCUEIL_RESULTATS_PRODUITS_MAQUETTE.map((item) => {
              const Icon = ACCUEIL_RESULTAT_ICONS[item.id];
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    aria-label={item.ariaLabel}
                    className="accueil-maquette-card--interactive group flex h-full flex-col rounded-xl border border-[#DAE3F0] bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF3FF] text-[#377CF3]">
                        <Icon className="h-5 w-5" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                      </span>
                      <AccueilMaquetteArrowButton className="!h-9 !w-9" />
                    </div>
                    <h3 className="mt-2 font-display text-sm font-bold text-[#081A3D]">{item.titre}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ofc-ink-muted">{item.phrase}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-xs leading-relaxed text-ofc-ink-muted">
            Les documents produits avec l&apos;IA doivent être relus et validés par un professionnel.
          </p>
        </div>
      </RevealGroupShell>
    </AccueilMaquetteSection>
  );
}
