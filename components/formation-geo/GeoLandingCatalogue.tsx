import Link from 'next/link';
import { GeoLandingCatalogueFilter } from '@/components/formation-geo/GeoLandingCatalogueFilter';
import type { GeoLandingCatalogueCard } from '@/lib/geo-landing-catalogue';
import { LINKS } from '@/lib/internal-links';
import { OFC_LINK, OFC_TYPE_H2, OFC_TYPE_LEAD } from '@/lib/ofc-interaction-classes';
import { OFC_SEC, OFC_SECTION_INNER } from '@/lib/ofc-section-classes';
import { MENTIONS_TVA_REGIMES_COURT } from '@/lib/tarifs-sessions';
import { SITE_INTRA_TARIF_IDENTIQUE_COPY } from '@/lib/site-config';

type Props = {
  cards: readonly GeoLandingCatalogueCard[];
  modalite: string;
  heading: string;
};

export function GeoLandingCatalogue({ cards, modalite, heading }: Props) {
  return (
    <section
      id="formations"
      className={`${OFC_SEC.muted} scroll-mt-[calc(var(--site-header-height)+0.75rem)]`}
      aria-labelledby="geo-formations-titre"
    >
      <div className={OFC_SECTION_INNER}>
        <h2 id="geo-formations-titre" className={OFC_TYPE_H2}>
          {heading}
        </h2>
        <p className={`mt-3 max-w-3xl ${OFC_TYPE_LEAD}`}>
          Mêmes programmes Qualiopi que le{' '}
          <Link href={LINKS.formations} className={OFC_LINK}>
            catalogue des formations IA BTP
          </Link>
          . {SITE_INTRA_TARIF_IDENTIQUE_COPY} {MENTIONS_TVA_REGIMES_COURT}.
        </p>
        <div className="mt-8">
          <GeoLandingCatalogueFilter cards={cards} modalite={modalite} />
        </div>
      </div>
    </section>
  );
}
