'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import Image from 'next/image';
import { SITE_BRAND_LOGO_IMAGE_CLASS } from '@/lib/photos';
import { IMAGE_QUALITY_DEFAULT } from '@/lib/image-props';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Briefcase,
  Building2,
  Calendar,
  Menu,
  Search,
  X,
  GraduationCap,
  Layers,
  Wallet,
  ClipboardCheck,
} from 'lucide-react';
import { SITE } from '@/lib/site';
import { isParcoursMetiersMaquetteRoute } from '@/lib/parcours-metiers-maquette-route';
import { useHeaderNavDesktopHover } from '@/hooks/useHeaderNavDesktopHover';
import { getHeaderNav, headerNavItemHasPanel } from '@/lib/header-nav';
import { HeaderPrimaryCta } from '@/components/nav/HeaderPrimaryCta';
import { ClientsLogosMarquee } from '@/components/landing/ClientsLogosMarquee';
import { useSiteSearch } from '@/components/search/SiteSearchProvider';
import { LINKS } from '@/lib/internal-links';
import { isPrendreRdvPath } from '@/lib/prendre-rdv-href';
import { shouldShowPublicSiteChrome } from '@/lib/public-site-chrome';
import { shouldShowHeaderTrustLogos } from '@/lib/trust-logos-placement';
import {
  HeaderNavDropdown,
  HeaderNavSimpleLink,
} from '@/components/nav/HeaderNavDropdown';
import { useSiteHeaderBehavior } from '@/hooks/useSiteHeaderBehavior';
import { useHeaderNavMode } from '@/hooks/useHeaderNavMode';
import type { LucideIcon } from 'lucide-react';

const HeaderMobileDrawer = dynamic(
  () =>
    import('@/components/HeaderMobileDrawer').then((mod) => ({
      default: mod.HeaderMobileDrawer,
    })),
  { ssr: false },
);

const MOBILE_NAV_ICON: Record<string, LucideIcon> = {
  formations: GraduationCap,
  metiers: Briefcase,
  entreprises: Wallet,
  financement: Wallet,
  'cas-clients': Briefcase,
  ressources: Layers,
  diagnostic: ClipboardCheck,
  equipe: Building2,
};

/** Header site unique — rendu depuis `app/layout.tsx` (masqué sur /admin). */
export function Header() {
  const pathname = usePathname();
  const headerNav = getHeaderNav();
  const [mobileOpen, setMobileOpen] = useState(false);
  /** Garde le chunk drawer monté le temps de l’animation de sortie (AnimatePresence). */
  const [mobileDrawerMounted, setMobileDrawerMounted] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>({});
  const headerRef = useRef<HTMLElement>(null);
  const desktopNavRef = useRef<HTMLElement>(null);
  const { compact, scrollHidden } = useSiteHeaderBehavior(headerRef);
  const headerNavMode = useHeaderNavMode(headerRef, desktopNavRef, pathname);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const desktopHover = useHeaderNavDesktopHover(openId, setOpenId);
  const desktopHoverHandlers = desktopHover.enabled ? desktopHover : undefined;
  const { closeSearch, isSearchOpen, openSearch, prefetchSearch } = useSiteSearch();

  const prepareSearchOpen = () => {
    setMobileOpen(false);
    setOpenId(null);
  };

  const closeMobileMenu = useCallback(() => {
    setMobileOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  /** Reset nav au changement de route (pattern React : ajuster l’état pendant le rendu). */
  const [navPathname, setNavPathname] = useState(pathname);
  if (pathname !== navPathname) {
    setNavPathname(pathname);
    setMobileOpen(false);
    setMobileDrawerMounted(false);
    setOpenId(null);
    setMobileExpanded({});
  }

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  const closeNav = () => {
    setOpenId(null);
  };

  const openMobileMenu = () => {
    const initial: Record<string, boolean> = {};
    for (const item of headerNav) {
      if (headerNavItemHasPanel(item) && item.isActive?.(pathname)) {
        initial[item.id] = true;
      }
    }
    setMobileExpanded(initial);
    setMobileDrawerMounted(true);
    setMobileOpen(true);
  };

  const drawerOpen = mobileOpen && headerNavMode !== 'desktop';

  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [drawerOpen]);

  useEffect(() => {
    if (mobileOpen && isSearchOpen) closeSearch();
  }, [mobileOpen, isSearchOpen, closeSearch]);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMobileMenu();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen, closeMobileMenu]);

  useEffect(() => {
    if (!openId) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenId(null);
        const button = document.getElementById(`header-nav-btn-${openId}`);
        button?.focus();
      }
    };

    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-header-nav-pill]') || target.closest('[data-header-dropdown]')) {
        return;
      }
      setOpenId(null);
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [openId]);

  const parcoursMaquetteHeader = pathname ? isParcoursMetiersMaquetteRoute(pathname) : false;

  if (!shouldShowPublicSiteChrome(pathname)) {
    return null;
  }

  const brandLink = (
    <Link
      href={SITE.links.home}
      className="site-header__brand flex min-w-0 items-center"
    >
      {/* Affiché ~144–208 px — éviter srcset 2048 px. */}
      <Image
        src={SITE.logo.src}
        alt={SITE.logo.alt}
        title={SITE.logo.title}
        width={SITE.logo.width}
        height={SITE.logo.height}
        className={SITE_BRAND_LOGO_IMAGE_CLASS}
        quality={IMAGE_QUALITY_DEFAULT}
        sizes="208px"
        priority
      />
    </Link>
  );

  const espaceHref = `${LINKS.authConnexion}?portal=apprenant&next=${encodeURIComponent(LINKS.espaceApprenant)}`;
  const contactActive = pathname === LINKS.contact || pathname?.startsWith(`${LINKS.contact}/`);
  const espaceActive =
    pathname === LINKS.espaceApprenant || pathname?.startsWith(`${LINKS.espaceApprenant}/`);

  const calendarIcon = <Calendar className="h-3.5 w-3.5 shrink-0" strokeWidth={2.25} aria-hidden />;
  const hideHeaderRdvCta = isPrendreRdvPath(pathname);

  const mobileMenuButton = (
    <div className="site-header__menu-toggle flex shrink-0 items-center gap-1 sm:gap-2 lg:hidden">
      <button
        type="button"
        onClick={(event) => {
          prepareSearchOpen();
          openSearch(event.currentTarget);
        }}
        onPointerEnter={prefetchSearch}
        onFocus={prefetchSearch}
        className="site-header__search-mobile"
        aria-label="Rechercher sur le site"
      >
        <Search className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden />
      </button>
      {hideHeaderRdvCta ? null : (
        <HeaderPrimaryCta
          src="header-mobile-bar"
          leadingAdornment={calendarIcon}
          className="site-header__rdv-compact"
        />
      )}
      <button
        ref={menuButtonRef}
        type="button"
        onClick={() => (drawerOpen ? closeMobileMenu() : openMobileMenu())}
        className={`site-header__burger${drawerOpen ? ' site-header__burger--open' : ''}`}
        aria-expanded={drawerOpen}
        aria-controls="header-mobile-drawer"
        aria-label={drawerOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
      >
        {drawerOpen ? <X size={18} strokeWidth={2.25} /> : <Menu size={18} strokeWidth={2.25} />}
      </button>
    </div>
  );

  const desktopTools = (
    <div className="site-header__tools flex items-center gap-0.5 xl:gap-1">
      <button
        type="button"
        onClick={(event) => {
          prepareSearchOpen();
          openSearch(event.currentTarget);
        }}
        onPointerEnter={prefetchSearch}
        onFocus={prefetchSearch}
        className="site-header__tool-btn site-header__search-desktop"
        aria-label="Rechercher sur le site"
      >
        <Search className="h-4 w-4" strokeWidth={1.75} aria-hidden />
        <span className="site-header__search-desktop-label">Rechercher</span>
      </button>
      <Link
        href={LINKS.contact}
        className={`site-header__tool-link${contactActive ? ' site-header__tool-link--active' : ''}`}
        aria-current={contactActive ? 'page' : undefined}
      >
        Contact
      </Link>
      <Link
        href={espaceHref}
        title="Connexion à l’espace client — plateforme de formation Laure Olivié"
        className={`site-header__tool-link${espaceActive ? ' site-header__tool-link--active' : ''}`}
        aria-current={espaceActive ? 'page' : undefined}
      >
        <span className="hidden xl:inline">Espace client</span>
        <span className="xl:hidden">Compte</span>
      </Link>
    </div>
  );

  const desktopNavItems = headerNav.map((item) => {
    if (!headerNavItemHasPanel(item)) {
      return <HeaderNavSimpleLink key={item.id} item={item} pathname={pathname} />;
    }
    return (
      <HeaderNavDropdown
        key={item.id}
        item={item}
        pathname={pathname}
        open={openId === item.id}
        onToggle={() => toggleItem(item.id)}
        onNavigate={closeNav}
        onZoneFocusOut={() => {
          if (openId === item.id) setOpenId(null);
        }}
        desktopHover={desktopHoverHandlers}
      />
    );
  });

  return (
    <>
      <header
        ref={headerRef}
        className="site-header"
        data-variant={parcoursMaquetteHeader ? 'parcours-maquette' : undefined}
        data-compact={compact ? 'true' : 'false'}
        data-scroll-hidden={scrollHidden ? 'true' : 'false'}
        data-nav-overflow={headerNavMode === 'compact' ? 'true' : 'false'}
        data-header-mode={headerNavMode ?? undefined}
      >
        <div
          className={`site-header__inner ${
            parcoursMaquetteHeader ? 'site-header__inner--parcours-maquette' : ''
          }`}
        >
          <div className="site-header__main-row flex h-full w-full min-w-0 items-center">
            <div className="site-header__brand-group flex min-w-0 shrink-0 items-center">
              {brandLink}
            </div>

            <div className="site-header__nav-slot relative hidden min-w-0 flex-1 items-center justify-center lg:flex">
              <nav
                ref={desktopNavRef}
                className="site-header__nav hidden min-w-0 items-center justify-center gap-0.5 lg:flex"
                aria-label="Navigation principale"
                data-header-nav-pill=""
              >
                {desktopNavItems}
              </nav>
            </div>

            <div className="site-header__desktop-only-actions site-header__actions relative z-[55] hidden shrink-0 items-center gap-2 lg:flex xl:gap-2.5">
              {desktopTools}
              {hideHeaderRdvCta ? null : (
                <HeaderPrimaryCta origin="header-desktop" leadingAdornment={calendarIcon} />
              )}
            </div>

            {mobileMenuButton}
          </div>
        </div>
        {shouldShowHeaderTrustLogos(pathname) ? (
          <div
            className="site-header__trust"
            style={{ marginTop: 10, marginInline: -12 }}
          >
            <ClientsLogosMarquee placement="header" />
          </div>
        ) : null}
      </header>

      {mobileDrawerMounted ? (
        <HeaderMobileDrawer
          open={drawerOpen}
          headerNav={headerNav}
          pathname={pathname}
          onBeforeOpenSearch={prepareSearchOpen}
          mobileExpanded={mobileExpanded}
          onToggleSection={(id) =>
            setMobileExpanded((current) => {
              const nextOpen = !current[id];
              // Un seul accordéon ouvert à la fois
              return nextOpen ? { [id]: true } : {};
            })
          }
          onClose={closeMobileMenu}
          onExitComplete={() => setMobileDrawerMounted(false)}
          navIcons={MOBILE_NAV_ICON}
          visibleOnLargeScreens={headerNavMode === 'compact'}
        />
      ) : null}
    </>
  );
}
