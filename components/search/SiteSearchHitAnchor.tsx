import type { ReactNode } from 'react';
import Link from 'next/link';
import { isAppDemoHref } from '@/lib/external-site-urls';

type Props = {
  href: string;
  id: string;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
};

function demoToolId(id: string): string {
  if (id === 'demo-applications-btp-hub') return 'toutes_les_demos';
  return id.replace(/^demo-/, '') || 'toutes_les_demos';
}

/** Résultat de recherche : interne ou démo app en nouvel onglet. */
export function SiteSearchHitAnchor({ href, id, className, onClick, children }: Props) {
  if (isAppDemoHref(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onClick={onClick}
        data-demo-btp-click=""
        data-tool-id={demoToolId(id)}
        data-placement="recherche"
      >
        {children}
        <span className="sr-only"> (ouvre dans un nouvel onglet)</span>
      </a>
    );
  }

  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
