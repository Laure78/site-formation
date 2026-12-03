'use client';

import { CTA_DEVIS_LABEL } from '@/lib/cta-devis-label';
import { CTA_RECEVOIR_PROGRAMME_LABEL } from '@/lib/cta-programme-label';
import { OFC_CTA_PRIMARY, OFC_CTA_SECONDARY } from '@/lib/ofc-interaction-classes';
import { useParcoursModuleSelection } from './parcours-module-selection-context';

/** Hero MOE : devis puis programme (sans visio dans le premier écran). */
export function ParcoursMaitreOeuvreHeroCtas() {
  const { openContactForm } = useParcoursModuleSelection();

  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <button
        type="button"
        onClick={() => openContactForm('devis')}
        className={`${OFC_CTA_PRIMARY} inline-flex min-h-11 w-full items-center justify-center px-5 py-3 sm:w-auto`}
      >
        {CTA_DEVIS_LABEL}
      </button>
      <button
        type="button"
        onClick={() => openContactForm('programme')}
        className={`${OFC_CTA_SECONDARY} inline-flex min-h-11 w-full items-center justify-center px-5 py-3 sm:w-auto`}
      >
        {CTA_RECEVOIR_PROGRAMME_LABEL}
      </button>
    </div>
  );
}