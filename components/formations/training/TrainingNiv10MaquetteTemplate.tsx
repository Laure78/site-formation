import type { CatalogueFormationPageContent } from '@/lib/catalogue-formation-page-content';
import type { FAQItem } from '@/lib/faq';
import { TrainingFicheCompactTemplate } from '@/components/formations/training/TrainingFicheCompactTemplate';
import { TrainingFicheVolet } from '@/components/formations/training/TrainingFicheVolet';
import { Niv10ApplicationsSection } from '@/components/formations/training/niv10-maquette/Niv10ApplicationsSection';
import { Niv10RelevesHeuresCasSection } from '@/components/formations/training/niv10-maquette/Niv10RelevesHeuresCasSection';
import { Niv10ApplicationsDemoSection } from '@/components/formations/training/niv10-maquette/Niv10ApplicationsDemoSection';
import { Niv10ProgrammeSection } from '@/components/formations/training/niv10-maquette/Niv10ProgrammeSection';
import { Niv10LivrablesSection } from '@/components/formations/training/niv10-maquette/Niv10LivrablesSection';
import { Niv10FormateurSection } from '@/components/formations/training/niv10-maquette/Niv10FormateurSection';
import { Niv10TarifsSection } from '@/components/formations/training/niv10-maquette/Niv10TarifsSection';
import { NIV10_CTA_FINAL } from '@/lib/formation-niv10';

type Props = {
  content: CatalogueFormationPageContent;
  faqItems?: readonly FAQItem[];
  faqSectionId?: string;
  h1Id?: string;
};

/** Fiche application métier BTP — lecture raccourcie. Mentions Qualiopi et sections spécifiques conservées. */
export async function TrainingNiv10MaquetteTemplate({
  content,
  faqItems,
  faqSectionId = 'faq-niv-10',
  h1Id = 'formation-niv-10-h1',
}: Props) {
  return (
    <TrainingFicheCompactTemplate
      content={content}
      faqItems={faqItems}
      faqSectionId={faqSectionId}
      h1Id={h1Id}
      mergeFaq={false}
      excludeParcoursMetier={false}
      extraVolets={
        <>
          <TrainingFicheVolet id="tester-applications-avant-formation" title="Tester l’application">
            <Niv10ApplicationsDemoSection />
          </TrainingFicheVolet>
          <TrainingFicheVolet id="applications-metier" title="Applications métier">
            <Niv10ApplicationsSection />
          </TrainingFicheVolet>
          <TrainingFicheVolet id="cas-releves-heures" title="Cas relevés d’heures">
            <Niv10RelevesHeuresCasSection />
          </TrainingFicheVolet>
          <TrainingFicheVolet id="programme-deux-jours" title="Programme en 2 jours">
            <Niv10ProgrammeSection id="programme-deux-jours-detail" />
          </TrainingFicheVolet>
          <TrainingFicheVolet id="livrables" title="Livrables des deux journées">
            <Niv10LivrablesSection />
          </TrainingFicheVolet>
          <TrainingFicheVolet id="formateur" title="Formateur">
            <Niv10FormateurSection />
          </TrainingFicheVolet>
          <TrainingFicheVolet id="tarifs-modalites" title="Tarifs et modalités">
            <Niv10TarifsSection />
          </TrainingFicheVolet>
          <TrainingFicheVolet id="niv10-cta-final" title={NIV10_CTA_FINAL.title}>
            <p>{NIV10_CTA_FINAL.texte}</p>
          </TrainingFicheVolet>
        </>
      }
    />
  );
}
