import Link from 'next/link';
import Image from 'next/image';
import { ExternalLinkAnchor } from '@/components/ExternalLink';
import { ACCUEIL_LOGOS_PARTENAIRES } from '@/lib/accueil-config';
import { QUALIOPI_LEGAL } from '@/lib/qualiopi-legal';
import { LINKS } from '@/lib/internal-links';
import { ORGANISME_FORMATION_QUALIOPI } from '@/lib/marque-identite';
import { PARTNER_LOGO_BAND_CELL } from '@/lib/client-logos';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { AccueilMaquetteSection } from '@/components/landing/accueil/AccueilMaquetteSection';
import { RevealGroupShell, RevealShell } from '@/components/motion/RevealShell';
import { ACCUEIL_MOTION_REVEAL } from '@/components/landing/accueil/accueil-maquette-icons';

/** Logos partenaires — bande compacte (SEO / E-E-A-T). */
export function AccueilPreuvesConfianceSection() {
  return (
    <AccueilMaquetteSection tone="white" aria-labelledby="accueil-preuves-title">
      <RevealShell distance={ACCUEIL_MOTION_REVEAL.distance} className="max-w-3xl text-left">
        <p className="ofc-eyebrow mb-3 text-[#8190A8]">
          <span className="font-semibold text-[#377CF3]" aria-hidden>
            /
          </span>
          Confiance
        </p>
        <h2
          id="accueil-preuves-title"
          className="font-display text-[clamp(1.625rem,1.15rem+1.4vw,2.5rem)] font-semibold leading-[1.18] tracking-tight text-[#081A3D]"
        >
          Preuves de confiance
        </h2>
        <p className="mt-2 font-display text-base font-bold leading-snug text-ofc-ink">
          Des entreprises du BTP en Île-de-France nous font confiance.
        </p>
      </RevealShell>

      <RevealGroupShell
        as="ul"
        itemAs="li"
        className="accueil-maquette__grid flex flex-wrap items-center justify-center gap-x-6 gap-y-4 sm:gap-x-8"
        staggerMs={ACCUEIL_MOTION_REVEAL.staggerMs}
        distance={ACCUEIL_MOTION_REVEAL.distance}
        aria-label="Logos clients et partenaires"
      >
        {ACCUEIL_LOGOS_PARTENAIRES.map((logo) => (
            <ExternalLinkAnchor
              key={logo.id}
              href={logo.href}
              title={logo.linkTitle ?? `Site officiel ${logo.name}`}
              className="group flex flex-col items-center gap-1 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
            >
              <div
                className={`${PARTNER_LOGO_BAND_CELL.className} grayscale opacity-75 transition group-hover:grayscale-0 group-hover:opacity-100`}
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  fill
                  loading="lazy"
                  sizes={PARTNER_LOGO_BAND_CELL.sizes}
                  className="object-contain object-center"
                  quality={70}
                />
              </div>
              {'caption' in logo && logo.caption ? (
                <span className="text-[0.65rem] font-medium tracking-wide text-ofc-ink-muted">
                  {logo.caption}
                </span>
              ) : null}
            </ExternalLinkAnchor>
        ))}
      </RevealGroupShell>

      <RevealShell delay={ACCUEIL_MOTION_REVEAL.contentDelayMs} distance={ACCUEIL_MOTION_REVEAL.distance}>
      <p className="mt-3 text-center text-xs text-ofc-ink-muted">
        {ORGANISME_FORMATION_QUALIOPI} ·{' '}
        <Link href={QUALIOPI_LEGAL.certificatPdfHref} className={`${OFC_LINK} font-semibold`}>
          Voir le certificat
        </Link>
        {' · '}
        <Link href={LINKS.avisClients} className={`${OFC_LINK} font-semibold`}>
          Lire les avis clients
        </Link>
      </p>
      </RevealShell>
    </AccueilMaquetteSection>
  );
}
