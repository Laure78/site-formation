'use client';

import Link from 'next/link';
import { Suspense } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { contactDevisHref, contactDevisHrefFromSearchParams } from '@/lib/contact-href';
import { CTA_DEVIS_LABEL } from '@/lib/cta-devis-label';
import { LINKS } from '@/lib/internal-links';
import { trackContactCtaClick } from '@/lib/ga4-analytics';

const CLASS_NAME =
  'inline-flex min-h-11 items-center justify-center rounded-[8px] bg-[#377CF3] px-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#2D66D6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3] lg:hidden';

function HeaderDevisLinkInner() {
  const pathname = usePathname() ?? '';
  const searchParams = useSearchParams();
  const onContact = pathname === LINKS.contact || pathname.startsWith(`${LINKS.contact}/`);
  const href = onContact ? contactDevisHrefFromSearchParams(searchParams) : contactDevisHref();

  return (
    <Link
      href={href}
      data-cta="devis"
      aria-label={CTA_DEVIS_LABEL}
      onClick={() => trackContactCtaClick('devis')}
      className={CLASS_NAME}
    >
      Devis
    </Link>
  );
}

/** Accès devis compact (mobile). Sur /contact, conserve formation et objet. */
export function HeaderDevisLink() {
  return (
    <Suspense
      fallback={
        <Link
          href={contactDevisHref()}
          data-cta="devis"
          aria-label={CTA_DEVIS_LABEL}
          className={CLASS_NAME}
        >
          Devis
        </Link>
      }
    >
      <HeaderDevisLinkInner />
    </Suspense>
  );
}
