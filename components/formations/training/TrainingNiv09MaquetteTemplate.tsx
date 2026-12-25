import type { CatalogueFormationPageContent } from '@/lib/catalogue-formation-page-content';
import type { FAQItem } from '@/lib/faq';
import { TrainingFicheCompactTemplate } from '@/components/formations/training/TrainingFicheCompactTemplate';

type Props = {
  content: CatalogueFormationPageContent;
  faqItems?: readonly FAQItem[];
  faqSectionId?: string;
  h1Id?: string;
};

/** Fiche assistants IA personnalisés — lecture raccourcie. Mentions Qualiopi conservées dans le HTML serveur. */
export async function TrainingNiv09MaquetteTemplate({
  content,
  faqItems,
  faqSectionId = 'faq-niv-09',
  h1Id = 'formation-niv-09-h1',
}: Props) {
  return (
    <TrainingFicheCompactTemplate
      content={content}
      faqItems={faqItems}
      faqSectionId={faqSectionId}
      h1Id={h1Id}
    />
  );
}
