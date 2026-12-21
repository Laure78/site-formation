import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CtaVisio } from '@/components/CtaVisio';
import { LINKS } from '@/lib/internal-links';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { AO_CTA_SRC } from '@/lib/ao/routes';
import { PHOTOS } from '@/lib/photos';

/** Encart conversion — formation AO + analyse DCE + CTA visio unique. */
export function AoEncartIa({ src = AO_CTA_SRC }: { src?: string }) {
  const photo = PHOTOS.formationIaAppelsOffresDceBureau2026;

  return (
    <aside className="group ofc-framed-block overflow-hidden rounded-2xl border border-ofc-border bg-white shadow-ofc-sm">
      <div className="grid gap-0 md:grid-cols-[minmax(240px,0.95fr)_minmax(0,1.35fr)]">
        {/* Visuel : cadrage sur les écrans DCE / IA (côté droit de la photo) */}
        <div className="ofc-media-frame relative aspect-[16/10] self-stretch bg-ofc-canvas md:aspect-auto md:min-h-[260px]">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            className="ofc-media-zoom object-cover object-[78%_40%] md:object-[68%_38%]"
            sizes="(max-width: 768px) 100vw, 380px"
            quality={78}
          />
        </div>

        <div className="flex flex-col justify-center px-5 py-5 md:px-7 md:py-7">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ofc-accent">
            Formation
          </p>
          <h2 className="font-display mt-2 text-lg font-bold tracking-tight text-ofc-ink md:text-xl">
            Vous avez identifié un marché intéressant&nbsp;?
          </h2>
          <p className="mt-2 max-w-prose text-sm leading-relaxed text-ofc-ink-muted">
            Apprenez à analyser votre DCE et à préparer votre réponse avec l’intelligence artificielle —
            toujours avec validation humaine. Présentiel dans vos locaux ou en session collective.
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link
                href={LINKS.formationAO}
                className={`${OFC_LINK} inline-flex items-center gap-1`}
              >
                Découvrir la formation IA et appels d’offres BTP
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden />
              </Link>
            </li>
            <li>
              <Link
                href={LINKS.formationIaMaitriseOeuvre}
                className={`${OFC_LINK} inline-flex items-center gap-1`}
              >
                Formation IA et maîtrise d’œuvre
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden />
              </Link>
            </li>
            <li>
              <Link
                href={LINKS.iaAnalyseDce}
                className={`${OFC_LINK} inline-flex items-center gap-1`}
              >
                Analyse de DCE avec l’IA
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden />
              </Link>
            </li>
          </ul>
          <div className="mt-5">
            <CtaVisio src={src} variant="compact" />
          </div>
        </div>
      </div>
    </aside>
  );
}
