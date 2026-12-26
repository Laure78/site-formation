import { FormationCostCalculatorSection } from '@/components/simulateur-cout/FormationCostCalculatorSection';
import {
  SIMULATEUR_CATALOGUE_H2,
  SIMULATEUR_CATALOGUE_SOUS_TITRE,
} from '@/lib/simulateur-cout/copy';
import { SIMULATEUR_COUT_ANCHOR_ID } from '@/lib/simulateur-cout/prefill';

/** Simulateur compact intégré au catalogue — H2 rendu côté serveur. */
export function FormationsCatalogueSimulateurSection() {
  return (
    <section
      id={SIMULATEUR_COUT_ANCHOR_ID}
      className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.75rem)]"
      aria-labelledby="simulateur-cout-formation-title"
    >
      <h2
        id="simulateur-cout-formation-title"
        className="font-display text-2xl font-bold tracking-tight text-[#081a3d] md:text-[1.75rem]"
      >
        {SIMULATEUR_CATALOGUE_H2}
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#42526b] md:text-base">
        {SIMULATEUR_CATALOGUE_SOUS_TITRE}
      </p>
      <div className="mt-5">
        <FormationCostCalculatorSection variant="compact" headingLevel="h2" showTitle={false} />
      </div>
    </section>
  );
}
