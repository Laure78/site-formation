import Image from 'next/image';
import Link from 'next/link';
import { ExternalLinkAnchor } from '@/components/ExternalLink';
import { FooterCookieButton } from '@/components/FooterCookieButton';
import { FooterVisibility } from '@/components/FooterVisibility';
import { QualiopiBadge } from '@/components/QualiopiLogo';
import { LOGO_ACTIVATEUR_FRANCE_NUM } from '@/lib/client-logos';
import { QUALIOPI_LEGAL } from '@/lib/qualiopi-legal';
import { SITE } from '@/lib/site';
import { SITE_FRANCE_NUM_ACTIVATEUR_URL } from '@/lib/site-config';
import {
  PHOTOS,
  SITE_LOGO_ALT,
  SITE_LOGO_TITLE,
} from '@/lib/photos';
import {
  getNavFooterCompactFormations,
  NAV_FOOTER_COMPACT_LEGAL,
  NAV_FOOTER_COMPACT_ORGANISME,
  NAV_FOOTER_COMPACT_RESSOURCES,
  type NavFooterItem as NavItem,
} from '@/lib/nav-footer-columns';

const FOOTER_LINK_CLASS =
  'inline-flex min-h-11 max-w-full items-center rounded-ofc-sm py-1 text-[14px] font-normal leading-5 text-white/80 underline-offset-[3px] transition-colors hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8BB4F8] motion-reduce:transition-none md:min-h-8';

const FOOTER_LEGAL_LINK_CLASS =
  'inline-flex min-h-11 items-center text-[13px] leading-5 text-white/75 underline-offset-[3px] transition-colors hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8BB4F8] motion-reduce:transition-none md:min-h-8 md:text-[14px]';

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
    <nav aria-label={ariaLabel} className="site-footer-col min-w-0">
      <details className="site-footer-acc">
        <summary className="site-footer-acc-summary">
          <span>{heading}</span>
          <span className="site-footer-acc-chevron" aria-hidden>
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none">
              <path
                d="M5 7.5 10 12.5 15 7.5"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </summary>
        <ul className="site-footer-acc-panel">
          {items.map((item) => (
            <li key={`${item.href}-${item.label}`}>
              <FooterNavLink item={item} />
            </li>
          ))}
        </ul>
      </details>
    </nav>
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

function FooterIdentity() {
  return (
    <div className="site-footer-identity min-w-0">
      <Link
        href={SITE.links.home}
        className="inline-block max-w-full rounded-ofc-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8BB4F8]"
      >
        <Image
          src={PHOTOS.siteBrandLogoFooter.src}
          alt={SITE_LOGO_ALT}
          title={SITE_LOGO_TITLE}
          width={PHOTOS.siteBrandLogoFooter.width}
          height={PHOTOS.siteBrandLogoFooter.height}
          className="h-auto w-[130px] max-w-full object-contain object-left"
          sizes="130px"
          loading="lazy"
        />
      </Link>
      <p className="mt-2 max-w-[18rem] text-[14px] leading-5 text-white/80">
        Formation IA pour les entreprises du BTP.
      </p>
      <ul className="mt-3 space-y-0.5">
        <li>
          <a href={`tel:${SITE.phone}`} className={FOOTER_LINK_CLASS}>
            {SITE.phoneDisplay}
          </a>
        </li>
        <li>
          <a
            href={`mailto:${SITE.email}`}
            data-no-cfemail
            className={`${FOOTER_LINK_CLASS} break-all`}
          >
            {SITE.email}
          </a>
        </li>
        <li className="pt-2">
          <ExternalLinkAnchor
            href={SITE.social.linkedin}
            aria-label="Profil LinkedIn de Laure Olivié"
            title="Profil LinkedIn de Laure Olivié"
            className="inline-flex min-h-11 items-center gap-2 rounded-ofc-lg border border-[#D5DCE8] bg-white px-3.5 py-1.5 text-sm font-semibold text-[#0B1220] shadow-sm transition-colors hover:border-[#377CF3] hover:text-[#377CF3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8BB4F8] motion-reduce:transition-none md:min-h-9"
          >
            <LinkedInMark />
            Laure Olivié
            <span className="sr-only"> (ouvre dans une nouvelle fenêtre)</span>
          </ExternalLinkAnchor>
        </li>
      </ul>
      <div className="site-footer-badges">
        <a
          href={QUALIOPI_LEGAL.certificatPdfHref}
          className="site-footer-qualiopi focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8BB4F8]"
          title={QUALIOPI_LEGAL.certificatPdfLabel}
        >
          <QualiopiBadge size="lg" className="block w-full max-w-full" />
        </a>
        <ExternalLinkAnchor
          href={SITE_FRANCE_NUM_ACTIVATEUR_URL}
          className="site-footer-france-num focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8BB4F8]"
          title="Fiche Activateur France Num — Laure Olivié"
          aria-label="Fiche Activateur France Num — Laure Olivié"
        >
          <Image
            src={LOGO_ACTIVATEUR_FRANCE_NUM.src}
            alt={LOGO_ACTIVATEUR_FRANCE_NUM.alt}
            width={LOGO_ACTIVATEUR_FRANCE_NUM.width}
            height={LOGO_ACTIVATEUR_FRANCE_NUM.height}
            className="h-auto w-auto object-contain"
            sizes="132px"
            loading="lazy"
          />
          <span className="sr-only"> (ouvre dans une nouvelle fenêtre)</span>
        </ExternalLinkAnchor>
      </div>
    </div>
  );
}

/**
 * Footer site unique — 4 colonnes compactes, accordéons natifs sur mobile.
 */
export function Footer() {
  const year = new Date().getFullYear();
  const formations = getNavFooterCompactFormations();

  return (
    <FooterVisibility>
      <footer className="site-footer relative bg-[#101936] text-white">
        <div className="relative mx-auto max-w-[1360px] ofc-px">
          <div className="site-footer-main grid grid-cols-1 items-start gap-1 py-7 md:grid-cols-2 md:gap-x-8 md:gap-y-6 md:pb-6 lg:grid-cols-[minmax(0,31fr)_minmax(0,23fr)_minmax(0,23fr)_minmax(0,23fr)] lg:gap-x-7">
            <FooterIdentity />
            <FooterNavColumn
              ariaLabel="Formations"
              heading="Formations"
              items={formations}
            />
            <FooterNavColumn
              ariaLabel="Ressources"
              heading="Ressources"
              items={NAV_FOOTER_COMPACT_RESSOURCES}
            />
            <FooterNavColumn
              ariaLabel="Organisme"
              heading="Organisme"
              items={NAV_FOOTER_COMPACT_ORGANISME}
            />
          </div>

          <div className="border-t border-white/15 py-3">
            <p className="text-[13px] leading-5 text-white/80">
              {QUALIOPI_LEGAL.raisonSociale}
              {QUALIOPI_LEGAL.siret ? ` · SIRET ${QUALIOPI_LEGAL.siret}` : ''}
              {QUALIOPI_LEGAL.nda ? ` · NDA ${QUALIOPI_LEGAL.nda}` : ''}
              {'. '}
              {QUALIOPI_LEGAL.ndaExactMention}{' '}
              Qualiopi n° {QUALIOPI_LEGAL.certificatNumero} ({QUALIOPI_LEGAL.organismeCertificateur}
              ), valide {QUALIOPI_LEGAL.certificatValidite}. {QUALIOPI_LEGAL.qualiopiCategoryMention}
            </p>
          </div>

          <div className="site-footer-legal border-t border-white/15 py-3">
            <div className="flex flex-col gap-2 text-[13px] leading-5 text-white/75 md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-x-6 md:text-[14px]">
              <p className="font-medium text-white">
                © {year} {SITE.name}
                <span className="mt-0.5 block font-normal text-white/75 md:mt-0 md:inline">
                  <span className="hidden md:inline"> — </span>
                  {QUALIOPI_LEGAL.raisonSociale}
                </span>
              </p>
              <nav
                aria-label="Liens légaux"
                className="flex max-w-full flex-wrap items-center gap-x-4 gap-y-0 pr-16 md:pr-20"
              >
                {NAV_FOOTER_COMPACT_LEGAL.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={FOOTER_LEGAL_LINK_CLASS}
                    title={item.title}
                  >
                    {item.label}
                  </Link>
                ))}
                <FooterCookieButton className={FOOTER_LEGAL_LINK_CLASS} />
              </nav>
            </div>
          </div>
        </div>
      </footer>
    </FooterVisibility>
  );
}
