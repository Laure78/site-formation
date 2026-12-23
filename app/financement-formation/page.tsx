import { JsonLd } from '@/components/JsonLd';
import { FinancementFormationPageView } from '@/components/financement/formation/FinancementFormationPageView';
import { PHOTOS } from '@/lib/photos';
import { createPageMetadata } from '@/lib/seo';
import {
  FINANCEMENT_FORMATION_META_DESCRIPTION,
  FINANCEMENT_FORMATION_META_TITLE,
  FINANCEMENT_FORMATION_PATH,
} from '@/lib/financement-formation-page-config';
import { getFinancementFormationPageJsonLd } from '@/lib/schema-financement-formation-page';

export const revalidate = 3600;

export const metadata = createPageMetadata({
  title: FINANCEMENT_FORMATION_META_TITLE,
  description: FINANCEMENT_FORMATION_META_DESCRIPTION,
  descriptionFinal: true,
  path: FINANCEMENT_FORMATION_PATH,
  openGraphTitle: FINANCEMENT_FORMATION_META_TITLE,
  openGraphDescription: FINANCEMENT_FORMATION_META_DESCRIPTION,
  keywords: [
    'financement formation IA BTP',
    'formation IA OPCO Atlas',
    'formation IA bureau d’études financement',
    'formation IA maîtrise d’œuvre financement',
    'FSE+ formation',
    'Constructys formation IA',
    'plafonds Constructys 2027',
    'financement formation architecture OPCO EP',
  ],
  image: {
    url: PHOTOS.financementFormationHero2026.src,
    width: PHOTOS.financementFormationHero2026.width,
    height: PHOTOS.financementFormationHero2026.height,
    alt: PHOTOS.financementFormationHero2026.alt,
  },
});

export default function FinancementFormationPage() {
  return (
    <>
      <JsonLd data={getFinancementFormationPageJsonLd()} />
      <FinancementFormationPageView />
    </>
  );
}