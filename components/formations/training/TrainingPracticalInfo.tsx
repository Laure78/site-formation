import { CatalogueInfosPratiques } from '@/components/InfosPratiques';
import { FormationCostCalculatorSection } from '@/components/simulateur-cout/FormationCostCalculatorSection';
import { getFormationByCode } from '@/data/formations';

type Props = {
  programmeRef: string;
  publicCible?: string;
  className?: string;
};

/**
 * Informations réglementaires Qualiopi — délègue à CatalogueInfosPratiques
 * (aucune section réglementaire n’est retirée).
 */
export function TrainingPracticalInfo({ programmeRef, publicCible, className }: Props) {
  const formation = getFormationByCode(programmeRef);
  return (
    <>
      {formation ? (
        <section className="border-b border-slate-200 bg-white px-4 py-10" aria-label="Simulateur de tarif">
          <div className="mx-auto max-w-6xl">
            <FormationCostCalculatorSection
              variant="fiche"
              initialSlug={formation.slug}
            />
          </div>
        </section>
      ) : null}
      <CatalogueInfosPratiques
        programmeRef={programmeRef}
        compact
        publicCible={publicCible}
        className={className}
      />
    </>
  );
}
