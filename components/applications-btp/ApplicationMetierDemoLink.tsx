import type { ReactNode } from 'react';
import { ExternalLinkAnchor } from '@/components/ExternalLink';
import type { DemoBtpPlacement } from '@/lib/applications-metier-btp';

type Props = {
  href: string;
  toolId: string;
  placement: DemoBtpPlacement;
  className?: string;
  children: ReactNode;
  title?: string;
};

/** Lien sortant vers une démonstration — nouvel onglet, noopener, suivi GA4 via data-attributes. */
export function ApplicationMetierDemoLink({
  href,
  toolId,
  placement,
  className,
  children,
  title,
}: Props) {
  return (
    <ExternalLinkAnchor
      href={href}
      className={className}
      title={title}
      data-demo-btp-click=""
      data-tool-id={toolId}
      data-placement={placement}
    >
      {children}
      <span className="sr-only"> (ouvre dans un nouvel onglet)</span>
    </ExternalLinkAnchor>
  );
}
