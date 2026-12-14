'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import Image from 'next/image';
import { SITE_BRAND_LOGO_IMAGE_CLASS } from '@/lib/photos';
import { IMAGE_QUALITY_DEFAULT } from '@/lib/image-props';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import {
  Building2,
  Calendar,
  LogIn,
  Menu,
  Search,
  X,
  GraduationCap,
  Layers,
  Wallet,
} from 'lucide-react';
import { SITE } from '@/lib/site';
import { isParcoursMetiersMaquetteRoute } from '@/lib/parcours-metiers-maquette-route';
import { useHeaderNavDesktopHover } from '@/hooks/useHeaderNavDesktopHover';
import { getHeaderNav, headerNavItemHasPanel } from '@/lib/header-nav';
import { HeaderPrimaryCta } from '@/components/nav/HeaderPrimaryCta';
import { useSiteSearch } from '@/components/search/SiteSearchProvider';
import { HeaderDevisLink } from '@/components/nav/HeaderDevisLink';
import { LINKS } from '@/lib/internal-links';
import {
  HeaderNavDropdown,
  HeaderNavSimpleLink,
} from '@/components/nav/HeaderNavDropdown';
import { useSiteHeaderBehavior } from '@/hooks/useSiteHeaderBehavior';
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
  sessions: Calendar,
  financement: Wallet,
  ressources: Layers,
  equipe: Building2,
};

/** Header site unique — rendu depuis `app/layout.tsx` (masqué sur /admin). */
export function Header() {
  const pathname = usePathname();
  const headerNav = getHeaderNav();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>({});
  const [navPath, setNavPath] = useState(pathname);
  const headerRef = useRef<HTMLElement>(null);
  const desktopNavRef = useRef<HTMLElement>(null);
  const { compact, scrollHidden } = useSiteHeaderBehavior(headerRef);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const desktopHover = useHeaderNavDesktopHover(openId, setOpenId);
  const desktopHoverHandlers = desktopHover.enabled ? desktopHover : undefined;
  const { closeSearch, isSearchOpen, openSearch } = useSiteSearch();

  const prepareSearchOpen = () => {
    setMobileOpen(false);
    setOpenId(null);
  };

  if (navPath !== pathname) {
    setNavPath(pathname);
    setMobileOpen(false);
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
    setMobileOpen(true);
  };

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen && isSearchOpen) closeSearch();
  }, [mobileOpen, isSearchOpen, closeSearch]);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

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

  if (
    pathname?.startsWith('/admin') ||
    pathname?.startsWith('/demo/') ||
    pathname?.startsWith('/outils/demo-')
  ) {
    return null;
  }

  const brandLink = (
    <Link
      href={SITE.links.home}
      className="site-header__brand flex min-w-0 shrink-0 items-center"
    >
      <Image
        src={SITE.logo.src}
        alt={SITE.logo.alt}
        title={SITE.logo.title}
        width={SITE.logo.width}
        height={SITE.logo.height}
        className={SITE_BRAND_LOGO_IMAGE_CLASS}
        quality={IMAGE_QUALITY_DEFAULT}
        priority
      />
    </Link>
  );

  const espaceHref = `${LINKS.authConnexion}?portal=apprenant&next=${encodeURIComponent(LINKS.espaceApprenant)}`;
  const contactActive = pathname === LINKS.contact || pathname?.startsWith(`${LINKS.contact}/`);
  const espaceActive =
    pathname === LINKS.espaceApprenant || pathname?.startsWith(`${LINKS.espaceApprenant}/`);

  const mobileMenuButton = (
    <div
      className="site-header__menu-toggle flex shrink-0 items-center gap-2 lg:hidden"
    >
      <HeaderDevisLink />
      <button
        ref={menuButtonRef}
        type="button"
        onClick={() => (mobileOpen ? setMobileOpen(false) : openMobileMenu())}
        className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-[8px] border px-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3] ${
          mobileOpen
            ? 'border-[#081A3D] bg-[#081A3D] text-white'
            : 'border-[#DAE3F0] bg-white text-[#081A3D] hover:border-[#377CF3]/40 hover:bg-[#F5F9FF]'
        }`}
        aria-expanded={mobileOpen}
        aria-controls="header-mobile-drawer"
        aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
      >
        {mobileOpen ? <X size={18} strokeWidth={2} /> : <Menu size={18} strokeWidth={2} />}
        <span>{mobileOpen ? 'Fermer' : 'Menu'}</span>
      </button>
    </div>
  );

  const desktopTools = (
    <div className="site-header__tools-pill">
      <button
        type="button"
        onClick={(event) => {
          prepareSearchOpen();
          openSearch(event.currentTarget);
        }}
        className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl text-[#081A3D]/80 transition-colors hover:bg-white hover:text-[#081A3D] hover:shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
        aria-label="Rechercher"
      >
        <Search className="h-4 w-4" strokeWidth={1.75} aria-hidden />
      </button>
      <Link
        href={LINKS.contact}
        className={`inline-flex min-h-10 items-center rounded-xl px-2.5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]${
          contactActive
            ? ' bg-white font-semibold text-[#155EDD] shadow-sm'
            : ' text-[#081A3D]/80 hover:bg-white hover:text-[#081A3D] hover:shadow-sm'
        }`}
        aria-current={contactActive ? 'page' : undefined}
      >
        Contact
      </Link>
      <Link
        href={espaceHref}
        title="Connexion à l’espace client — plateforme de formation Laure Olivié"
        className={`inline-flex min-h-10 items-center gap-1.5 rounded-xl px-2.5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]${
          espaceActive
            ? ' bg-white font-semibold text-[#155EDD] shadow-sm'
            : ' text-[#081A3D]/80 hover:bg-white hover:text-[#081A3D] hover:shadow-sm'
        }`}
        aria-current={espaceActive ? 'page' : undefined}
      >
        <LogIn className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden />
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
        data-nav-overflow="false"
      >
        <div
          className={`site-header__inner mx-auto flex max-w-[80rem] min-w-0 flex-col gap-0 px-4 py-1.5 sm:px-6 lg:gap-1 lg:px-8 lg:py-2 ${
            parcoursMaquetteHeader ? 'site-header__inner--parcours-maquette' : ''
          }`}
        >
          {parcoursMaquetteHeader ? (
            <div className="site-header__parcours-maquette-row flex min-h-[3.5rem] min-w-0 items-center justify-between gap-3 sm:gap-4 lg:min-h-[3.75rem]">
              {brandLink}
              <div className="site-header__parcours-maquette-nav-slot site-header__nav-slot min-w-0 flex-1 lg:min-h-[2.5rem]">
                <nav
                  ref={desktopNavRef}
                  className="site-header__nav-pill site-header__nav-pill--parcours-maquette hidden min-w-0 lg:flex lg:flex-1 lg:min-w-0"
                  aria-label="Navigation principale"
                  data-header-nav-pill=""
                >
                  {desktopNavItems}
                </nav>
              </div>
              <div className="site-header__desktop-only-actions site-header__actions site-header__actions--parcours-maquette relative z-[55] hidden shrink-0 items-center lg:flex">
                <HeaderPrimaryCta
                  src="header-parcours-maquette"
                  leadingAdornment={<Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden />}
                />
              </div>
              {mobileMenuButton}
            </div>
          ) : (
            <div className="site-header__main-row flex min-h-[2.75rem] min-w-0 items-center gap-2 sm:gap-2.5 lg:min-h-[3rem] lg:gap-2">
              <div className="site-header__brand-group flex min-w-0 shrink-0 items-center gap-2 sm:gap-2.5 lg:gap-2.5">
                {brandLink}
              </div>
              <div className="site-header__nav-slot relative min-w-0 flex-1">
                <nav
                  ref={desktopNavRef}
                  className="site-header__nav-pill hidden min-w-0 lg:flex"
                  aria-label="Navigation principale"
                  data-header-nav-pill=""
                >
                  {desktopNavItems}
                </nav>
              </div>
              <div className="site-header__desktop-only-actions site-header__actions relative z-[55] hidden shrink-0 items-center gap-2.5 lg:flex">
                {desktopTools}
                <HeaderPrimaryCta
                  origin="header-desktop"
                  leadingAdornment={
                    <Calendar className="hidden h-3.5 w-3.5 shrink-0 xl:block" aria-hidden />
                  }
                />
              </div>
              {mobileMenuButton}
            </div>
          )}
        </div>
      </header>

      {mobileOpen ? (
        <HeaderMobileDrawer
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
          onClose={() => {
            setMobileOpen(false);
            menuButtonRef.current?.focus();
          }}
          navIcons={MOBILE_NAV_ICON}
          visibleOnLargeScreens={false}
        />
      ) : null}
    </>
  );
}
