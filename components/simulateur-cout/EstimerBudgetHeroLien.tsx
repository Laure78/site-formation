'use client';

import { sendGa4Event } from '@/lib/ga4-analytics';
import { OFC_CTA_SECONDARY } from '@/lib/ofc-interaction-classes';
import { SIMULATEUR_COUT_ANCHOR_ID } from '@/lib/simulateur-cout/prefill';

/** CTA secondaire du hero catalogue vers le simulateur intégré. */
export function EstimerBudgetHeroLien() {
  return (
    <a
      href={`#${SIMULATEUR_COUT_ANCHOR_ID}`}
      className={`${OFC_CTA_SECONDARY} inline-flex min-h-11 items-center justify-center rounded-[8px] border-2 border-[#377CF3] px-6 py-3 text-sm font-semibold text-[#377CF3] shadow-sm hover:bg-[#F8FAFF] md:text-base`}
      onClick={() => {
        sendGa4Event('simulateur_catalogue_hero', {
          page_path: window.location.pathname,
        });
      }}
    >
      Estimer mon budget formation
    </a>
  );
}
