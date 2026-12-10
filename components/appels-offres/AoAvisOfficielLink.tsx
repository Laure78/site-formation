'use client';

import { sendGa4Event, getPagePath } from '@/lib/ga4-analytics';

export function AoAvisOfficielLink({
  href,
  idSource,
  className = 'font-medium text-[#377CF3] underline-offset-2 hover:underline',
}: {
  href: string;
  idSource: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow noopener noreferrer"
      className={className}
      onClick={() => {
        sendGa4Event('clic_avis_officiel', {
          id_source: idSource,
          page_path: getPagePath(),
        });
      }}
    >
      Voir l’avis officiel
    </a>
  );
}
