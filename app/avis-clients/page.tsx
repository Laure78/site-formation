import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { AvisClientsHero } from '@/components/avis-clients/AvisClientsHero';
import { AvisClientsTransparencyNotice } from '@/components/avis-clients/AvisClientsTransparencyNotice';
import { AvisClientsTestimonialsSection } from '@/components/avis-clients/AvisClientsTestimonialsSection';
import { AvisClientsRetoursSection } from '@/components/avis-clients/AvisClientsRetoursSection';
import { AvisClientsIndicateursSection } from '@/components/avis-clients/AvisClientsIndicateursSection';
import { AvisClientsLeaveReviewCta } from '@/components/avis-clients/AvisClientsLeaveReviewCta';
import { AvisClientsFinalCta } from '@/components/avis-clients/AvisClientsFinalCta';
import { AvisClientsMetiersAnchors } from '@/components/avis-clients/AvisClientsMetiersAnchors';
import { FormationsFaqSection } from '@/components/formations/FormationsFaqSection';
import { createPageMetadata } from '@/lib/seo';
import { LINKS } from '@/lib/internal-links';
import {
  AVIS_CLIENTS_META_DESCRIPTION,
  AVIS_CLIENTS_META_TITLE,
  AVIS_CLIENTS_PATH,
} from '@/lib/avis-clients-page-config';
import { FAQ_AVIS_CLIENTS_PAGE } from '@/lib/avis-clients-page-faq';
import {
  getAvisClientsPageData,
  mergeAvisClientsDisplayReviews,
} from '@/lib/google-reviews-page';
import { resolveAvisClientsGoogleAggregate } from '@/lib/avis-clients-google-public';
import { getAvisClientsPageJsonLd } from '@/lib/schema-avis-clients-page';
import { SCHEMA_GOOGLE_REVIEWS_VIEW_URL } from '@/lib/schema-constants';

export const revalidate = 21600;

export const metadata = createPageMetadata({
  title: 'Avis clients formations IA BTP',
  titleAbsolute: AVIS_CLIENTS_META_TITLE,
  description: AVIS_CLIENTS_META_DESCRIPTION,
  descriptionFinal: true,
  path: AVIS_CLIENTS_PATH,
  keywords: [
    'avis Laure Olivié',
    'avis formation IA BTP',
    'avis formation ChatGPT BTP',
    'témoignages formation IA bâtiment',
    'avis OFC Création d\'Entreprise',
    'retour d\'expérience formation IA BTP',
  ],
});

export default async function AvisClientsPage() {
  const { google, additionalReviews } = await getAvisClientsPageData();
  const { aggregate, source: aggregateSource } = resolveAvisClientsGoogleAggregate(google);
  const mapsUrl = aggregate.googleUrl ?? SCHEMA_GOOGLE_REVIEWS_VIEW_URL;
  const displayReviews = mergeAvisClientsDisplayReviews(google, additionalReviews);

  return (
    <>
      <JsonLd data={getAvisClientsPageJsonLd()} id="schema-avis-clients" />
      <div>
        <AvisClientsHero
          aggregate={aggregate}
          aggregateSource={aggregateSource}
          googleUrl={mapsUrl}
        />

        <AvisClientsTransparencyNotice selectionCount={displayReviews.length} googleUrl={mapsUrl} />

        <AvisClientsTestimonialsSection reviews={displayReviews} googleUrl={mapsUrl} />

        <AvisClientsMetiersAnchors />

        <AvisClientsRetoursSection />

        <AvisClientsIndicateursSection />

        <AvisClientsLeaveReviewCta />

        <section className="border-t border-slate-100 bg-white py-12 md:py-16">
          <div className="mx-auto max-w-4xl px-4">
            <FormationsFaqSection
              items={FAQ_AVIS_CLIENTS_PAGE}
              title="Questions sur les avis et la satisfaction"
              subtitle="Google, sélection publiée ici et indicateurs Qualiopi."
            />
            <p className="mt-8 text-center text-sm text-slate-600">
              <Link href={LINKS.formationIaBtp} className="font-medium text-[var(--accent)] hover:underline">
                Formations IA BTP
              </Link>
              {' · '}
              <Link href={LINKS.parcoursMetiers} className="font-medium text-[var(--accent)] hover:underline">
                Parcours métiers
              </Link>
              {' · '}
              <Link href={LINKS.formateurs} className="font-medium text-[var(--accent)] hover:underline">
                Formateurs
              </Link>
              {' · '}
              <Link href={LINKS.qualiopi} className="font-medium text-[var(--accent)] hover:underline">
                Qualiopi
              </Link>
            </p>
          </div>
        </section>

        <AvisClientsFinalCta />
      </div>
    </>
  );
}