import { JsonLd } from '@/components/JsonLd';
import { RetoursFormationsHubPageContent } from '@/components/retours-formations/RetoursFormationsHubPageContent';
import { createPageMetadata } from '@/lib/seo';
import {
  RETOURS_FORMATIONS_HUB_PATH,
  RETOURS_FORMATIONS_HUB_SEO,
} from '@/lib/retours-formations';
import { buildRetoursFormationsHubJsonLd } from '@/lib/retours-formations-schema';

export const metadata = createPageMetadata({
  title: RETOURS_FORMATIONS_HUB_SEO.title,
  description: RETOURS_FORMATIONS_HUB_SEO.description,
  descriptionFinal: true,
  path: RETOURS_FORMATIONS_HUB_PATH,
  openGraphType: 'website',
  openGraphTitle: RETOURS_FORMATIONS_HUB_SEO.openGraphTitle,
  openGraphDescription: RETOURS_FORMATIONS_HUB_SEO.openGraphDescription,
  image: RETOURS_FORMATIONS_HUB_SEO.image,
  appendAuthorSuffix: false,
});

const hubJsonLd = buildRetoursFormationsHubJsonLd();

export default function RetoursFormationsHubPage() {
  return (
    <>
      <JsonLd id="schema-retours-formations-hub" schema={hubJsonLd} />
      <RetoursFormationsHubPageContent />
    </>
  );
}