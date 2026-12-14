import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AccueilMaquetteSection } from '@/components/landing/accueil/AccueilMaquetteSection';
import { AccueilMaquettePill } from '@/components/landing/accueil/AccueilMaquettePill';
import {
  ACCUEIL_BTN_PRIMARY,
  ACCUEIL_BTN_SECONDARY,
} from '@/components/landing/accueil/accueil-maquette-buttons';
import {
  ACCUEIL_MAQUETTE_ICON_STROKE,
  ACCUEIL_MOTION_REVEAL,
} from '@/components/landing/accueil/accueil-maquette-icons';
import { CtaDevis } from '@/components/CtaDevis';
import { RevealGroupShell, RevealShell } from '@/components/motion/RevealShell';
import { OFC_TYPE_H2 } from '@/lib/ofc-interaction-classes';
import { formatAnneesExperienceBTPCourt } from '@/lib/data/indicateurs-resultats';
import {
  POSITIONNEMENT_BENEFICES,
  POSITIONNEMENT_EQUIPE_FORMATEURS,
  POSITIONNEMENT_EQUIPE_SECTION,
  POSITIONNEMENT_TERRAIN_LAURE,
} from '@/lib/positionnement-experience-btp';

function Surtitre({ children }: { children: string }) {
  return (
    <p className="ofc-eyebrow text-[#8190A8]">
      <span className="font-semibold text-[#377CF3]" aria-hidden>
        /
      </span>
      {children}
    </p>
  );
}

/**
 * Positionnement différenciant accueil —
 * 1) Expérience terrain Laure · 2) Équipe formateurs BTP · 3) Bénéfices clients.
 * Placée après le bandeau de réassurance, avant le catalogue.
 */
export function AccueilPositionnementTerrainSection() {
  const laure = POSITIONNEMENT_TERRAIN_LAURE;
  const equipe = POSITIONNEMENT_EQUIPE_SECTION;
  const benefices = POSITIONNEMENT_BENEFICES;

  return (
    <>
      {/* ——— 1. Expérience terrain Laure ——— */}
      <AccueilMaquetteSection
        id="accueil-experience-terrain"
        tone="white"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="accueil-experience-terrain-title"
      >
        <RevealGroupShell
          className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_10.5rem] lg:items-start lg:gap-10"
          staggerMs={ACCUEIL_MOTION_REVEAL.staggerMs}
          distance={ACCUEIL_MOTION_REVEAL.distance}
        >
          <div className="min-w-0 order-2 lg:order-1">
            <Surtitre>{laure.surtitre}</Surtitre>
            <h2
              id="accueil-experience-terrain-title"
              className={`${OFC_TYPE_H2} mt-3 text-balance text-xl font-extrabold text-[#081A3D] md:text-2xl lg:text-[1.65rem] lg:leading-snug`}
            >
              {laure.h2}
            </h2>
            <div className="mt-5 space-y-3 text-sm leading-relaxed text-ofc-ink-muted md:text-[0.9375rem]">
              {laure.paragraphs.map((p) => (
                <p key={p.slice(0, 48)}>{p}</p>
              ))}
            </div>
            <footer className="mt-6 border-l-4 border-[#377CF3] pl-4">
              <p className="font-display text-base font-bold text-[#081A3D]">{laure.signatureName}</p>
              <p className="mt-0.5 text-sm text-ofc-ink-muted">{laure.signatureRole}</p>
            </footer>
            <p className="mt-6">
              <Link href={laure.ctaHref} className={ACCUEIL_BTN_SECONDARY}>
                {laure.ctaLabel}
                <ArrowRight className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
              </Link>
            </p>
          </div>

          <figure className="relative order-1 mx-auto w-[8.5rem] sm:w-[9.5rem] lg:order-2 lg:mx-0 lg:w-[10.5rem]">
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-[#F2F2F2] ring-1 ring-[#DAE3F0]">
              <Image
                src={laure.photo.src}
                alt={laure.photo.alt}
                fill
                className="object-cover"
                style={{ objectPosition: laure.photo.objectPosition ?? '50% 18%' }}
                sizes="168px"
                quality={85}
                priority={false}
              />
            </div>
            <figcaption className="mt-3 flex items-baseline gap-2">
              <span className="font-display text-3xl font-extrabold tabular-nums text-[#377CF3]">
                {formatAnneesExperienceBTPCourt().replace(/\s*ans$/, '')}
              </span>
              <span className="text-xs font-semibold leading-snug text-[#081A3D]">
                années d&apos;expérience
                <br />
                dans le BTP
              </span>
            </figcaption>
          </figure>
        </RevealGroupShell>
      </AccueilMaquetteSection>

      {/* ——— 2. Équipe formateurs ——— */}
      <AccueilMaquetteSection
        id="accueil-equipe-btp"
        tone="muted"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="accueil-equipe-btp-title"
      >
        <RevealShell className="mx-auto max-w-3xl text-center" distance={ACCUEIL_MOTION_REVEAL.distance}>
          <div className="flex justify-center">
            <AccueilMaquettePill variant="accent">Équipe pédagogique</AccueilMaquettePill>
          </div>
          <h2
            id="accueil-equipe-btp-title"
            className={`${OFC_TYPE_H2} mt-3 text-balance text-xl font-extrabold text-[#081A3D] md:text-2xl`}
          >
            {equipe.h2}
          </h2>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-ofc-ink-muted md:text-[0.9375rem]">
            {equipe.paragraphs.map((p) => (
              <p key={p.slice(0, 48)}>{p}</p>
            ))}
          </div>
        </RevealShell>

        <RevealGroupShell
          as="ul"
          itemAs="li"
          className="mt-8 grid list-none gap-4 sm:grid-cols-2 xl:grid-cols-4"
          staggerMs={ACCUEIL_MOTION_REVEAL.staggerMs}
          distance={ACCUEIL_MOTION_REVEAL.distance}
        >
          {POSITIONNEMENT_EQUIPE_FORMATEURS.map((f) => (
            <article
              key={f.id}
              className="flex h-full flex-col overflow-hidden rounded-xl border border-[#DAE3F0] bg-white shadow-sm"
            >
              <div className="relative aspect-[4/5] bg-[#F2F2F2]">
                <Image
                  src={f.photo.src}
                  alt={f.photo.alt}
                  fill
                  className="object-cover"
                  style={{
                    objectPosition: f.photo.objectPosition ?? '50% 15%',
                    ...('objectScale' in f.photo &&
                    typeof f.photo.objectScale === 'number' &&
                    f.photo.objectScale !== 1
                      ? { transform: `scale(${f.photo.objectScale})` }
                      : {}),
                  }}
                  sizes="(max-width: 640px) 90vw, (max-width: 1280px) 45vw, 240px"
                />
              </div>
              <div className="flex flex-1 flex-col p-4 text-left">
                <h3 className="font-display text-base font-bold uppercase tracking-wide text-[#081A3D]">
                  {f.prenom} {f.nom}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#377CF3]">{f.expertise}</p>
                <ul className="mt-3 flex-1 space-y-1.5 text-xs leading-snug text-ofc-ink-muted">
                  {f.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                {/* Laure : déjà liée via « Découvrir mon parcours » (anti-doublon URL). */}
                {f.id !== 'laure-olivie' ? (
                  <p className="mt-3">
                    <Link
                      href={f.href}
                      className="text-xs font-semibold text-[#377CF3] hover:underline"
                    >
                      Voir le profil
                    </Link>
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </RevealGroupShell>

        <RevealShell
          className="mt-8 flex justify-center"
          delay={ACCUEIL_MOTION_REVEAL.contentDelayMs}
          distance={ACCUEIL_MOTION_REVEAL.distance}
        >
          <Link href={equipe.ctaHref} className={ACCUEIL_BTN_PRIMARY}>
            {equipe.ctaLabel}
            <ArrowRight className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
          </Link>
        </RevealShell>
      </AccueilMaquetteSection>

      {/* ——— 3. Bénéfices clients ——— */}
      <AccueilMaquetteSection
        id="accueil-benefices-terrain"
        tone="white"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
        aria-labelledby="accueil-benefices-terrain-title"
      >
        <RevealShell className="mx-auto max-w-3xl text-center" distance={ACCUEIL_MOTION_REVEAL.distance}>
          <h2
            id="accueil-benefices-terrain-title"
            className={`${OFC_TYPE_H2} text-balance text-xl font-extrabold text-[#081A3D] md:text-2xl`}
          >
            {benefices.h2}
          </h2>
        </RevealShell>

        <RevealGroupShell
          as="ul"
          itemAs="li"
          className="mt-8 grid list-none gap-4 sm:grid-cols-2"
          staggerMs={ACCUEIL_MOTION_REVEAL.staggerMs}
          distance={ACCUEIL_MOTION_REVEAL.distance}
        >
          {benefices.items.map((item) => (
            <article
              key={item.num}
              className="rounded-xl border border-[#DAE3F0] border-b-[3px] border-b-[#377CF3] bg-[#F8FAFC] p-5 text-left shadow-sm"
            >
              <p className="font-display text-2xl font-extrabold tabular-nums text-[#377CF3]">
                {item.num}
              </p>
              <h3 className="mt-2 font-display text-base font-bold text-[#081A3D] md:text-lg">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ofc-ink-muted">{item.body}</p>
            </article>
          ))}
        </RevealGroupShell>

        <RevealShell
          className="mt-8 flex justify-center"
          delay={ACCUEIL_MOTION_REVEAL.contentDelayMs}
          distance={ACCUEIL_MOTION_REVEAL.distance}
        >
          <CtaDevis className={`${ACCUEIL_BTN_PRIMARY} !w-auto`} />
        </RevealShell>
      </AccueilMaquetteSection>
    </>
  );
}
