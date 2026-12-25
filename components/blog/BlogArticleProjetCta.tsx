import Link from 'next/link';
import { CtaVisio } from '@/components/CtaVisio';
import { LINKS } from '@/lib/internal-links';
import { OFC_CTA_SECONDARY } from '@/lib/ofc-interaction-classes';

type Props = {
  src: string;
};

/** Encadré de fin d’article — catalogue + visio, libellés CTA canoniques. */
export function BlogArticleProjetCta({ src }: Props) {
  return (
    <aside
      className="not-prose my-10 rounded-2xl border border-[#377CF3]/25 bg-[#F7F9FC] p-6 md:p-8"
      aria-labelledby="blog-projet-cta-heading"
    >
      <h2 id="blog-projet-cta-heading" className="font-display text-xl font-semibold text-slate-900">
        Comment intégrer concrètement l’IA dans votre entreprise du BTP ?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-slate-700 md:text-base">
        Découvrez des formations adaptées aux pratiques professionnelles de vos équipes : analyse des
        appels d’offres, préparation de chantier, comptes rendus, gestion documentaire et agents IA
        métier.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Link
          href={LINKS.formations}
          className={`${OFC_CTA_SECONDARY} inline-flex min-h-11 items-center justify-center px-5 py-2.5 text-sm font-semibold`}
        >
          Découvrir les formations IA BTP
        </Link>
        <CtaVisio src={src} />
      </div>
    </aside>
  );
}
