import Link from 'next/link';
import { CtaVisio } from '@/components/CtaVisio';
import { LINKS } from '@/lib/internal-links';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { AO_CTA_SRC } from '@/lib/ao/routes';

/** Encart conversion — formation AO + analyse DCE + CTA visio unique. */
export function AoEncartIa({ src = AO_CTA_SRC }: { src?: string }) {
  return (
    <aside className="rounded-[8px] border border-[#377CF3]/25 bg-[#F2F2F2] px-5 py-5 md:px-6">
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
    </aside>
  );
}
