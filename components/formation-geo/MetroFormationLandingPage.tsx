import { GeoFormationLandingPage } from '@/components/formation-geo/GeoFormationLandingPage';
import { JsonLd } from '@/components/JsonLd';
import { buildFormationIaCourseJsonLd, buildFormationIaServiceJsonLd } from '@/lib/seo-formation-ia-schemas';
import type { ServiceArea } from '@/lib/service-areas';

type Props = { area: ServiceArea };

/** Pages métropoles — modèle géographique partagé + JSON-LD Course / Service. */
export function MetroFormationLandingPage({ area }: Props) {
  const courseJson = buildFormationIaCourseJsonLd({ areaServed: [...area.areaServedSchema] });
  const serviceJson = buildFormationIaServiceJsonLd({
    name: `Formation IA BTP à ${area.villePrincipale}`,
    description: area.seo.metaDescription,
    path: area.path,
    areaServed: [...area.areaServedSchema],
  });

  return (
    <>
      <JsonLd id={`schema-metro-${area.slug}-course`} schema={courseJson} />
      <JsonLd id={`schema-metro-${area.slug}-service`} schema={serviceJson} />
      <GeoFormationLandingPage area={area} />
    </>
  );
}
