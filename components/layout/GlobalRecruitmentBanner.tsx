'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LINKS } from '@/lib/internal-links';
import { shouldShowPublicSiteChrome } from '@/lib/public-site-chrome';

/** Inline — évite un module partagé Turbopack (HMR / factory manquante). */
const BANNER = {
  enabled: false,
  desktopMessage:
    'Recrutement 2027 — Vous connaissez le BTP et utilisez l’IA ? Devenez formateur indépendant en Île-de-France.',
  mobileMessage: 'Formateurs IA BTP : recrutement 2027',
  ctaLabel: 'Découvrir les missions',
} as const;

const LINK_CLASS =
  'shrink-0 rounded-md px-3 py-1.5 text-sm font-semibold text-white underline-offset-2 transition-colors hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

/** Bandeau compact recrutement formateurs — au-dessus du header, pages publiques uniquement. */
export function GlobalRecruitmentBanner() {
  const pathname = usePathname();

  if (!BANNER.enabled || !shouldShowPublicSiteChrome(pathname)) {
    return null;
  }

  // Pas de distraction au-dessus de l’agenda sur les pages RDV.
  if (pathname === '/prendre-rdv' || pathname === '/prendre-rendez-vous') {
    return null;
  }

  return (
    <div
      className="global-recruitment-banner border-b border-[#2d6ad8] bg-[#377CF3] text-white"
      role="region"
      aria-label="Recrutement formateurs IA BTP 2027"
    >
      <div className="mx-auto flex max-w-[80rem] min-w-0 flex-wrap items-center justify-center gap-x-3 gap-y-2 px-4 py-2 sm:justify-between sm:px-6 lg:px-8">
        <p className="min-w-0 text-center text-sm leading-snug sm:text-left">
          <span className="hidden sm:inline">{BANNER.desktopMessage}</span>
          <span className="sm:hidden">{BANNER.mobileMessage}</span>
        </p>
        <Link href={LINKS.nousRejoindre} className={LINK_CLASS}>
          {BANNER.ctaLabel}
        </Link>
      </div>
    </div>
  );
}
