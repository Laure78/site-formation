import Link from 'next/link';
import { CatalogueInfosPratiques } from '@/components/InfosPratiques';
import { FormationCostCalculatorSection } from '@/components/simulateur-cout/FormationCostCalculatorSection';
import { getFormationByCode } from '@/data/formations';
import { LINKS } from '@/lib/internal-links';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';

type Props = {
  programmeRef: string;
  publicCible?: string;
  className?: string;
  /** Si false, le simulateur reste affiché et le bloc Qualiopi est rendu ailleurs (fiche courte). */
  showInfosPratiques?: boolean;
};

/**
 * Informations réglementaires Qualiopi — délègue à CatalogueInfosPratiques
 * (aucune section réglementaire n’est retirée).
 */
export function TrainingPracticalInfo({
  programmeRef,
  publicCible,
  className,
  showInfosPratiques = true,
}: Props) {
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
            <p className="mt-4 text-sm text-[#42526b]">
              Pour comparer ce budget à une valorisation indicative du temps, ouvrez le{' '}
              <Link href={LINKS.simulateurRoiFormationIaBtp} className={OFC_LINK}>
                simulateur ROI
              </Link>
              . Simulation indicative, sans garantie de résultat.
            </p>
          </div>
        </section>
      ) : null}
      {showInfosPratiques ? (
        <CatalogueInfosPratiques
          programmeRef={programmeRef}
          compact
          publicCible={publicCible}
          className={className}
        />
      ) : null}
    </>
  );
}
