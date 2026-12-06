import Link from 'next/link';
import { CtaDevis } from '@/components/CtaDevis';
import { CtaVisio } from '@/components/CtaVisio';
import { Reveal } from '@/components/motion/Reveal';
import { LINKS } from '@/lib/internal-links';
import {
  OFC_CTA_GHOST_ON_ACCENT,
} from '@/lib/ofc-interaction-classes';
import { OFC_SEC, OFC_SECTION_INNER } from '@/lib/ofc-section-classes';

export function AvisClientsFinalCta() {
  return (
    <section className={OFC_SEC.accentLoose}>
      <div className={`${OFC_SECTION_INNER} flex max-w-3xl flex-col items-center text-center`}>
        <Reveal>
          <h2 className="font-display text-2xl font-bold text-white md:text-2xl">
            Vous souhaitez former vos équipes à l&apos;intelligence artificielle&nbsp;?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-blue-100 md:text-lg">
            Formations en présentiel pour les professionnels du BTP — inter et intra-entreprises en
            Île-de-France (75, 77, 78, 91, 92, 93, 94, 95). Intra-entreprise sur demande à Lyon,
            Bordeaux, Nantes et Rennes.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-blue-100/90">
            Organisme de formation certifié Qualiopi. Prise en charge OPCO selon éligibilité et
            conditions du financeur —{' '}
            <Link href={LINKS.financement} className="font-medium text-white underline-offset-2 hover:underline">
              financement formation
            </Link>
            .
          </p>
        </Reveal>

        <Reveal className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center">
          <CtaDevis
            variant="secondary"
            className="w-full border-white bg-white text-[#377CF3] hover:bg-slate-50 sm:w-auto"
          />
          <CtaVisio
            src="avis-clients-footer"
            className={`${OFC_CTA_GHOST_ON_ACCENT} w-full sm:w-auto`}
          />
        </Reveal>

        <Reveal className="mt-8">
          <Link
            href={LINKS.formationIaBtp}
            className="text-sm font-medium text-blue-100 transition-colors hover:text-white"
          >
            Découvrir nos formations IA BTP
          </Link>
          <span className="mx-2 text-blue-200" aria-hidden>
            ·
          </span>
          <Link
            href={LINKS.parcoursMetiers}
            className="text-sm font-medium text-blue-100 transition-colors hover:text-white"
          >
            Parcours métiers
          </Link>
        </Reveal>
      </div>
    </section>
  );
}