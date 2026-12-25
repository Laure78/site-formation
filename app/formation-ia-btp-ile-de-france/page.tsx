import { GeoFormationLandingPage } from '@/components/formation-geo/GeoFormationLandingPage';
import { JsonLd } from '@/components/JsonLd';
import { buildMetadata } from '@/lib/seo';
import {
  buildFormationIaCourseJsonLd,
  getFormationIleDeFrancePageLocalBusinessJsonLd,
  getFormationIleDeFrancePageWebPageJsonLd,
  IDF_COURSE_AREA_SERVED_NAMES,
} from '@/lib/seo-formation-ia-schemas';
import { SERVICE_AREAS } from '@/lib/service-areas';

export const revalidate = 3600;

const PATH = '/formation-ia-btp-ile-de-france';

/** Segment sans suffixe — `buildMetadata` ajoute « | Laure Olivié » (total ≤ 60). */
const META_TITLE = 'Formation IA BTP Île-de-France : présentiel';
/** 155 caractères — phrase complète, sans ellipse */
const META_DESCRIPTION = `Formation IA pour le BTP en Île-de-France : devis, DCE et CR en présentiel. Qualiopi, financement OPCO possible selon éligibilité. Rendez-vous découverte 15 min.`;

export const metadata = buildMetadata({
  title: META_TITLE,
  description: META_DESCRIPTION,
  descriptionFinal: true,
  path: PATH,
  openGraphType: 'website',
  keywords: [
    'formation IA bâtiment Île-de-France',
    'formation IA construction Île-de-France',
    'formation IA BTP IDF',
    'formation ChatGPT bâtiment',
    'Qualiopi Constructys',
  ],
  image: {
    url: '/images/formation-ia-btp-laure-olivie-ile-de-france.webp',
    width: 1024,
    height: 682,
    alt: 'Affiche Formation IA pour le BTP : portrait de Laure Olivié, devis, chantier et appels d’offres',
  },
});

const COURSE_JSON_LD = {
  ...buildFormationIaCourseJsonLd({
    areaServed: [...IDF_COURSE_AREA_SERVED_NAMES],
  }),
  about: [
    { '@type': 'Thing', name: 'Bâtiment' },
    { '@type': 'Thing', name: 'Construction' },
    { '@type': 'Thing', name: 'Travaux publics' },
    { '@type': 'Place', name: 'Île-de-France' },
  ],
  keywords:
    'formation IA bâtiment, formation IA construction, formation IA BTP Île-de-France, ChatGPT BTP, Constructys',
};

export default function FormationIaBtpIleDeFrancePage() {
  const localBusinessSchema = getFormationIleDeFrancePageLocalBusinessJsonLd();

  return (
    <>
      <JsonLd id="schema-formation-idf-course" schema={COURSE_JSON_LD} />
      <JsonLd id="schema-formation-idf-webpage" schema={getFormationIleDeFrancePageWebPageJsonLd()} />
      <JsonLd id="schema-formation-idf-localbusiness" schema={localBusinessSchema} />
      <GeoFormationLandingPage area={SERVICE_AREAS['ile-de-france']} />
    </>
  );
}
