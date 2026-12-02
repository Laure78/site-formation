'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail, MapPin, Phone } from 'lucide-react';
import { ExternalLinkAnchor } from '@/components/ExternalLink';
import { FooterGoogleReviewsBadge } from '@/components/FooterGoogleReviewsBadge';
import { QualiopiBadge } from '@/components/QualiopiLogo';
import { requestCookieConsentDialog } from '@/lib/cookie-consent';
import { IMAGE_QUALITY_DEFAULT } from '@/lib/image-props';
import { QUALIOPI_LEGAL } from '@/lib/qualiopi-info';
import { LINKS } from '@/lib/internal-links';
import { SITE } from '@/lib/site';
import { OFC_IDENTITE } from '@/lib/ofc-identite';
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
  type NavItem,
} from '@/lib/nav';

const FOOTER_BG = '#071B42';
const PHONE_ARIA_LABEL = `Appeler ${SITE.name} au ${SITE.phoneDisplay}`;

const FOOTER_LINK_CLASS =
  'inline-flex min-h-10 max-w-full items-center rounded-md py-1 text-sm font-normal text-white/85 underline-offset-[3px] transition-colors hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none';

const FOOTER_HEADING_CLASS = 'text-sm font-semibold text-white';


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
    <nav aria-label={ariaLabel} className="min-w-0">
      <p className={FOOTER_HEADING_CLASS}>{heading}</p>
      <ul className="mt-2 space-y-0.5">
        {items.map((item) => (
          <li key={`${item.href}-${item.label}`}>
            <FooterNavLink item={item} />
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Footer site unique — maquette 2026 (six colonnes + barre légale). */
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
    <footer className="border-t border-white/10 text-white" style={{ backgroundColor: FOOTER_BG }}>
      <div className="mx-auto max-w-[80rem] px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-7 py-7 sm:grid-cols-2 md:gap-6 lg:grid-cols-3 lg:py-8 xl:grid-cols-5 xl:gap-6">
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
            <div className="mt-3 h-px w-10 bg-white/35" aria-hidden />
            <p className="mt-2 max-w-[16rem] text-xs leading-relaxed text-white/70">
              <span className="font-semibold text-white/90">Laure OLIVIÉ</span>
              <br />
              Formation IA pour les entreprises du bâtiment et des travaux publics.
              <br />
              <span className="text-white/60">{SITE_FORMATION_MODALITE_ENCART}</span>
            </p>
            <p className="mt-2 max-w-[16rem] text-[10px] leading-snug text-white/55">
              {OFC_IDENTITE.raisonSociale} — {OFC_IDENTITE.formeJuridique}
              <br />
              Laure Olivié est la marque commerciale d&apos;{OFC_IDENTITE.raisonSociale}.
              <br />
              Siège : {siteAdresseLigne()}
              <br />
              SIREN {siren} · {siteRcsLibelle()}
            </p>
          </div>

          <FooterNavColumn ariaLabel="Formations" heading="Formations" items={footerFormations} />
          <FooterNavColumn ariaLabel="Ressources" heading="Ressources" items={NAV_FOOTER_COL_RESSOURCES} />
          <FooterNavColumn
            ariaLabel="Notre organisme"
            heading="Notre organisme"
            items={NAV_FOOTER_COL_ORGANISME}
          />
          <nav aria-label="Financement et contact" className="min-w-0">
            <p className={FOOTER_HEADING_CLASS}>Financement et contact</p>
            <ul className="mt-2 space-y-0.5">
              {NAV_FOOTER_COL_FINANCEMENT_CONTACT.map((item) => (
                <li key={`${item.href}-${item.label}`}>
                  <FooterNavLink item={item} />
                </li>
              ))}
              <li>
                <a
                  href={`tel:${SITE.phone}`}
                  aria-label={PHONE_ARIA_LABEL}
                  className={`${FOOTER_LINK_CLASS} gap-2 font-medium`}
                >
                  <Phone size={15} strokeWidth={1.75} className="shrink-0" aria-hidden />
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  data-no-cfemail
                  className={`${FOOTER_LINK_CLASS} gap-2 break-all font-medium`}
                >
                  <Mail size={15} strokeWidth={1.5} className="shrink-0" aria-hidden />
                  {SITE.email}
                </a>
              </li>
              <li>
                <span className={`${FOOTER_LINK_CLASS} gap-2 font-normal text-white/80`}>
                  <MapPin size={15} strokeWidth={1.75} className="shrink-0" aria-hidden />
                  {SITE_FORMATION_MODALITE_ENCART}
                </span>
              </li>
            </ul>
          </nav>

          <div className="min-w-0 space-y-3 sm:col-span-2 xl:col-span-1">
            <FooterGoogleReviewsBadge />
            <div className="space-y-2">
              <a
                href={QUALIOPI_LEGAL.certificatPdfHref}
                className="inline-block max-w-[11.5rem] rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                download
                title={QUALIOPI_LEGAL.certificatPdfLabel}
              >
                <QualiopiBadge size="default" className="w-full max-w-[11.5rem]" />
              </a>
              <p className="max-w-[15rem] text-[10px] leading-snug text-white/55">
                Certification Qualiopi — Actions de formation
                <br />
                Certificat n° {QUALIOPI_LEGAL.certificatNumero}
              </p>
              <a
                href={QUALIOPI_LEGAL.certificatPdfHref}
                className={`${FOOTER_LINK_CLASS} text-[10px]`}
                download
                title={QUALIOPI_LEGAL.certificatPdfLabel}
                type="application/pdf"
              >
                Voir le certificat
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/15 py-4">
          <div className="flex flex-col gap-3 text-xs text-white/70 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
            <p className="min-w-0 leading-relaxed">
              © {year} {SITE.name} – {SITE.legalName} | SIREN : {siren}
              {SITE.siret ? ` | SIRET : ${SITE.siret}` : ''} | {siteRcsLibelle()} | NDA : {SITE.nda}
            </p>
            <p className="flex shrink-0 flex-wrap items-center gap-x-2 gap-y-1">
              <Link
                href={LINKS.mentionsLegales}
                className="text-white/80 underline-offset-[3px] hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Mentions légales
              </Link>
              <span className="text-white/35 select-none" aria-hidden>
                |
              </span>
              <Link
                href={LINKS.cgv}
                className="text-white/80 underline-offset-[3px] hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                CGV
              </Link>
              <span className="text-white/35 select-none" aria-hidden>
                |
              </span>
              <Link
                href={LINKS.politiqueConfidentialite}
                className="text-white/80 underline-offset-[3px] hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Confidentialité
              </Link>
              <span className="text-white/35 select-none" aria-hidden>
                |
              </span>
              <Link
                href={LINKS.accessibiliteHandicap}
                className="text-white/80 underline-offset-[3px] hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Accessibilité
              </Link>
              <span className="text-white/35 select-none" aria-hidden>
                |
              </span>
              <button
                type="button"
                onClick={() => requestCookieConsentDialog()}
                className="text-white/80 underline-offset-[3px] hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Gestion des cookies
              </button>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
