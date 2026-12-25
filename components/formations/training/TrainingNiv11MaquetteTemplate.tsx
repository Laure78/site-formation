import type { CatalogueFormationPageContent } from '@/lib/catalogue-formation-page-content';
import type { FAQItem } from '@/lib/faq';
import { TrainingFicheCompactTemplate } from '@/components/formations/training/TrainingFicheCompactTemplate';
import { TrainingFicheVolet } from '@/components/formations/training/TrainingFicheVolet';
import { FormationAmoSeoBody } from '@/components/formations/seo/FormationAmoSeoBody';

type Props = {
  content: CatalogueFormationPageContent;
  faqItems?: readonly FAQItem[];
  faqSectionId?: string;
  h1Id?: string;
};

/** Fiche IA assistance à maîtrise d’ouvrage — lecture raccourcie. Mentions Qualiopi conservées dans le HTML serveur. */
export async function TrainingNiv11MaquetteTemplate({
  content,
  faqItems,
  faqSectionId = 'faq-niv-11',
  h1Id = 'formation-amo-h1',
}: Props) {
  return (
    <TrainingFicheCompactTemplate
      content={content}
      faqItems={faqItems}
      faqSectionId={faqSectionId}
      h1Id={h1Id}
      mergeFaq={false}
      extraVolets={
        <TrainingFicheVolet id="amo-ia-batiment" title="IA pour l’AMO bâtiment">
          <FormationAmoSeoBody />
        </TrainingFicheVolet>
      }
    />
  );
}
