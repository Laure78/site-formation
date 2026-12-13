'use client';

import Image from 'next/image';
import { CalendarDays } from 'lucide-react';
import { CtaVisio } from '@/components/CtaVisio';
import { CtaDevis } from '@/components/CtaDevis';
import { OFC_SECTION_INNER } from '@/lib/ofc-section-classes';
import { contactDevisHref } from '@/lib/contact-href';
import { PHOTOS } from '@/lib/photos';

const VISIO_SRC = 'accueil-cta-final';
const ICON_STROKE = 1.875;

/** CTA final accueil — bandeau bleu électrique + visio + devis. */
export function AccueilCtaFinalSection() {
  const photo = PHOTOS.accueilCtaFinalChantier;

  return (
    <section className="bg-white py-10 md:py-14" aria-labelledby="accueil-cta-final">
      <div className={`${OFC_SECTION_INNER} accueil-maquette__inner px-4 sm:px-6 lg:px-8`}>
        <div className="accueil-maquette-cta-final relative overflow-hidden rounded-2xl bg-[#377CF3]">
          <div className="relative flex min-h-[13rem] items-center p-6 md:min-h-[16rem] md:p-10">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(max-width: 1024px) 0px, 22rem"
              className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-[min(46%,20rem)] object-cover object-center opacity-90 lg:block"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 hidden w-[min(50%,22rem)] bg-gradient-to-l from-[#377CF3]/20 via-[#377CF3]/85 to-[#377CF3] lg:block"
              aria-hidden
            />
            <div className="relative z-10 min-w-0 max-w-xl">
              <p className="ofc-eyebrow mb-3 text-white/70">
                <span className="font-semibold text-white" aria-hidden>
                  /
                </span>
                Visio
              </p>
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/25">
                <CalendarDays className="h-5 w-5" strokeWidth={ICON_STROKE} aria-hidden />
              </div>
              <h2
                id="accueil-cta-final"
                className="font-display text-[clamp(1.5rem,1.15rem+1.2vw,2.25rem)] font-semibold leading-tight tracking-tight text-white"
              >
                Échangeons sur votre projet de formation
              </h2>
              <p className="mt-3 text-base leading-relaxed text-white/90">
                Formons vos équipes sur vos propres documents — devis, DCE, comptes rendus, mémoires
                techniques. Visio découverte gratuite ou devis écrit.
              </p>
              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <CtaVisio
                  src={VISIO_SRC}
                  data-cta="visio"
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#377CF3] hover:bg-white/95 sm:w-auto"
                />
                <CtaDevis
                  href={contactDevisHref({ src: 'accueil-cta-final' })}
                  variant="secondary"
                  className="!inline-flex min-h-11 w-full !items-center !justify-center !rounded-lg !border !border-white/80 !bg-transparent px-5 py-2.5 !text-sm !font-semibold !text-white hover:!bg-white/10 sm:w-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
