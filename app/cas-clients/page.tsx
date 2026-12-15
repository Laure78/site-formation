import { JsonLd } from '@/components/JsonLd';
import { CasClientsHubContent } from '@/components/cas-clients/CasClientsHubContent';
import { CAS_CLIENTS_HUB } from '@/lib/cas-clients';
import { LINKS } from '@/lib/internal-links';
import {
  buildCasClientsHubBreadcrumbJsonLd,
  buildCasClientsHubJsonLd,
} from '@/lib/schema-cas-clients';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: CAS_CLIENTS_HUB.metaTitle,
  titleAbsolute: CAS_CLIENTS_HUB.metaTitle,
  description: CAS_CLIENTS_HUB.metaDescription,
  descriptionFinal: true,
  path: LINKS.casClients,
  openGraphType: 'website',
  openGraphTitle: CAS_CLIENTS_HUB.metaTitle,
  openGraphDescription: CAS_CLIENTS_HUB.metaDescription,
});

export default function CasClientsHubPage() {
  return (
    <>
      <JsonLd id="schema-cas-clients-collection" schema={buildCasClientsHubJsonLd()} />
      <JsonLd id="schema-cas-clients-breadcrumb" schema={buildCasClientsHubBreadcrumbJsonLd()} />
      <CasClientsHubContent />
    </>
  );
}
