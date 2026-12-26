'use client';

import { sendGa4Event } from '@/lib/ga4-analytics';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import {
  dispatchSimulateurPrefill,
  SIMULATEUR_COUT_ANCHOR_ID,
} from '@/lib/simulateur-cout/prefill';

type Props = {
  slug: string;
  formationRef?: string;
  className?: string;
};

/** Lien discret carte catalogue → simulateur intégré, formation présélectionnée. */
export function EstimerCoutFormationLien({ slug, formationRef, className }: Props) {
  return (
    <a
      href={`#${SIMULATEUR_COUT_ANCHOR_ID}`}
      className={className ?? `${OFC_LINK} mt-2 inline-flex min-h-10 items-center justify-center text-sm`}
      onClick={() => {
        dispatchSimulateurPrefill(slug);
        sendGa4Event('simulateur_catalogue_carte', {
          page_path: window.location.pathname,
          ...(formationRef ? { formation_ref: formationRef } : {}),
        });
      }}
    >
      Estimer le coût
    </a>
  );
}
