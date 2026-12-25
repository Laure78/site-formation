import { FormationCostCalculator } from '@/components/simulateur-cout/FormationCostCalculator';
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
export function FormationCostCalculatorSection({
  variant = 'full',
  initialSlug = null,
  headingLevel = 'h2',
  showTitle = true,
  className,
}: Props) {
  const programmes = getSimulateurProgrammes();
  return (
    <div className={className}>
      <FormationCostCalculator
        programmes={programmes}
        variant={variant}
        initialSlug={initialSlug}
        headingLevel={headingLevel}
        showTitle={showTitle}
      />
    </div>
  );
}
