'use client';

import { CtaVisio } from '@/components/CtaVisio';

type Props = {
  src: string;
  className?: string;
};

/** CTA visio page guide — suivi via {@link CtaVisio} (`clic_visio` + `rdv_click`). */
export function GuideCtaVisio({ src, className }: Props) {
  return <CtaVisio src={src} className={className} />;
}