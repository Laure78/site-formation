'use client';

import Link from 'next/link';
import { CtaVisio } from '@/components/CtaVisio';
import { QualiopiBadge } from '@/components/QualiopiLogo';
import { requestCookieConsentDialog } from '@/lib/cookie-consent';
import { LINKS } from '@/lib/internal-links';
import { LINKEDIN_PROFILE_ARIA } from '@/lib/linkedin-profile';
import { QUALIOPI_LEGAL } from '@/lib/qualiopi-legal';
import { SITE } from '@/lib/site';

const LEGAL_LINK =
  'text-sm text-[#565B62] underline-offset-2 transition-colors hover:text-[#377CF3] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]';

export function MesOutilsIaFooter({ presentation }: { presentation: boolean }) {
  if (presentation) return null;

  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto">
      <div className="bg-[#377CF3] text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="text-lg font-extrabold">Laure Olivié</p>
            <p className="mt-1 text-sm text-white/90">Formation IA pour les entreprises du BTP</p>
          </div>
          <ul className="flex flex-col gap-2 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
            <li>
              <a href={`tel:${SITE.phone}`} className="hover:underline">
                {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} data-no-cfemail className="hover:underline">
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                href={SITE.social.linkedin}
                target="_blank"
                rel="nofollow noopener noreferrer"
                aria-label={LINKEDIN_PROFILE_ARIA.footer}
                className="hover:underline"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <CtaVisio
                src="mes-outils-ia-footer"
                variant="compact"
                className="!bg-white !text-[#377CF3] hover:!bg-[#F2F2F2]"
              />
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#F2F2F2] bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p className="text-sm text-[#565B62]">
            © {year} — {QUALIOPI_LEGAL.raisonSociale}
          </p>
          <nav aria-label="Liens légaux" className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link href={LINKS.mentionsLegales} className={LEGAL_LINK}>
              Mentions légales
            </Link>
            <Link href={LINKS.politiqueConfidentialite} className={LEGAL_LINK}>
              Confidentialité
            </Link>
            <Link href={LINKS.cgv} className={LEGAL_LINK}>
              CGV
            </Link>
            <Link href={LINKS.accessibiliteHandicap} className={LEGAL_LINK}>
              Accessibilité
            </Link>
            <Link href={LINKS.reclamations} className={LEGAL_LINK}>
              Réclamations
            </Link>
            <button type="button" onClick={() => requestCookieConsentDialog()} className={LEGAL_LINK}>
              Gestion des cookies
            </button>
            <a
              href={QUALIOPI_LEGAL.certificatPdfHref}
              className="inline-flex items-center gap-2"
              title={QUALIOPI_LEGAL.certificatPdfLabel}
            >
              <QualiopiBadge className="h-8 w-auto max-w-[7.5rem]" />
              <span className="sr-only">Certificat Qualiopi</span>
            </a>
          </nav>
        </div>
        <p className="mx-auto max-w-6xl px-4 pb-5 text-[11px] leading-relaxed text-[#565B62] sm:px-6 lg:px-8">
          {QUALIOPI_LEGAL.raisonSociale}
          {QUALIOPI_LEGAL.siret ? ` · SIRET ${QUALIOPI_LEGAL.siret}` : ''}
          {QUALIOPI_LEGAL.nda ? ` · NDA ${QUALIOPI_LEGAL.nda}` : ''}. {QUALIOPI_LEGAL.ndaExactMention}
        </p>
      </div>
    </footer>
  );
}
