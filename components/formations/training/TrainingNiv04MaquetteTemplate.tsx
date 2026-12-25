import type { CatalogueFormationPageContent } from '@/lib/catalogue-formation-page-content';
import type { FAQItem } from '@/lib/faq';
import { TrainingFicheCompactTemplate } from '@/components/formations/training/TrainingFicheCompactTemplate';
import { TrainingFicheVolet } from '@/components/formations/training/TrainingFicheVolet';
import { CatalogueFormationClaudeExtras } from '@/components/formations/catalogue/CatalogueFormationClaudeExtras';

type Props = {
  content: CatalogueFormationPageContent;
  faqItems?: readonly FAQItem[];
  faqSectionId?: string;
  h1Id?: string;
};

/** Fiche Maîtriser Claude AI — lecture raccourcie. Mentions Qualiopi conservées dans le HTML serveur. */
export async function TrainingNiv04MaquetteTemplate({
  content,
  faqItems,
  faqSectionId = 'faq-niv-04',
  h1Id = 'formation-claude-h1',
}: Props) {
  return (
    <TrainingFicheCompactTemplate
      content={content}
      faqItems={faqItems}
      faqSectionId={faqSectionId}
      h1Id={h1Id}
      extraVolets={
        <TrainingFicheVolet id="pourquoi-claude-btp" title="Pourquoi Claude AI pour le BTP">
          <CatalogueFormationClaudeExtras />
        </TrainingFicheVolet>
      }
    />
  );
}
