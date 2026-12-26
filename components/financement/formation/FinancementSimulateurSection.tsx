import Link from 'next/link';
import { FormationCostCalculatorSection } from '@/components/simulateur-cout/FormationCostCalculatorSection';
import { FF_H2, FF_SECTION, FF_SECTION_INNER } from '@/lib/financement-formation-ui';
import { LINKS } from '@/lib/internal-links';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { SIMULATEUR_OPCO_MENTION } from '@/lib/simulateur-cout/copy';

export function FinancementSimulateurSection() {
  return (
    <section className={`${FF_SECTION} bg-[#F7F9FC]`} aria-labelledby="simulateur-financement-heading">
      <div className={FF_SECTION_INNER}>
        <h2 id="simulateur-financement-heading" className={FF_H2}>
          Estimer le tarif et le reste à charge
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-[#64748B] md:text-base">
          {SIMULATEUR_OPCO_MENTION}
        </p>
        <div className="mt-5">
          <FormationCostCalculatorSection variant="full" headingLevel="h2" showTitle={false} />
        </div>
        <p className="mt-4 text-center text-sm text-[#64748B]">
          Le même simulateur est aussi disponible sur la{' '}
          <Link href={LINKS.simulateurCoutFormation} className={OFC_LINK}>
            page dédiée
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
