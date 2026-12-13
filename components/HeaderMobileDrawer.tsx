'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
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
import { headerNavLinkIsActive, type HeaderNavItem } from '@/lib/header-nav';
type HeaderMobileDrawerProps = {
  headerNav: readonly HeaderNavItem[];
  pathname: string;
  onBeforeOpenSearch?: () => void;
  mobileExpanded: Record<string, boolean>;
  onToggleSection: (id: string) => void;
  onClose: () => void;
  navIcons: Record<string, LucideIcon>;
  /** Nav desktop débordante : tiroir utilisable dès le breakpoint lg. */
  visibleOnLargeScreens?: boolean;
};

const MOBILE_UTILITY_BTN =
  'flex min-h-11 w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]';

/** Menu mobile — chunk séparé, chargé à la première ouverture. */
export function HeaderMobileDrawer({
  headerNav,
  pathname,
  onBeforeOpenSearch,
  mobileExpanded,
  onToggleSection,
  onClose,
  navIcons,
  visibleOnLargeScreens = false,
}: HeaderMobileDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const { openSearch } = useSiteSearch();
  const espaceHref = `${LINKS.authConnexion}?portal=apprenant&next=${encodeURIComponent(LINKS.espaceApprenant)}`;
  const contactActive = headerNavLinkIsActive(LINKS.contact, pathname);
  const espaceActive =
    pathname === LINKS.espaceApprenant || pathname.startsWith(`${LINKS.espaceApprenant}/`);

  useEffect(() => {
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
  }, []);

  return (
    <>
      <button
        type="button"
        className={`header-mobile-backdrop ${visibleOnLargeScreens ? '' : 'lg:hidden'}`}
        aria-label="Fermer le menu"
        onClick={onClose}
      />
      <div
        ref={drawerRef}
        id="header-mobile-drawer"
        className={`header-mobile-drawer ${visibleOnLargeScreens ? '' : 'lg:hidden'}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navigation"
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-100 px-4">
          <Link href={SITE.links.home} onClick={onClose} className="flex min-w-0 items-center">
            <Image
              src={SITE.logo.src}
              alt={SITE.logo.alt}
              title={SITE.logo.title}
              width={SITE.logo.width}
              height={SITE.logo.height}
              className={`${SITE_BRAND_LOGO_IMAGE_CLASS} max-h-9 max-w-[10rem]`}
              quality={IMAGE_QUALITY_DEFAULT}
              loading="lazy"
            />
          </Link>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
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
            const itemActive = item.isActive?.(pathname) || pathname === item.href;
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
                    <Icon
                      size={18}
                      strokeWidth={1.75}
                      className={itemActive ? 'text-[#377CF3]' : 'text-slate-400'}
                    />
                  ) : undefined
                }
              />
            );
          })}
          <div className="mt-4 border-t border-slate-100 pt-3">
            <button
              type="button"
              className={MOBILE_UTILITY_BTN}
              onClick={(event) => {
                onBeforeOpenSearch?.();
                onClose();
                openSearch(event.currentTarget);
              }}
            >
              <Search className="h-[18px] w-[18px] shrink-0 text-[#377CF3]" strokeWidth={1.75} aria-hidden />
              Rechercher
            </button>
            <a href={`tel:${CONTACT.phone}`} className={MOBILE_UTILITY_BTN} onClick={onClose}>
              <Phone className="h-[18px] w-[18px] shrink-0 text-slate-400" strokeWidth={1.75} aria-hidden />
              {CONTACT.phoneDisplay}
            </a>
            <a href={`mailto:${CONTACT.email}`} className={MOBILE_UTILITY_BTN} onClick={onClose}>
              <Mail className="h-[18px] w-[18px] shrink-0 text-slate-400" strokeWidth={1.75} aria-hidden />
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
              <LogIn className="h-[18px] w-[18px] shrink-0 text-slate-400" strokeWidth={1.75} aria-hidden />
              Espace client
            </Link>
          </div>
        </nav>
        <div className="shrink-0 border-t border-slate-200 bg-white px-4 py-4">
          <p className="mb-3 text-xs font-medium text-slate-500">{SITE_FORMATION_MODALITE_ENCART}</p>
          <div className="flex flex-col gap-3">
            <HeaderPrimaryCta
              origin="header-mobile-drawer"
              onClick={onClose}
              className="h-11 w-full max-w-none justify-center text-center text-sm"
            />
          </div>
        </div>
      </div>
    </>
  );
}
