import { TrainingProgramAccordion } from '@/components/formations/training/TrainingProgramAccordion';
import { getCatalogueFormationPageContent } from '@/lib/catalogue-formation-page-content';

/** Programme Les bases de l’IA — délègue à TrainingProgramAccordion (source = contenu catalogue). */
export function ProgrammeAccordionBatiment() {
  const modules = getCatalogueFormationPageContent('NIV-01').programModules ?? [];
  return <TrainingProgramAccordion modules={modules} className="mt-5" />;
}
