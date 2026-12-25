'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { LogIn, Mail, Phone, Search, X } from 'lucide-react';
import { SITE_BRAND_LOGO_IMAGE_CLASS } from '@/lib/photos';
import { IMAGE_QUALITY_DEFAULT } from '@/lib/image-props';
import { HeaderPrimaryCta } from '@/components/nav/HeaderPrimaryCta';
import { HeaderMobileNavSection } from '@/components/nav/HeaderNavDropdown';
import { useSiteSearch } from '@/components/search/SiteSearchProvider';
import { CONTACT } from '@/lib/constants';
import { SITE } from '@/lib/site';
import { SITE_FORMATION_MODALITE_ENCART } from '@/lib/site-config';
import { LINKS } from '@/lib/internal-links';
import { isPrendreRdvPath } from '@/lib/prendre-rdv-href';
import { headerNavLinkIsActive, type HeaderNavItem } from '@/lib/header-nav';

type HeaderMobileDrawerProps = {
  open: boolean;
  headerNav: readonly HeaderNavItem[];
  pathname: string;
  onBeforeOpenSearch?: () => void;
  mobileExpanded: Record<string, boolean>;
  onToggleSection: (id: string) => void;
  onClose: () => void;
  onExitComplete?: () => void;
  navIcons: Record<string, LucideIcon>;
  /** Nav desktop débordante : tiroir utilisable dès le breakpoint lg. */
  visibleOnLargeScreens?: boolean;
};

const MOBILE_UTILITY_BTN =
  'flex min-h-11 w-full items-center gap-2.5 rounded-[10px] px-3 py-2.5 text-left text-sm font-medium text-[#0F172A] transition-colors hover:bg-[#F1F5F9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Menu mobile — panneau descendant depuis le haut, focus piégé, Échap via le parent. */
export function HeaderMobileDrawer({
  open,
  headerNav,
  pathname,
  onBeforeOpenSearch,
  mobileExpanded,
  onToggleSection,
  onClose,
  onExitComplete,
  navIcons,
  visibleOnLargeScreens = false,
}: HeaderMobileDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { openSearch } = useSiteSearch();
  const espaceHref = `${LINKS.authConnexion}?portal=apprenant&next=${encodeURIComponent(LINKS.espaceApprenant)}`;
  const contactActive = headerNavLinkIsActive(LINKS.contact, pathname);
  const espaceActive =
    pathname === LINKS.espaceApprenant || pathname.startsWith(`${LINKS.espaceApprenant}/`);
  const visibilityClass = visibleOnLargeScreens ? '' : 'lg:hidden';

  useEffect(() => {
    if (!open) return;
    const node = drawerRef.current;
    if (!node) return;
    closeButtonRef.current?.focus();

    const focusableSelector =
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const focusable = Array.from(node.querySelectorAll<HTMLElement>(focusableSelector)).filter(
        (el) => !el.hasAttribute('disabled') && el.offsetParent !== null,
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    node.addEventListener('keydown', onKeyDown);
    return () => node.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <AnimatePresence onExitComplete={onExitComplete}>
      {open ? (
        <motion.div
          key="header-mobile-root"
          className={`fixed inset-0 z-[100] ${visibilityClass}`}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE }}
        >
          <motion.button
            type="button"
            className={`header-mobile-backdrop ${visibilityClass}`}
            aria-label="Fermer le menu"
            onClick={onClose}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
          <motion.div
            ref={drawerRef}
            id="header-mobile-drawer"
            className={`header-mobile-drawer ${visibilityClass}`}
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navigation"
            initial={prefersReducedMotion ? false : { y: '-100%' }}
            animate={{ y: 0 }}
            exit={prefersReducedMotion ? undefined : { y: '-100%' }}
            transition={{ duration: 0.32, ease: EASE }}
          >
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#E2E8F0] px-4">
              <Link href={SITE.links.home} onClick={onClose} className="flex min-w-0 items-center">
                <Image
                  src={SITE.logo.src}
                  alt={SITE.logo.alt}
                  title={SITE.logo.title}
                  width={SITE.logo.width}
                  height={SITE.logo.height}
                  className={`${SITE_BRAND_LOGO_IMAGE_CLASS} max-h-9 max-w-[10rem]`}
                  quality={IMAGE_QUALITY_DEFAULT}
                  sizes="160px"
                  loading="lazy"
                />
              </Link>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="flex h-11 min-h-11 min-w-11 items-center justify-center rounded-full bg-ofc-grey text-[#0B1220] hover:bg-[#E8E8E8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
                aria-label="Fermer"
              >
                <X size={22} strokeWidth={1.75} />
              </button>
            </div>
            <nav
              className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-4 py-4"
              aria-label="Navigation mobile"
            >
              {headerNav.map((item) => {
                const Icon = navIcons[item.id];
                return (
                  <HeaderMobileNavSection
                    key={item.id}
                    item={item}
                    pathname={pathname}
                    expanded={Boolean(mobileExpanded[item.id])}
                    onToggle={() => onToggleSection(item.id)}
                    onNavigate={onClose}
                    icon={
                      Icon ? (
                        <span className="header-mobile-section__icon" aria-hidden>
                          <Icon size={18} strokeWidth={1.75} />
                        </span>
                      ) : undefined
                    }
                  />
                );
              })}
              <div className="mt-4 border-t border-[#E2E8F0] pt-3">
                <button
                  type="button"
                  className={MOBILE_UTILITY_BTN}
                  onClick={(event) => {
                    onBeforeOpenSearch?.();
                    onClose();
                    openSearch(event.currentTarget);
                  }}
                >
                  <Search
                    className="h-[18px] w-[18px] shrink-0 text-[#377CF3]"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  Rechercher
                </button>
                <a href={`tel:${CONTACT.phone}`} className={MOBILE_UTILITY_BTN} onClick={onClose}>
                  <Phone
                    className="h-[18px] w-[18px] shrink-0 text-[#94A3B8]"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  {CONTACT.phoneDisplay}
                </a>
                <a href={`mailto:${CONTACT.email}`} className={MOBILE_UTILITY_BTN} onClick={onClose}>
                  <Mail
                    className="h-[18px] w-[18px] shrink-0 text-[#94A3B8]"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  <span className="min-w-0 break-all">{CONTACT.email}</span>
                </a>
                <Link
                  href={LINKS.contact}
                  onClick={onClose}
                  className={`${MOBILE_UTILITY_BTN}${contactActive ? ' font-semibold text-[#377CF3]' : ''}`}
                >
                  Contact
                </Link>
                <Link
                  href={espaceHref}
                  onClick={onClose}
                  className={`${MOBILE_UTILITY_BTN}${espaceActive ? ' font-semibold text-[#377CF3]' : ''}`}
                >
                  <LogIn
                    className="h-[18px] w-[18px] shrink-0 text-[#94A3B8]"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  Espace client
                </Link>
              </div>
            </nav>
            <div className="shrink-0 border-t border-[#E2E8F0] bg-white px-4 py-4">
              <p className="mb-3 text-xs font-medium text-[#64748B]">{SITE_FORMATION_MODALITE_ENCART}</p>
              {isPrendreRdvPath(pathname) ? null : (
                <div className="flex flex-col gap-3">
                  <HeaderPrimaryCta
                    origin="header-mobile-drawer"
                    onClick={onClose}
                    className="h-11 w-full max-w-none justify-center text-center text-sm"
                  />
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
