import Image from 'next/image';
import Link from 'next/link';
import { CtaVisio } from '@/components/CtaVisio';
import { LINKS } from '@/lib/internal-links';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { AO_CTA_SRC } from '@/lib/ao/routes';
import { PHOTOS } from '@/lib/photos';

/** Encart conversion — formation AO + analyse DCE + CTA visio unique. */
export function AoEncartIa({ src = AO_CTA_SRC }: { src?: string }) {
  const photo = PHOTOS.formationIaAppelsOffresBtpHero2026;
  return (
    <aside className="overflow-hidden rounded-[8px] border border-[#377CF3]/25 bg-[#F2F2F2]">
      <div className="grid gap-0 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div className="relative min-h-[160px] md:min-h-full">
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            className="h-full max-h-56 w-full object-cover md:absolute md:inset-0 md:max-h-none"
            sizes="(max-width: 768px) 100vw, 280px"
            quality={70}
          />
        </div>
        <div className="px-5 py-5 md:px-6">
          <h2 className="text-lg font-semibold text-slate-900">
            Préparer votre réponse avec l’IA
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            Analysez un DCE et structurez un mémoire technique avec ChatGPT ou Claude — toujours avec
            validation humaine. Présentiel en Île-de-France.
          </p>
          <ul className="mt-3 space-y-1.5 text-sm">
            <li>
              <Link href={LINKS.formationAO} className={OFC_LINK}>
                Formation IA appels d’offres BTP
              </Link>
            </li>
            <li>
              <Link href={LINKS.iaAnalyseDce} className={OFC_LINK}>
                Analyser un DCE avec l’IA
              </Link>
            </li>
          </ul>
          <div className="mt-4">
            <CtaVisio src={src} />
          </div>
        </div>
      </div>
    </aside>
  );
}
