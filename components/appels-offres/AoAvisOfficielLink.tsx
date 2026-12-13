'use client';

import { ArrowUpRight } from 'lucide-react';
import { sendGa4Event, getPagePath } from '@/lib/ga4-analytics';

const TEXT_CLASS =
  'inline-flex items-center gap-1 font-medium text-[#377CF3] underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]';

const BUTTON_CLASS =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-[8px] border border-[#377CF3] bg-white px-5 py-2.5 text-sm font-semibold text-[#377CF3] shadow-sm transition-colors hover:bg-[#EAF3FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]';

const COMPACT_CLASS =
  'inline-flex min-h-8 items-center justify-center gap-1 rounded-[8px] border border-[#377CF3] bg-white px-2.5 py-1 text-xs font-semibold text-[#377CF3] transition-colors hover:bg-[#EAF3FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]';

export function AoAvisOfficielLink({
  href,
  idSource,
  className,
  variant = 'text',
}: {
  href: string;
  idSource: string;
  className?: string;
  variant?: 'text' | 'button' | 'compact';
}) {
  const classes =
    className ??
    (variant === 'button' ? BUTTON_CLASS : variant === 'compact' ? COMPACT_CLASS : TEXT_CLASS);

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow noopener noreferrer"
      className={classes}
      onClick={() => {
        sendGa4Event('clic_avis_officiel', {
          id_source: idSource,
          page_path: getPagePath(),
        });
      }}
    >
      Voir l’avis officiel
      <ArrowUpRight
        className={variant === 'button' ? 'h-4 w-4 shrink-0' : 'h-3.5 w-3.5 shrink-0'}
        aria-hidden
      />
      <span className="sr-only"> (ouvre dans une nouvelle fenêtre)</span>
    </a>
  );
}
