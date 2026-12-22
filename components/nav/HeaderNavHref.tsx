import type { ReactNode } from 'react';
import Link from 'next/link';
import { ExternalLinkAnchor } from '@/components/ExternalLink';
import { isAppDemoHref } from '@/lib/external-site-urls';

type Props = {
  href: string;
  title?: string;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
  toolId?: string;
};

function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

/** Lien header : interne via Next, démo app en nouvel onglet. */
export function HeaderNavHref({ href, title, className, onClick, children, toolId }: Props) {
  if (isExternalHref(href)) {
    const demo = isAppDemoHref(href);
    return (
      <ExternalLinkAnchor
        href={href}
        title={title}
        className={className}
        onClick={onClick}
        {...(demo
          ? {
              'data-demo-btp-click': '',
              'data-tool-id': toolId ?? 'toutes_les_demos',
              'data-placement': 'header',
            }
          : {})}
      >
        {children}
        <span className="sr-only"> (ouvre dans un nouvel onglet)</span>
      </ExternalLinkAnchor>
    );
  }

  return (
    <Link href={href} title={title} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
