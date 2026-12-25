import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { TrainingNiv03MaquetteTemplate } from '@/components/formations/training/TrainingNiv03MaquetteTemplate';
import { createPageMetadata, getFAQSchema } from '@/lib/seo';
import { mergeCatalogueFormationFaq } from '@/lib/catalogue-formation-faq';
import { FAQ_CONDUITE_TRAVAUX_NIV03 } from '@/lib/faq';
import { getFormationCatalogueVisuel } from '@/lib/formations-catalogue-display';
import { LINKS } from '@/lib/internal-links';
import { buildCatalogueCourseConduiteTravauxNiv03JsonLd } from '@/lib/schema-catalogue-course-jsonld';
import { getFormationCatalogueSeo } from '@/lib/formation-catalogue-seo';
import { getCatalogueFormationPageContent } from '@/lib/catalogue-formation-page-content';
import { isFormationCataloguePublished } from '@/lib/formation-catalogue-visibility';

const CATALOGUE_SEO = getFormationCatalogueSeo('NIV-03');
const CATALOGUE_VISUEL = getFormationCatalogueVisuel('NIV-03');
const PAGE_CONTENT = getCatalogueFormationPageContent('NIV-03');

export const metadata = createPageMetadata({
  title: CATALOGUE_SEO.metaTitle,
  description: CATALOGUE_SEO.metaDescription,
  descriptionFinal: true,
  path: LINKS.formationConduiteTravauxSuiviChantier,
  keywords: [
    'formation IA conducteur de travaux',
    'IA conduite de travaux BTP',
    'skills Claude chantier',
    'analyse CCTP IA',
    'DPGF IA BTP',
    'PPSPS IA',
    'compte rendu chantier IA',
    'DOE IA BTP',
    'formation IA suivi chantier',
    'Claude AI conducteur travaux',
  ],
  image: {
    url: CATALOGUE_VISUEL.src,
    width: CATALOGUE_VISUEL.width,
    height: CATALOGUE_VISUEL.height,
    alt: CATALOGUE_VISUEL.alt,
  },
});

const FAQ_NIV03 = mergeCatalogueFormationFaq('NIV-03', FAQ_CONDUITE_TRAVAUX_NIV03);
const faqSchema = getFAQSchema(FAQ_NIV03);
const courseSchema = buildCatalogueCourseConduiteTravauxNiv03JsonLd();

export const revalidate = 3600;

/** Fiche IA conduite de travaux — refonte UI maquette (contenu catalogue + Qualiopi inchangés). */
export default async function FormationIaConduiteTravauxSuiviChantierPage() {
  if (!isFormationCataloguePublished('NIV-03')) notFound();

  return (
    <div>
      <JsonLd id="schema-course-niv-03" schema={courseSchema} />
      {faqSchema ? <JsonLd id="schema-faq-niv-03" schema={faqSchema} /> : null}

      <TrainingNiv03MaquetteTemplate
        content={PAGE_CONTENT}
        faqItems={FAQ_CONDUITE_TRAVAUX_NIV03}
        faqSectionId="faq-niv-03"
        h1Id="formation-niv-03-h1"
      />
    </div>
  );
}
