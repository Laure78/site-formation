import Link from 'next/link';
import { ArrowRight, Bot, Layers, Sparkles, Wrench } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { AccueilParcoursMonteeLink } from '@/components/landing/accueil/AccueilParcoursMonteeLink';
import { getAccueilParcoursMonteeEtapes } from '@/lib/accueil-parcours-montee';
import {
  OFC_CARD,
  OFC_CARD_ARROW,
  OFC_EYEBROW,
  OFC_TYPE_H2,
  OFC_TYPE_H3,
  OFC_TYPE_LEAD,
} from '@/lib/ofc-interaction-classes';

const ICONS = {
  decouvrir: Sparkles,
  appliquer: Wrench,
  standardiser: Layers,
  automatiser: Bot,
} as const;

/** Frise de progression — 4 étapes, pas une certification ni un prérequis. */
export function AccueilParcoursMonteeSection() {
  const etapes = getAccueilParcoursMonteeEtapes();

  return (
    <section
      id="accueil-parcours-montee"
      className="scroll-mt-24 bg-white"
      aria-labelledby="accueil-parcours-montee-title"
    >
      <Container className="py-[clamp(1.75rem,4vw,3rem)]">
        <p className={`${OFC_EYEBROW} text-ofc-accent`}>Progression possible</p>
        <h2 id="accueil-parcours-montee-title" className={`${OFC_TYPE_H2} mt-3`}>
          De la découverte de l’IA à son intégration dans vos métiers
        </h2>
        <p className={`${OFC_TYPE_LEAD} mt-4`}>
          Construisez un parcours adapté au niveau de vos collaborateurs et aux besoins
          opérationnels de votre entreprise.
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ofc-ink-muted">
          Ces étapes décrivent une progression possible. Elles ne constituent ni des niveaux de
          certification officiels, ni des prérequis obligatoires.
        </p>

        <ol className="mt-8 grid list-none gap-4 p-0 md:grid-cols-2 xl:grid-cols-4">
          {etapes.map((etape) => {
            const Icon = ICONS[etape.id];
            return (
              <li key={etape.id} className="min-w-0">
                <article className={`${OFC_CARD} flex h-full flex-col p-5`}>
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#EFF6FF] text-sm font-bold text-[#377CF3]">
                      {etape.numero}
                    </span>
                    <Icon className="h-5 w-5 text-[#377CF3]" aria-hidden />
                  </div>
                  <h3 className={`${OFC_TYPE_H3} mt-4`}>{etape.titre}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ofc-ink-muted">{etape.objectif}</p>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ofc-ink-muted">
                    {etape.usages.map((usage) => (
                      <li key={usage}>{usage}</li>
                    ))}
                  </ul>
                  {etape.formations.length > 0 ? (
                    <ul className="mt-4 space-y-1">
                      {etape.formations.map((formation) => (
                        <li key={formation.href}>
                          <Link
                            href={formation.href}
                            className="text-sm font-medium text-[#155EDD] underline-offset-2 hover:underline"
                          >
                            {formation.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  <AccueilParcoursMonteeLink
                    href={etape.href}
                    etapeId={etape.id}
                    className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-[#081A3D]"
                  >
                    {etape.ctaLabel}
                    <ArrowRight className={`${OFC_CARD_ARROW} h-4 w-4`} aria-hidden />
                  </AccueilParcoursMonteeLink>
                </article>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
