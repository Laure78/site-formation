'use client';

import { CtaVisio } from '@/components/CtaVisio';
import { sendGa4Event, getPagePath } from '@/lib/ga4-analytics';

type Props = {
  src: string;
  className?: string;
};

/** CTA visio page guide — `clic_visio` (CtaVisio) + `cta_rdv_click`. */
export function GuideCtaVisio({ src, className }: Props) {
  return (
    <CtaVisio
      src={src}
      className={className}
      onClick={() => {
        sendGa4Event('cta_rdv_click', {
          origin: src,
          page_path: getPagePath(),
        });
      }}
    />
  );
}