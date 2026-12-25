'use client';

import { Download } from 'lucide-react';
import { useRessourceDownloadFollowup } from '@/components/ressources/RessourceDownloadFollowup';

type Props = {
  href: string;
  resourceId: string;
  label: string;
  className: string;
  iconClassName?: string;
  onDownloaded?: () => void;
};

/** Téléchargement libre — l’opt-in email s’affiche ensuite, sans bloquer le fichier. */
export function RessourceDownloadLink({
  href,
  resourceId,
  label,
  className,
  iconClassName = 'h-4 w-4 shrink-0',
  onDownloaded,
}: Props) {
  const { notifyDownload } = useRessourceDownloadFollowup();

  return (
    <a
      href={href}
      download
      onClick={() => {
        onDownloaded?.();
        notifyDownload(resourceId);
      }}
      className={className}
    >
      <Download className={iconClassName} aria-hidden />
      {label}
    </a>
  );
}
