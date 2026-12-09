import Link from 'next/link';
import { ShortAnswerBlock } from '@/components/landing/ShortAnswerBlock';
import { ACCUEIL_EN_BREF } from '@/lib/geo-pages-copy';
import { dureeCatalogueParCode } from '@/lib/catalogue-duree-copy';
import { LINKS } from '@/lib/internal-links';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER } from '@/lib/ofc-section-classes';

/** Bloc GEO — réponse directe sous le hero (activité, public, zone). */
export function AccueilEnBrefSection() {
  return (
    <section
      className="border-b border-[#DAE3F0]/60 bg-white py-4 md:py-5"
      aria-labelledby="accueil-en-bref-title"
    >
      <div className={`${OFC_SECTION_INNER} accueil-maquette__inner px-4 sm:px-6 lg:px-8`}>
        <h2
          id="accueil-en-bref-title"
          className="font-display text-xs font-bold uppercase tracking-wide text-[#377CF3]"
        >
          En bref
        </h2>
        <ShortAnswerBlock>
          <span className="citation-sentence">{ACCUEIL_EN_BREF}</span>
        </ShortAnswerBlock>
        <p className="mt-4 text-sm leading-relaxed text-ofc-ink-muted">
          <Link href={LINKS.aPropos} className={`${OFC_LINK} font-medium`}>
            Présentation de Laure Olivié
          </Link>
          {' · '}
          <Link href={LINKS.formations} className={`${OFC_LINK} font-medium`}>
            Voir le catalogue des formations IA BTP
          </Link>
          {' · '}
          <Link href={LINKS.formationAO} className={`${OFC_LINK} font-medium`}>
            {`Formation appels d’offres et DCE (${dureeCatalogueParCode('NIV-02')})`}
          </Link>
          {' · '}
          <Link href={LINKS.formationIaIntraEntrepriseBtp} className={`${OFC_LINK} font-medium`}>
            Former mon équipe en intra-entreprise
          </Link>
          {' · '}
          <Link href={LINKS.formationIaConstruction} className={`${OFC_LINK} font-medium`}>
            Formations IA pour la construction
          </Link>
        </p>
      </div>
    </section>
  );
}
