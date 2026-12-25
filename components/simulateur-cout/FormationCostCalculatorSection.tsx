import { FormationCostCalculator } from '@/components/simulateur-cout/FormationCostCalculator';
import { chargerContexteOpcoPecPublic } from '@/lib/opco-pec/store';
import { getSimulateurProgrammes } from '@/lib/simulateur-cout/catalogue';
import type { FormationCostCalculatorVariant } from '@/components/simulateur-cout/FormationCostCalculator';

type Props = {
  variant?: FormationCostCalculatorVariant;
  initialSlug?: string | null;
  headingLevel?: 'h1' | 'h2';
  showTitle?: boolean;
  className?: string;
};

/** Enveloppe serveur — données catalogue publiques, interactions côté client. */
export async function FormationCostCalculatorSection({
  variant = 'full',
  initialSlug = null,
  headingLevel = 'h2',
  showTitle = true,
  className,
}: Props) {
  const programmes = getSimulateurProgrammes();
  const { regles, reglage } = await chargerContexteOpcoPecPublic();
  return (
    <div className={className}>
      <FormationCostCalculator
        programmes={programmes}
        variant={variant}
        initialSlug={initialSlug}
        headingLevel={headingLevel}
        showTitle={showTitle}
        opcoRegles={regles}
        opcoReglage={reglage}
      />
    </div>
  );
}
