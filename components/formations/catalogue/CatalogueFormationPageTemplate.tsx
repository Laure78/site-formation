import type { ReactNode } from 'react';
import { TrainingPageTemplate } from '@/components/formations/training/TrainingPageTemplate';
import type { CatalogueFormationPageContent } from '@/lib/catalogue-formation-page-content';
import type { FAQItem } from '@/lib/faq';

type Props = {
  content: CatalogueFormationPageContent;
  /** Accordéon ou liste programme — spécifique à la formation. */
  programme?: ReactNode;
  faqItems?: readonly FAQItem[];
  faqSectionId: string;
  h1Id: string;
  afterObjectives?: ReactNode;
  afterDeliverables?: ReactNode;
  customHero?: ReactNode;
  customHeroFullWidth?: boolean;
  tariffsSection?: ReactNode;
  programmeSupplement?: ReactNode;
  afterProgrammeSupplement?: ReactNode;
  beforeTariffs?: ReactNode;
  afterIaLimits?: ReactNode;
};

/**
 * Facade catalogue → délègue au template de référence `TrainingPageTemplate`.
 * Conservée pour compatibilité des imports existants (IA appels d’offres…application métier BTP).
 */
export async function CatalogueFormationPageTemplate(props: Props) {
  return <TrainingPageTemplate {...props} />;
}
