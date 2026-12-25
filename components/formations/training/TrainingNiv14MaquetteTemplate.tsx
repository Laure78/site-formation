import type { CatalogueFormationPageContent } from '@/lib/catalogue-formation-page-content';
import type { FAQItem } from '@/lib/faq';
import { TrainingFicheCompactTemplate } from '@/components/formations/training/TrainingFicheCompactTemplate';
import { TrainingFicheVolet } from '@/components/formations/training/TrainingFicheVolet';
import { Niv14AtelierContext } from '@/components/formations/training/niv14-maquette/Niv14AtelierContext';
import { Niv14AutomatisationCasPratiques } from '@/components/formations/training/niv14-maquette/Niv14AutomatisationCasPratiques';

type Props = {
  content: CatalogueFormationPageContent;
  faqItems?: readonly FAQItem[];
  faqSectionId?: string;
  h1Id?: string;
};

/** Fiche automatisation IA — lecture raccourcie. Mentions Qualiopi et sections spécifiques conservées. */
export async function TrainingNiv14MaquetteTemplate({
  content,
  faqItems,
  faqSectionId = 'faq-niv-14',
  h1Id = 'formation-niv-14-h1',
}: Props) {
  return (
    <TrainingFicheCompactTemplate
      content={content}
      faqItems={faqItems}
      faqSectionId={faqSectionId}
      h1Id={h1Id}
      extraVolets={
        <>
          <TrainingFicheVolet id="cas-pratiques-metier" title="Cas pratiques métier">
            <Niv14AutomatisationCasPratiques />
          </TrainingFicheVolet>
          <TrainingFicheVolet id="atelier-automatisation" title="Atelier automatisation">
            <Niv14AtelierContext />
          </TrainingFicheVolet>
        </>
      }
    />
  );
}
