import { JsonLd } from '@/components/JsonLd';
import { FAQSection } from '@/components/landing/FAQSection';
import { GeoLandingAnchorNav } from '@/components/formation-geo/GeoLandingAnchorNav';
import { GeoLandingCasClients } from '@/components/formation-geo/GeoLandingCasClients';
import { GeoLandingCatalogue } from '@/components/formation-geo/GeoLandingCatalogue';
import { GeoLandingFinalCta } from '@/components/formation-geo/GeoLandingFinalCta';
import { GeoLandingFinancement } from '@/components/formation-geo/GeoLandingFinancement';
import { GeoLandingHero } from '@/components/formation-geo/GeoLandingHero';
import { GeoLandingOffer } from '@/components/formation-geo/GeoLandingOffer';
import { GeoLandingOrganisation } from '@/components/formation-geo/GeoLandingOrganisation';
import { GeoLandingTerritoire } from '@/components/formation-geo/GeoLandingTerritoire';
import { GeoLandingTrainers } from '@/components/formation-geo/GeoLandingTrainers';
import { GeoLandingUseCases } from '@/components/formation-geo/GeoLandingUseCases';
import { getPillarPageContentUpdatedAt, type PillarPagePath } from '@/lib/content-updated-at';
import { contactDevisHref } from '@/lib/contact-href';
import { getFormateursForFormateurZone } from '@/lib/formateurs/get-formateurs';
import { getGeoLandingCasClientCards } from '@/lib/geo-landing-cas-clients';
import { getGeoLandingCatalogueCards } from '@/lib/geo-landing-catalogue';
import { getGeoLandingProfile } from '@/lib/geo-landing-config';
import { LINKS } from '@/lib/internal-links';
import { getFAQSchema, getBreadcrumbSchema } from '@/lib/seo';
import {
  libelleModalitePourZone,
  serviceAreaIdToFormateurZone,
  type ServiceArea,
} from '@/lib/service-areas';
import { OFC_SEC } from '@/lib/ofc-section-classes';

type Props = {
  area: ServiceArea;
};

export function GeoFormationLandingPage({ area }: Props) {
  const profile = getGeoLandingProfile(area);
  const zoneId = serviceAreaIdToFormateurZone(area.id);
  const formateurs = zoneId ? getFormateursForFormateurZone(zoneId) : [];
  const cards = getGeoLandingCatalogueCards();
  const casClients = getGeoLandingCasClientCards(profile.casClientMetiers);
  const devisHref = contactDevisHref({
    src: profile.campaign,
    location: profile.locationValue,
  });
  const modalite = libelleModalitePourZone(area);
  const updatedAt = getPillarPageContentUpdatedAt(area.path as PillarPagePath);
  const faqSchema = getFAQSchema([...profile.faq]);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Accueil', path: LINKS.home },
    { name: 'Formations', path: LINKS.formations },
    { name: area.primary ? 'Île-de-France' : area.villePrincipale, path: area.path },
  ]);

  return (
    <div className="bg-white text-[#0B1220]">
      {faqSchema ? <JsonLd id={`schema-geo-${area.slug}-faq`} schema={faqSchema} /> : null}
      <JsonLd id={`schema-geo-${area.slug}-breadcrumb`} schema={breadcrumbSchema} />

      <GeoLandingHero profile={profile} devisHref={devisHref} updatedAt={updatedAt} />
      <GeoLandingAnchorNav />
      <GeoLandingOffer
        cards={profile.offerCards}
        heading={
          area.primary
            ? 'L’offre de formation en Île-de-France'
            : `L’offre de formation à ${area.villePrincipale}`
        }
      />
      <GeoLandingCatalogue
        cards={cards}
        modalite={modalite}
        heading={
          area.primary
            ? 'Catalogue des formations IA BTP'
            : `Catalogue des formations disponibles en intra à ${area.villePrincipale}`
        }
      />
      <GeoLandingUseCases
        items={profile.useCases}
        heading="Cas d’usage par métier"
        intro={
          area.primary
            ? 'Applications concrètes pour les entreprises du BTP, la maîtrise d’œuvre, les majors et les fonctions support.'
            : `Applications concrètes pour les équipes à ${area.villePrincipale} et sur ${area.metropoleLabel}.`
        }
      />
      <GeoLandingTrainers
        formateurs={formateurs}
        zoneLabel={area.primary ? 'l’Île-de-France' : area.metropoleLabel}
      />
      <GeoLandingCasClients
        cards={casClients}
        showLocalisation={profile.showCasClientLocalisation}
      />
      <GeoLandingOrganisation devisHref={devisHref} />
      <GeoLandingFinancement />
      <GeoLandingTerritoire
        title={profile.territoireTitle}
        body={profile.territoireBody}
        showDepartements={area.primary}
      />
      <FAQSection
        id="faq"
        title={profile.faqTitle}
        subtitle="Questions utiles sur les modalités, le financement et la zone d’intervention."
        items={profile.faq}
        className={`${OFC_SEC.white} scroll-mt-[calc(var(--site-header-height)+0.75rem)]`}
        layout="wide"
      />
      <GeoLandingFinalCta
        lead={profile.ctaFinalLead}
        devisHref={devisHref}
        campaign={profile.campaign}
      />
    </div>
  );
}
