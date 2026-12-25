import type { CatalogueFormationPageContent } from '@/lib/catalogue-formation-page-content';
import type { FAQItem } from '@/lib/faq';
import { TrainingFicheCompactTemplate } from '@/components/formations/training/TrainingFicheCompactTemplate';

type Props = {
  content: CatalogueFormationPageContent;
  faqItems?: readonly FAQItem[];
  faqSectionId?: string;
  h1Id?: string;
};

const LIVRABLES_VISIBLES = [
  'Grille de lecture du DCE',
  'Tableau de comparaison CCTP–DPGF',
  'Checklist des points de chiffrage',
  'Structure de mémoire technique',
  'Checklist avant dépôt',
] as const;

/** Fiche IA appels d’offres — lecture raccourcie. Mentions Qualiopi conservées dans le HTML serveur. */
export async function TrainingNiv02MaquetteTemplate({
  content,
  faqItems,
  faqSectionId = 'faq-niv-02',
  h1Id = 'formation-niv-02-h1',
}: Props) {
  return (
    <TrainingFicheCompactTemplate
      content={content}
      faqItems={faqItems}
      faqSectionId={faqSectionId}
      h1Id={h1Id}
      visibleDeliverables={LIVRABLES_VISIBLES}
      publicLine="Public : dirigeants de PME du BTP, responsables d’affaires, chargés d’études, conducteurs de travaux, responsables appels d’offres."
      prerequisLine="Prérequis : bases de l’IA générative (ou niveau 1). Abonnement professionnel à l’outil utilisé (Claude Pro avec Cowork) — non inclus dans le tarif."
    />
  );
}
