import type { CatalogueFormationPageContent } from '@/lib/catalogue-formation-page-content';
import type { FAQItem } from '@/lib/faq';
import { TrainingFicheCompactTemplate } from '@/components/formations/training/TrainingFicheCompactTemplate';
import { TrainingFicheVolet } from '@/components/formations/training/TrainingFicheVolet';
import { FormationMoeBlogArticlesSection } from '@/components/formations/catalogue/FormationMoeBlogArticlesSection';
import { FormationMoeCabinetTestimonialsSection } from '@/components/formations/catalogue/FormationMoeCabinetTestimonialsSection';
import { FormationMoeMoexOpcSection } from '@/components/formations/catalogue/FormationMoeMoexOpcSection';
import { FormationMoeNextInterSessionBlock } from '@/components/formations/catalogue/FormationMoeNextInterSessionBlock';
import { getFormationByCode } from '@/data/formations';
import { TESTIMONIALS_MOE } from '@/lib/testimonials-moe';

type Props = {
  content: CatalogueFormationPageContent;
  faqItems?: readonly FAQItem[];
  faqSectionId?: string;
  h1Id?: string;
};

/** Fiche IA maîtrise d’œuvre — lecture raccourcie. Mentions Qualiopi conservées dans le HTML serveur. */
export async function TrainingNiv05MaquetteTemplate({
  content,
  faqItems,
  faqSectionId = 'faq-niv-05',
  h1Id = 'formation-moe-h1',
}: Props) {
  return (
    <TrainingFicheCompactTemplate
      content={content}
      faqItems={faqItems}
      faqSectionId={faqSectionId}
      h1Id={h1Id}
      mergeFaq={false}
      extraVolets={
        <>
          {TESTIMONIALS_MOE.length > 0 ? (
            <TrainingFicheVolet id="avis-cabinets-moe" title="Avis de cabinets de maîtrise d’œuvre">
              <FormationMoeCabinetTestimonialsSection />
            </TrainingFicheVolet>
          ) : null}
          <TrainingFicheVolet id="prochaine-session-moe" title="Prochaine session collective">
            <FormationMoeNextInterSessionBlock formationSlug={getFormationByCode('NIV-05')!.slug} />
          </TrainingFicheVolet>
          <TrainingFicheVolet id="moe-moex-opc" title="Maîtrise d’œuvre, MOEX et OPC">
            <FormationMoeMoexOpcSection />
          </TrainingFicheVolet>
          <TrainingFicheVolet id="articles-moe" title="Articles maîtrise d’œuvre">
            <FormationMoeBlogArticlesSection />
          </TrainingFicheVolet>
        </>
      }
    />
  );
}
