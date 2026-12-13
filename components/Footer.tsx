'use client';

import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail, MapPin, Phone } from 'lucide-react';
import { ExternalLinkAnchor } from '@/components/ExternalLink';
import { FooterGoogleReviewsBadge } from '@/components/FooterGoogleReviewsBadge';
import { QualiopiBadge } from '@/components/QualiopiLogo';
import { requestCookieConsentDialog } from '@/lib/cookie-consent';
import { IMAGE_QUALITY_DEFAULT } from '@/lib/image-props';
import { QUALIOPI_LEGAL } from '@/lib/qualiopi-legal';
import { LINKS } from '@/lib/internal-links';
import { LINKEDIN_PROFILE_ARIA } from '@/lib/linkedin-profile';
import { SITE } from '@/lib/site';
import { ORGANISME_FORMATION_QUALIOPI } from '@/lib/marque-identite';
import {
  SITE_FORMATION_MODALITE_ENCART,
  siteAdresseLigne,
  siteRcsLibelle,
  siteSirenDisplay,
} from '@/lib/site-config';
import {
  PHOTOS,
  SITE_BRAND_LOGO_FOOTER_IMAGE_CLASS,
  SITE_LOGO_ALT,
  SITE_LOGO_TITLE,
} from '@/lib/photos';
import {
  getNavFooterColFormations,
  NAV_FOOTER_COL_FINANCEMENT_CONTACT,
  NAV_FOOTER_COL_ORGANISME,
  NAV_FOOTER_COL_RESSOURCES,
  type NavFooterItem as NavItem,
} from '@/lib/nav-footer-columns';

const FOOTER_BG = '#071B42';
const FOOTER_ACCENT = '#377CF3';
const PHONE_ARIA_LABEL = `Appeler ${SITE.name} au ${SITE.phoneDisplay}`;

const FOOTER_LINK_CLASS =
  'inline-flex min-h-10 max-w-full items-center rounded-md py-1 text-sm font-normal text-white/80 underline-offset-[3px] transition-colors hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none';

const FOOTER_LEGAL_LINK_CLASS =
  'text-white/75 underline-offset-[3px] transition-colors hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

const FOOTER_CONTACT_ROW_CLASS =
  'inline-flex min-h-10 max-w-full items-center gap-2.5 rounded-md py-1 text-sm font-medium text-white/90 underline-offset-[3px] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

function FooterNavLink({ item }: { item: NavItem }) {
  if (isExternalHref(item.href)) {
    return (
      <ExternalLinkAnchor href={item.href} className={FOOTER_LINK_CLASS} title={item.title}>
        {item.label}
        <span className="sr-only"> (ouvre dans une nouvelle fenêtre)</span>
      </ExternalLinkAnchor>
    );
  }
  if (item.href.endsWith('.pdf')) {
    return (
      <a
        href={item.href}
        className={FOOTER_LINK_CLASS}
        title={item.title ?? 'Document PDF'}
        type="application/pdf"
      >
        {item.label}
      </a>
    );
  }
  return (
    <Link href={item.href} className={`${FOOTER_LINK_CLASS} break-words`} title={item.title}>
      {item.label}
    </Link>
  );
}

function FooterColumnHeading({ children }: { children: ReactNode }) {
  return (
    <>
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white">{children}</p>
      <div
        className="mt-2.5 h-0.5 w-7 rounded-full"
        style={{ backgroundColor: FOOTER_ACCENT }}
        aria-hidden
      />
    </>
  );
}

function FooterNavColumn({
  ariaLabel,
  heading,
  items,
}: {
  ariaLabel: string;
  heading: string;
  items: readonly NavItem[];
}) {
  return (
    <nav aria-label={ariaLabel} className="min-w-0">
      <FooterColumnHeading>{heading}</FooterColumnHeading>
      <ul className="mt-3.5 space-y-0.5">
        {items.map((item) => (
          <li key={`${item.href}-${item.label}`}>
            <FooterNavLink item={item} />
          </li>
        ))}
      </ul>
    </nav>
  );
}

function ContactIcon({ children }: { children: ReactNode }) {
  return (
    <span
      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white/8 text-white/85 ring-1 ring-white/12"
      aria-hidden
    >
      {children}
    </span>
  );
}

function LegalSep() {
  return (
    <span className="px-1.5 text-white/30 select-none" aria-hidden>
      ·
    </span>
  );
}

function LinkedInMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      width={14}
      height={14}
      className="shrink-0"
      aria-hidden
      fill="currentColor"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

/** Footer site unique — maquette 2026 (marque + colonnes + barre légale). */
export function Footer() {
  const pathname = usePathname();
  if (
    pathname?.startsWith('/admin') ||
    pathname?.startsWith('/demo/') ||
    pathname?.startsWith('/outils/demo-')
  ) {
    return null;
  }

  const year = new Date().getFullYear();
  const siren = siteSirenDisplay();
  const footerFormations = getNavFooterColFormations();

  return (
    <footer className="relative overflow-hidden text-white" style={{ backgroundColor: FOOTER_BG }}>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${FOOTER_ACCENT}, transparent)` }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full opacity-30 blur-3xl"
        style={{ background: `radial-gradient(circle, ${FOOTER_ACCENT}33 0%, transparent 70%)` }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-16 bottom-24 h-48 w-48 rounded-full opacity-20 blur-3xl"
        style={{ background: `radial-gradient(circle, ${FOOTER_ACCENT}22 0%, transparent 70%)` }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-[80rem] px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-9 py-10 sm:grid-cols-2 md:gap-8 lg:grid-cols-3 lg:py-12 xl:grid-cols-5 xl:gap-7">
          <div className="min-w-0 sm:col-span-2 xl:col-span-1">
            <Link
              href={SITE.links.home}
              className="inline-block max-w-full rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Image
                src={PHOTOS.siteBrandLogoFooter.src}
                alt={SITE_LOGO_ALT}
                title={SITE_LOGO_TITLE}
                width={PHOTOS.siteBrandLogoFooter.width}
                height={PHOTOS.siteBrandLogoFooter.height}
                className={SITE_BRAND_LOGO_FOOTER_IMAGE_CLASS}
                quality={IMAGE_QUALITY_DEFAULT}
              />
            </Link>
            <p className="mt-4 max-w-[17.5rem] text-sm leading-relaxed text-white/75">
              <span className="font-semibold text-white">{SITE.name}</span>
              <br />
              {SITE.footer.identityIntro}
            </p>
            <p className="mt-2 max-w-[17.5rem] text-xs leading-relaxed text-white/55">
              {SITE_FORMATION_MODALITE_ENCART}
            </p>
            <p className="mt-3 max-w-[17.5rem] text-[11px] leading-snug text-white/50">
              {ORGANISME_FORMATION_QUALIOPI}
              <br />
              Siège : {siteAdresseLigne()}
              <br />
              SIREN {siren} · {siteRcsLibelle()}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <ExternalLinkAnchor
                href={SITE.social.linkedin}
                aria-label={LINKEDIN_PROFILE_ARIA.footer}
                title={LINKEDIN_PROFILE_ARIA.footer}
                className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-white/8 px-3 py-2 text-xs font-medium text-white/90 ring-1 ring-white/12 transition hover:bg-white/12 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <LinkedInMark />
                {SITE.social.linkedinFollowersFooterLabel}
                <span className="sr-only"> (ouvre dans une nouvelle fenêtre)</span>
              </ExternalLinkAnchor>
              <FooterGoogleReviewsBadge />
            </div>

            <div className="mt-4 space-y-2">
              <a
                href={QUALIOPI_LEGAL.certificatPdfHref}
                className="inline-block max-w-[11.5rem] rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                download
                title={QUALIOPI_LEGAL.certificatPdfLabel}
              >
                <QualiopiBadge size="default" className="w-full max-w-[11.5rem]" />
              </a>
              <p className="max-w-[15rem] text-[11px] leading-snug text-white/50">
                Certification Qualiopi — Actions de formation
                <br />
                Certificat n° {QUALIOPI_LEGAL.certificatNumero}
                {' · '}
                <a
                  href={QUALIOPI_LEGAL.certificatPdfHref}
                  className="text-white/70 underline-offset-[3px] hover:text-white hover:underline"
                  download
                  title={QUALIOPI_LEGAL.certificatPdfLabel}
                  type="application/pdf"
                >
                  Voir le certificat
                </a>
              </p>
            </div>
          </div>

          <FooterNavColumn ariaLabel="Formations" heading="Formations" items={footerFormations} />
          <FooterNavColumn ariaLabel="Ressources" heading="Ressources" items={NAV_FOOTER_COL_RESSOURCES} />
          <FooterNavColumn
            ariaLabel="Notre organisme"
            heading="Notre organisme"
            items={NAV_FOOTER_COL_ORGANISME}
          />
          <nav aria-label="Financement et contact" className="min-w-0">
            <FooterColumnHeading>Financement et contact</FooterColumnHeading>
            <ul className="mt-3.5 space-y-0.5">
              {NAV_FOOTER_COL_FINANCEMENT_CONTACT.map((item) => (
                <li key={`${item.href}-${item.label}`}>
                  <FooterNavLink item={item} />
                </li>
              ))}
              <li className="pt-2">
                <a href={`tel:${SITE.phone}`} aria-label={PHONE_ARIA_LABEL} className={FOOTER_CONTACT_ROW_CLASS}>
                  <ContactIcon>
                    <Phone size={14} strokeWidth={1.75} />
                  </ContactIcon>
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  data-no-cfemail
                  className={`${FOOTER_CONTACT_ROW_CLASS} break-all`}
                >
                  <ContactIcon>
                    <Mail size={14} strokeWidth={1.5} />
                  </ContactIcon>
                  {SITE.email}
                </a>
              </li>
              <li>
                <span className={`${FOOTER_CONTACT_ROW_CLASS} font-normal text-white/75`}>
                  <ContactIcon>
                    <MapPin size={14} strokeWidth={1.75} />
                  </ContactIcon>
                  {SITE.footer.locationLine}
                </span>
              </li>
            </ul>
          </nav>
        </div>

        <div className="border-t border-white/10 bg-black/15 py-5">
          <div className="flex flex-col gap-4 text-xs text-white/65 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
            <div className="min-w-0 max-w-3xl space-y-1.5 leading-relaxed">
              <p>
                © {year} {SITE.name} — organisme de formation certifié Qualiopi
                {' · '}
                SIREN&nbsp;: {siren}
                {SITE.siret ? ` · SIRET\u00a0: ${SITE.siret}` : ''}
                {' · '}
                {siteRcsLibelle()}
                {' · '}
                NDA&nbsp;: {SITE.nda}
              </p>
              <p className="text-[11px] text-white/50">{QUALIOPI_LEGAL.ndaExactMention}</p>
            </div>
            <nav
              aria-label="Liens légaux"
              className="flex shrink-0 flex-wrap items-center gap-x-1 gap-y-1.5"
            >
              <Link href={LINKS.mentionsLegales} className={FOOTER_LEGAL_LINK_CLASS}>
                Mentions légales
              </Link>
              <LegalSep />
              <Link href={LINKS.cgv} className={FOOTER_LEGAL_LINK_CLASS}>
                CGV
              </Link>
              <LegalSep />
              <Link href={LINKS.politiqueConfidentialite} className={FOOTER_LEGAL_LINK_CLASS}>
                Confidentialité
              </Link>
              <LegalSep />
              <Link href={LINKS.accessibiliteHandicap} className={FOOTER_LEGAL_LINK_CLASS}>
                Accessibilité
              </Link>
              <LegalSep />
              <button
                type="button"
                onClick={() => requestCookieConsentDialog()}
                className={FOOTER_LEGAL_LINK_CLASS}
              >
                Gestion des cookies
              </button>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
