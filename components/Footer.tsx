'use client';

import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ExternalLinkAnchor } from '@/components/ExternalLink';
import { FooterGoogleReviewsBadge } from '@/components/FooterGoogleReviewsBadge';
import { QualiopiBadge } from '@/components/QualiopiLogo';
import { requestCookieConsentDialog } from '@/lib/cookie-consent';
import { IMAGE_QUALITY_DEFAULT } from '@/lib/image-props';
import { QUALIOPI_LEGAL } from '@/lib/qualiopi-legal';
import { LINKS } from '@/lib/internal-links';
import { shouldShowPublicSiteChrome } from '@/lib/public-site-chrome';
import { LINKEDIN_PROFILE_ARIA } from '@/lib/linkedin-profile';
import { SITE } from '@/lib/site';
import {
  PHOTOS,
  SITE_BRAND_LOGO_IMAGE_CLASS,
  SITE_LOGO_ALT,
  SITE_LOGO_TITLE,
} from '@/lib/photos';
import {
  getNavFooterColFormationsMore,
  getNavFooterColFormationsPrimary,
  NAV_FOOTER_COL_FINANCEMENT_CONTACT,
  NAV_FOOTER_COL_ORGANISME,
  NAV_FOOTER_COL_QUALITE,
  NAV_FOOTER_COL_RESSOURCES,
  type NavFooterItem as NavItem,
} from '@/lib/nav-footer-columns';

const FOOTER_LINK_CLASS =
  'inline-flex min-h-8 max-w-full items-center rounded-ofc-sm py-0.5 text-sm font-normal text-ofc-ink-muted underline-offset-[3px] transition-colors hover:text-ofc-accent hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ofc-accent motion-reduce:transition-none';

const FOOTER_LEGAL_LINK_CLASS =
  'text-ofc-ink-muted underline decoration-ofc-border-strong underline-offset-[3px] transition-colors hover:text-ofc-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ofc-accent';

/** Pastilles zones / activités — hover lift + remplissage accent (motion-safe). */
const FOOTER_PILL_CLASS =
  'inline-flex min-h-9 items-center justify-center rounded-ofc-pill border border-ofc-border-strong bg-white px-5 py-1.5 text-sm font-semibold text-ofc-ink shadow-sm transition-[color,background-color,border-color,box-shadow,transform] duration-200 ease-out hover:border-ofc-accent hover:bg-ofc-accent hover:text-white hover:shadow-[0_8px_20px_-8px_rgba(55,124,243,0.45)] motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ofc-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0';

const FOOTER_SECTION_HEADING_CLASS =
  'text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-ofc-ink';

/** Zones d’intervention — pastilles (pages locales + intra métropoles). */
const FOOTER_ZONE_PILLS: readonly { href: string; label: string }[] = [
  { href: LINKS.formationParis, label: 'Paris' },
  { href: LINKS.formationIaBtpSeineEtMarne77, label: 'Seine-et-Marne' },
  { href: LINKS.formationIaBtpYvelines78, label: 'Yvelines' },
  { href: LINKS.formationIaBtpEssonne91, label: 'Essonne' },
  { href: LINKS.formationIaBtpHautsDeSeine92, label: 'Hauts-de-Seine' },
  { href: LINKS.formationIaBtpSeineSaintDenis93, label: 'Seine-Saint-Denis' },
  { href: LINKS.formationIaBtpValDeMarne94, label: 'Val-de-Marne' },
  { href: LINKS.formationIaBtpValDoise95, label: "Val-d'Oise" },
  { href: LINKS.formationIleDeFrance, label: 'Île-de-France' },
  { href: LINKS.formationIaBtpRennes, label: 'Rennes' },
  { href: LINKS.formationIaBtpNantes, label: 'Nantes' },
  { href: LINKS.formationIaBtpLyon, label: 'Lyon' },
  { href: LINKS.formationIaBtpBordeaux, label: 'Bordeaux' },
];

const FOOTER_ACTIVITES: readonly { href: string; label: string; title: string }[] = [
  {
    href: LINKS.formationIaTravauxPublics,
    label: 'Travaux publics',
    title: 'Formation IA travaux publics',
  },
  {
    href: LINKS.formationIaMaitriseOeuvre,
    label: "Maîtrise d'œuvre",
    title: "Formation IA maîtrise d'œuvre",
  },
  {
    href: LINKS.formationIaConstruction,
    label: 'Construction',
    title: 'Formation IA construction',
  },
];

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
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ofc-ink">{children}</p>
      <div className="mt-2.5 h-0.5 w-7 rounded-full bg-ofc-accent" aria-hidden />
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
      <ul className="mt-3 space-y-0.5">
        {items.map((item) => (
          <li key={`${item.href}-${item.label}`}>
            <FooterNavLink item={item} />
          </li>
        ))}
      </ul>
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

function FooterPillLink({
  href,
  label,
  title,
}: {
  href: string;
  label: string;
  title?: string;
}) {
  return (
    <Link href={href} className={FOOTER_PILL_CLASS} title={title ?? label}>
      {label}
    </Link>
  );
}

/**
 * Footer site unique — structure type maquette (colonnes · pastilles · légal),
 * rendu en charte OFC (canvas, accent #377CF3, soulignement colonnes).
 */
export function Footer() {
  const pathname = usePathname();
  if (!shouldShowPublicSiteChrome(pathname)) {
    return null;
  }

  const year = new Date().getFullYear();
  const footerFormationsPrimary = getNavFooterColFormationsPrimary();
  const footerFormationsMore = getNavFooterColFormationsMore();

  return (
    <footer className="relative border-t border-ofc-border bg-gradient-to-b from-ofc-accent-soft via-ofc-canvas to-white text-ofc-ink">
      <div className="relative mx-auto max-w-[80rem] ofc-px">
        {/* ——— Navigation principale ——— */}
        <div className="grid grid-cols-1 items-start gap-10 py-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-8">
          <div className="min-w-0">
            <Link
              href={SITE.links.home}
              className="inline-block max-w-full rounded-ofc-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ofc-accent"
            >
              <Image
                src={PHOTOS.siteBrandLogo.src}
                alt={SITE_LOGO_ALT}
                title={SITE_LOGO_TITLE}
                width={PHOTOS.siteBrandLogo.width}
                height={PHOTOS.siteBrandLogo.height}
                className={SITE_BRAND_LOGO_IMAGE_CLASS}
                quality={IMAGE_QUALITY_DEFAULT}
                sizes="208px"
                loading="lazy"
              />
            </Link>
            <p className="mt-3 max-w-[16rem] text-sm leading-relaxed text-ofc-ink-muted">
              <span className="font-semibold text-ofc-ink">{SITE.name}</span>
              <br />
              {SITE.footer.identityIntro}
            </p>
            <p className="mt-2 max-w-[16rem] text-xs leading-relaxed text-ofc-ink-subtle">
              {SITE.perimeter}
            </p>
            <a
              href={QUALIOPI_LEGAL.certificatPdfHref}
              className="mt-5 inline-block max-w-[11rem] overflow-hidden rounded-ofc-lg shadow-sm ring-1 ring-ofc-border focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ofc-accent"
              download
              title={QUALIOPI_LEGAL.certificatPdfLabel}
            >
              <QualiopiBadge size="default" className="w-full max-w-[11rem]" />
            </a>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <FooterGoogleReviewsBadge />
            </div>
          </div>

          <nav aria-label="Formations" className="min-w-0">
            <FooterColumnHeading>Formations</FooterColumnHeading>
            <ul className="mt-3 space-y-0.5">
              {footerFormationsPrimary.map((item) => (
                <li key={`${item.href}-${item.label}`}>
                  <FooterNavLink item={item} />
                </li>
              ))}
              <li>
                <FooterNavLink
                  item={{
                    href: LINKS.formations,
                    label: 'Toutes les formations',
                    title: 'Catalogue des formations IA BTP',
                  }}
                />
              </li>
            </ul>
            {footerFormationsMore.length > 0 ? (
              <details className="mt-3">
                <summary className="cursor-pointer text-sm font-semibold text-ofc-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ofc-accent">
                  Autres fiches du catalogue
                </summary>
                <ul className="mt-2 space-y-0.5">
                  {footerFormationsMore.map((item) => (
                    <li key={`${item.href}-${item.label}`}>
                      <FooterNavLink item={item} />
                    </li>
                  ))}
                </ul>
              </details>
            ) : null}
          </nav>
          <FooterNavColumn
            ariaLabel="Ressources"
            heading="Ressources"
            items={NAV_FOOTER_COL_RESSOURCES}
          />
          <FooterNavColumn
            ariaLabel="Organisme et qualité"
            heading="Organisme et qualité"
            items={[
              ...NAV_FOOTER_COL_QUALITE,
              ...NAV_FOOTER_COL_ORGANISME.filter(
                (item) =>
                  item.href !== LINKS.qualiopi &&
                  item.href !== LINKS.indicateursResultats &&
                  item.href !== LINKS.accessibiliteHandicap,
              ),
            ]}
          />
          <nav aria-label="Contact et financement" className="min-w-0">
            <FooterColumnHeading>Contact et financement</FooterColumnHeading>
            <ul className="mt-3 space-y-0.5">
              {NAV_FOOTER_COL_FINANCEMENT_CONTACT.map((item) => (
                <li key={`${item.href}-${item.label}`}>
                  <FooterNavLink item={item} />
                </li>
              ))}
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
              <li className="pt-3">
                <ExternalLinkAnchor
                  href={SITE.social.linkedin}
                  aria-label={LINKEDIN_PROFILE_ARIA.footer}
                  title={LINKEDIN_PROFILE_ARIA.footer}
                  className="inline-flex min-h-9 items-center gap-2 rounded-ofc-lg border border-ofc-border-strong bg-white px-3.5 py-1.5 text-sm font-semibold text-ofc-ink shadow-sm transition-colors hover:border-ofc-accent hover:text-ofc-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ofc-accent"
                >
                  <LinkedInMark />
                  Laure Olivié
                  <span className="sr-only"> (ouvre dans une nouvelle fenêtre)</span>
                </ExternalLinkAnchor>
              </li>
            </ul>
          </nav>
        </div>

        {/* ——— Activités ——— */}
        <div className="border-t border-ofc-border py-10">
          <p className={FOOTER_SECTION_HEADING_CLASS}>Nos activités</p>
          <div className="mx-auto mt-2.5 h-0.5 w-7 rounded-full bg-ofc-accent" aria-hidden />
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            {FOOTER_ACTIVITES.map((item) => (
              <FooterPillLink key={item.href} {...item} />
            ))}
          </div>
        </div>

        {/* ——— Zones d’intervention ——— */}
        <div className="border-t border-ofc-border py-10">
          <p className={FOOTER_SECTION_HEADING_CLASS}>Nos zones d&apos;intervention</p>
          <div className="mx-auto mt-2.5 h-0.5 w-7 rounded-full bg-ofc-accent" aria-hidden />
          <p className="mx-auto mt-3 max-w-xl text-center text-xs text-ofc-ink-muted">
            Sessions collectives en Île-de-France · intra à Paris, Rennes, Nantes, Lyon et Bordeaux
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            {FOOTER_ZONE_PILLS.map((item) => (
              <FooterPillLink key={`${item.href}-${item.label}`} href={item.href} label={item.label} />
            ))}
          </div>
        </div>

        {/* ——— Mentions Qualiopi ——— */}
        <div className="border-t border-ofc-border py-8">
          <p className="mx-auto max-w-3xl text-center text-[11px] leading-relaxed text-ofc-ink-subtle">
            {QUALIOPI_LEGAL.raisonSociale}
            {QUALIOPI_LEGAL.siret ? ` · SIRET ${QUALIOPI_LEGAL.siret}` : ''}
            {QUALIOPI_LEGAL.nda ? ` · NDA ${QUALIOPI_LEGAL.nda}` : ''}.{' '}
            {QUALIOPI_LEGAL.qualiopiCategoryMention} Qualiopi n° {QUALIOPI_LEGAL.certificatNumero} (
            {QUALIOPI_LEGAL.organismeCertificateur}), valide {QUALIOPI_LEGAL.certificatValidite}.{' '}
            {QUALIOPI_LEGAL.ndaExactMention}
          </p>
        </div>

        {/* ——— Barre légale ——— */}
        <div className="border-t border-ofc-border py-6">
          <div className="flex flex-col items-center gap-3 text-center text-xs text-ofc-ink-muted sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6 sm:gap-y-2">
            <p className="font-medium text-ofc-ink">
              © {year} {SITE.name} — {QUALIOPI_LEGAL.raisonSociale}
            </p>
            <nav
              aria-label="Liens légaux"
              className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
            >
              <Link href={LINKS.mentionsLegales} className={FOOTER_LEGAL_LINK_CLASS}>
                Mentions légales
              </Link>
              <Link href={LINKS.politiqueConfidentialite} className={FOOTER_LEGAL_LINK_CLASS}>
                Politique de confidentialité
              </Link>
              <Link href={LINKS.cgv} className={FOOTER_LEGAL_LINK_CLASS}>
                Conditions générales de vente
              </Link>
              <Link href={LINKS.accessibiliteHandicap} className={FOOTER_LEGAL_LINK_CLASS}>
                Accessibilité
              </Link>
              <Link href={LINKS.reclamations} className={FOOTER_LEGAL_LINK_CLASS}>
                Réclamations
              </Link>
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
