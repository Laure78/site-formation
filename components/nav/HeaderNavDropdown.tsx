'use client';

import type { ReactNode } from 'react';
import { useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { HeaderNavDesktopHover } from '@/hooks/useHeaderNavDesktopHover';
import { ChevronDown, LayoutGrid, Search } from 'lucide-react';
import { HeaderNavHref } from '@/components/nav/HeaderNavHref';
import {
  headerNavItemHasPanel,
  headerNavItemIsActive,
  headerNavLinkIsActive,
  headerNavLinkTreeIsActive,
  type HeaderMegaColumn,
  type HeaderNavItem,
  type HeaderNavLink,
} from '@/lib/header-nav';

const VIEWPORT_MARGIN_PX = 16;

function getDropdownPanelWidthPx(
  vw: number,
  opts: {
    formationsGridQuad: boolean;
    formationsPanel: boolean;
    hasMega: boolean;
    formationsGridDual: boolean;
  },
): number {
  const usable = vw - VIEWPORT_MARGIN_PX * 2;
  if (opts.formationsGridQuad) return Math.min(usable, 1024);
  if (opts.formationsPanel && opts.hasMega && opts.formationsGridDual) {
    return Math.min(usable, 704);
  }
  /* L’équipe (méga 2 col. hors panneau Formations) — libellés sur une ligne */
  if (opts.hasMega && opts.formationsGridDual) return Math.min(usable, 640);
  if (opts.formationsPanel && opts.hasMega) return Math.min(usable, 896);
  if (opts.formationsPanel) return Math.min(usable, 448);
  return Math.min(usable, 352);
}

function triggerClass({
  routeActive,
  open,
  simple = false,
}: {
  routeActive: boolean;
  open: boolean;
  simple?: boolean;
}) {
  return [
    'header-nav-trigger',
    simple ? 'header-nav-trigger--simple' : '',
    open ? 'header-nav-trigger--open' : '',
    routeActive && !open ? 'header-nav-trigger--active' : '',
    !routeActive && !open ? 'header-nav-trigger--idle' : '',
  ]
    .filter(Boolean)
    .join(' ');
}

function HeaderNavFormationsByLevel({
  columns,
  pathname,
  onNavigate,
  layout,
  dualColumn = false,
  quadColumn = false,
  hideColumnTitles = false,
}: {
  columns: readonly HeaderMegaColumn[];
  pathname: string;
  onNavigate?: () => void;
  layout: 'columns' | 'stack';
  dualColumn?: boolean;
  quadColumn?: boolean;
  /** Desktop : masque titres / intros de colonnes. Mobile stack conserve les titres. */
  hideColumnTitles?: boolean;
}) {
  const isStack = layout === 'stack';
  const showColumnHead = isStack || !hideColumnTitles;

  return (
    <div
      className={
        isStack
          ? 'header-nav-formations-stack'
          : `header-nav-dropdown-formations-grid${
              quadColumn
                ? ' header-nav-dropdown-formations-grid--quad'
                : dualColumn
                  ? ' header-nav-dropdown-formations-grid--dual'
                  : ''
            }`
      }
    >
      {columns.map((column) => (
        <div
          key={column.title}
          className={`header-nav-dropdown-formations-col min-w-0${
            quadColumn ? ' header-nav-dropdown-formations-col--quad' : ''
          }`}
        >
          {showColumnHead ? (
            <div
              className={
                isStack
                  ? undefined
                  : 'header-nav-dropdown-formations-col__head'
              }
            >
              <p
                className={`header-nav-dropdown-formations-level ${
                  isStack ? 'header-nav-dropdown-formations-level--stack' : ''
                }`}
              >
                {column.title}
              </p>
              {column.intro && !hideColumnTitles ? (
                <p
                  className={`text-xs leading-snug text-slate-500 ${
                    isStack ? 'px-3 pb-1' : 'header-nav-dropdown-formations-intro'
                  }`}
                >
                  {column.intro}
                </p>
              ) : null}
            </div>
          ) : null}
          <ul className={isStack ? 'mt-1 space-y-0' : 'header-nav-dropdown-formations-links'}>
            {column.links.map((link) => {
              const active = headerNavLinkIsActive(link.href, pathname);
              return (
                <li key={`${link.href}-${link.label}`}>
                  <Link
                    href={link.href}
                    title={link.title}
                    onClick={onNavigate}
                    className={
                      isStack
                        ? `header-mobile-submenu-link header-mobile-submenu-link--nested ${
                            active
                              ? 'header-mobile-submenu-link--active'
                              : 'header-mobile-submenu-link--idle'
                          }`
                        : `header-nav-dropdown-link header-nav-dropdown-link--formation ${
                            active ? 'header-nav-dropdown-link--active' : ''
                          }`
                    }
                  >
                    <span
                      className={
                        isStack
                          ? 'header-mobile-submenu-link__label'
                          : 'header-nav-dropdown-link__label'
                      }
                    >
                      {link.label}
                    </span>
                    {link.badge ? (
                      <span
                        className={
                          isStack
                            ? 'header-mobile-submenu-link__badge'
                            : 'header-nav-dropdown-link__badge'
                        }
                      >
                        {link.badge}
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
          {column.footer ? (
            <HeaderNavFormationsFooter
              footer={column.footer}
              onNavigate={onNavigate}
              className={
                isStack ? 'px-1' : quadColumn ? 'header-nav-dropdown-formations-col__footer' : ''
              }
            />
          ) : null}
        </div>
      ))}
    </div>
  );
}

function HeaderNavFormationsFooter({
  footer,
  onNavigate,
  className = '',
}: {
  footer: HeaderNavLink;
  onNavigate?: () => void;
  className?: string;
}) {
  return (
    <div className={`mt-2 border-t border-slate-100 px-2 pt-2 ${className}`}>
      <Link href={footer.href} onClick={onNavigate} className="header-nav-dropdown-footer">
        {footer.label}
        <span aria-hidden className="text-base leading-none">
          →
        </span>
      </Link>
    </div>
  );
}

function HeaderNavLinkIcon({ icon }: { icon?: HeaderNavLink['icon'] }) {
  if (icon === 'search') {
    return (
      <span className="header-nav-dropdown-link__icon" aria-hidden>
        <Search size={16} strokeWidth={2.25} />
      </span>
    );
  }
  if (icon === 'apps') {
    return (
      <span className="header-nav-dropdown-link__icon" aria-hidden>
        <LayoutGrid size={16} strokeWidth={2.25} />
      </span>
    );
  }
  return null;
}

function HeaderNavLinkLabel({ child }: { child: HeaderNavLink }) {
  return (
    <span className="header-nav-dropdown-link__label">
      {child.label}
      {child.description ? (
        <span className="mt-0.5 block text-xs font-normal leading-snug text-[#42526B]">
          {child.description}
        </span>
      ) : null}
    </span>
  );
}

function HeaderNavDropdownLinks({
  links,
  pathname,
  onNavigate,
  nested = false,
}: {
  links: readonly HeaderNavLink[];
  pathname: string;
  onNavigate?: () => void;
  nested?: boolean;
}) {
  return (
    <>
      {links.map((child) => {
        const childActive = headerNavLinkTreeIsActive(child, pathname);
        const hasNested = Boolean(child.children?.length);
        const featured = Boolean(child.featured);
        return (
          <li key={`${child.href}-${child.label}`}>
            <HeaderNavHref
              href={child.href}
              title={child.title}
              onClick={onNavigate}
              toolId={child.demoToolId}
              className={`header-nav-dropdown-link ${
                nested ? 'header-nav-dropdown-link--nested' : ''
              } ${hasNested ? 'header-nav-dropdown-link--group' : ''} ${
                featured ? 'header-nav-dropdown-link--featured' : ''
              } ${childActive ? 'header-nav-dropdown-link--active' : ''}`}
            >
              <HeaderNavLinkIcon icon={child.icon} />
              <HeaderNavLinkLabel child={child} />
              {child.badge ? (
                <span className="header-nav-dropdown-link__badge">{child.badge}</span>
              ) : null}
            </HeaderNavHref>
            {hasNested ? (
              <ul className="header-nav-dropdown-nested">
                <HeaderNavDropdownLinks
                  links={child.children!}
                  pathname={pathname}
                  onNavigate={onNavigate}
                  nested
                />
              </ul>
            ) : null}
          </li>
        );
      })}
    </>
  );
}

function HeaderMobileNavLinks({
  links,
  pathname,
  onNavigate,
  nested = false,
}: {
  links: readonly HeaderNavLink[];
  pathname: string;
  onNavigate: () => void;
  nested?: boolean;
}) {
  return (
    <>
      {links.map((child) => {
        const childActive = headerNavLinkTreeIsActive(child, pathname);
        const hasNested = Boolean(child.children?.length);
        const featured = Boolean(child.featured);
        return (
          <li key={`${child.href}-${child.label}`}>
            <HeaderNavHref
              href={child.href}
              title={child.title}
              onClick={onNavigate}
              toolId={child.demoToolId}
              className={`header-mobile-submenu-link ${
                nested ? 'header-mobile-submenu-link--nested' : ''
              } ${
                hasNested && !nested
                  ? 'header-mobile-submenu-link--formations-level font-semibold text-slate-900'
                  : hasNested
                    ? 'font-medium text-slate-800'
                    : ''
              } ${featured ? 'header-mobile-submenu-link--featured' : ''} ${
                childActive
                  ? 'header-mobile-submenu-link--active'
                  : 'header-mobile-submenu-link--idle'
              }`}
            >
              <HeaderNavLinkIcon icon={child.icon} />
              <span className="header-mobile-submenu-link__label">
                {child.label}
                {child.description ? (
                  <span className="mt-0.5 block text-xs font-normal leading-snug text-[#42526B]">
                    {child.description}
                  </span>
                ) : null}
              </span>
              {child.badge ? (
                <span className="header-mobile-submenu-link__badge">{child.badge}</span>
              ) : null}
            </HeaderNavHref>
            {hasNested ? (
              <ul className="header-mobile-submenu-nested">
                <HeaderMobileNavLinks
                  links={child.children!}
                  pathname={pathname}
                  onNavigate={onNavigate}
                  nested
                />
              </ul>
            ) : null}
          </li>
        );
      })}
    </>
  );
}

export function HeaderNavDropdown({
  item,
  pathname,
  open,
  onToggle,
  onNavigate,
  onZoneFocusOut,
  desktopHover,
}: {
  item: HeaderNavItem;
  pathname: string;
  open: boolean;
  onToggle: () => void;
  onNavigate?: () => void;
  /** Fermeture quand le focus quitte la rubrique et son panneau (clavier). */
  onZoneFocusOut?: () => void;
  /** Survol desktop — ouverture au pointer enter (appareils fine pointer uniquement). */
  desktopHover?: Pick<HeaderNavDesktopHover, 'onZoneEnter' | 'onZoneLeave'>;
}) {
  const zoneRef = useRef<HTMLDivElement>(null);
  const panelId = `header-nav-panel-${item.id}`;
  const buttonId = `header-nav-btn-${item.id}`;
  const routeActive = headerNavItemIsActive(item, pathname);
  const children = item.children ?? [];
  const megaColumns = item.megaColumns ?? [];
  const megaQuickLinks = item.megaQuickLinks ?? [];
  const hasMega = megaColumns.length > 0;
  const alignEnd = item.dropdownAlign === 'end';
  const hideHeading = Boolean(item.hideDropdownHeading);
  const hideMegaColumnTitles = Boolean(item.hideMegaColumnTitles);
  const formationsPanel = Boolean(item.dropdownPanelFormations);
  const formationsDual = Boolean(item.dropdownPanelFormationsDual);
  const formationsMegaColumnCount = hasMega ? megaColumns.length : 0;
  const formationsGridQuad = formationsPanel && formationsMegaColumnCount >= 4;
  const formationsGridDual =
    formationsDual && formationsMegaColumnCount === 2 && !formationsGridQuad;
  const panelOpen = open && (children.length > 0 || hasMega);

  const [panelFixedStyle, setPanelFixedStyle] = useState<{
    top: number;
    left: number;
    width: number;
  } | null>(null);

  useLayoutEffect(() => {
    if (!panelOpen) return;

    const update = () => {
      const zone = zoneRef.current;
      if (!zone) return;
      const rect = zone.getBoundingClientRect();
      const vw = window.innerWidth;
      const widthPx = getDropdownPanelWidthPx(vw, {
        formationsGridQuad,
        formationsPanel,
        hasMega,
        formationsGridDual,
      });
      let left = alignEnd ? rect.right - widthPx : rect.left;
      if (formationsGridQuad) {
        left = (vw - widthPx) / 2;
      }
      left = Math.min(
        Math.max(VIEWPORT_MARGIN_PX, left),
        vw - VIEWPORT_MARGIN_PX - widthPx,
      );
      const headerBottom =
        zone.closest('.site-header')?.getBoundingClientRect().bottom ?? rect.bottom;
      const top = Math.max(rect.bottom, headerBottom);
      setPanelFixedStyle({ top, left, width: widthPx });
    };

    update();

    window.addEventListener('scroll', update, { capture: true, passive: true });
    window.addEventListener('resize', update);

    return () => {
      window.removeEventListener('scroll', update, { capture: true });
      window.removeEventListener('resize', update);
    };
  }, [
    panelOpen,
    alignEnd,
    formationsGridQuad,
    formationsGridDual,
    formationsPanel,
    hasMega,
    open,
    item.id,
  ]);

  const submenuAriaLabel = open
    ? `Fermer le sous-menu ${item.label}`
    : `Sous-menu ${item.label}`;

  const handleZoneFocusOut = (event: React.FocusEvent<HTMLDivElement>) => {
    const next = event.relatedTarget as Node | null;
    if (next && event.currentTarget.contains(next)) return;
    if (open) onZoneFocusOut?.();
  };

  return (
    <div
      ref={zoneRef}
      className="relative flex w-full min-w-0 shrink-0 items-center justify-center lg:w-auto lg:max-w-none lg:flex-none"
      data-header-nav-zone={item.id}
      onPointerEnter={() => desktopHover?.onZoneEnter(item.id)}
      onPointerLeave={() => desktopHover?.onZoneLeave(item.id)}
      onBlur={handleZoneFocusOut}
    >
      <div className={`${triggerClass({ routeActive, open })} w-full lg:w-auto`}>
        {/* Libellé → page hub ; chevron → sous-menu (évite d’ouvrir le menu quand on veut la page). */}
        <Link
          href={item.href}
          aria-current={routeActive ? 'page' : undefined}
          onClick={onNavigate}
          className="header-nav-trigger__link"
        >
          {item.label}
        </Link>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-haspopup="true"
          aria-controls={panelId}
          aria-label={submenuAriaLabel}
          className="header-nav-trigger__toggle"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            onToggle();
          }}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              onToggle();
            }
          }}
        >
          <ChevronDown
            size={14}
            strokeWidth={2}
            className={`shrink-0 opacity-60 transition-transform duration-150 motion-reduce:transition-none ${
              open ? 'rotate-180 opacity-100' : ''
            }`}
            aria-hidden
          />
        </button>
      </div>
      {panelOpen && panelFixedStyle ? (
        <div
          id={panelId}
          data-header-dropdown=""
          className="header-nav-dropdown-panel fixed z-[60]"
          style={{
            top: `${panelFixedStyle.top + 6}px`,
            left: `${panelFixedStyle.left}px`,
            width: `${panelFixedStyle.width}px`,
          }}
          onPointerEnter={() => desktopHover?.onZoneEnter(item.id)}
          onPointerLeave={() => desktopHover?.onZoneLeave(item.id)}
        >
          <div
            className="pointer-events-none absolute inset-x-0 -top-2 h-3"
            aria-hidden
          />
          <div
            className={`header-nav-dropdown-menu ${
              hideHeading ? 'header-nav-dropdown-menu--compact py-2' : ''
            } ${formationsPanel ? 'header-nav-dropdown-menu--formations' : ''} ${
              formationsPanel && hasMega ? 'header-nav-dropdown-menu--formations-mega' : ''
            } ${formationsGridDual ? 'header-nav-dropdown-menu--dual' : ''} ${
              hideMegaColumnTitles ? 'header-nav-dropdown-menu--no-col-titles' : ''
            } max-h-[min(70vh,32rem)] overflow-y-auto overscroll-contain`}
            aria-labelledby={buttonId}
          >
            {hideHeading ? null : (
              <p className="header-nav-dropdown-heading">{item.label}</p>
            )}
            {megaQuickLinks.length > 0 ? (
              <div className="mb-2 space-y-1 px-2">
                {megaQuickLinks.map((link) => (
                  <Link
                    key={`${link.href}-${link.label}`}
                    href={link.href}
                    title={link.title}
                    onClick={onNavigate}
                    className="header-nav-dropdown-footer"
                  >
                    {link.label}
                    <span aria-hidden className="text-base leading-none">
                      →
                    </span>
                  </Link>
                ))}
              </div>
            ) : null}
            {hasMega ? (
              <HeaderNavFormationsByLevel
                columns={megaColumns}
                pathname={pathname}
                onNavigate={onNavigate}
                layout="columns"
                dualColumn={formationsGridDual}
                quadColumn={formationsGridQuad}
                hideColumnTitles={hideMegaColumnTitles}
              />
            ) : (
              <ul>
                <HeaderNavDropdownLinks
                  links={children}
                  pathname={pathname}
                  onNavigate={onNavigate}
                />
              </ul>
            )}
            {item.footer ? (
              <HeaderNavFormationsFooter footer={item.footer} onNavigate={onNavigate} />
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function HeaderNavSimpleLink({
  item,
  pathname,
  icon,
}: {
  item: HeaderNavItem;
  pathname: string;
  icon?: ReactNode;
}) {
  const routeActive = headerNavItemIsActive(item, pathname);
  return (
    <div
      className={`${triggerClass({ routeActive, open: false, simple: true })} w-full min-w-0 shrink-0 lg:w-auto lg:flex-none`}
    >
      <Link
        href={item.href}
        aria-current={routeActive ? 'page' : undefined}
        className="header-nav-trigger__link"
      >
        {icon}
        <span className="min-w-0">{item.label}</span>
        {item.badge ? (
          <span className="header-nav-trigger__badge">{item.badge}</span>
        ) : null}
      </Link>
    </div>
  );
}

function HeaderMobileFormationsDualGroups({
  groups,
  pathname,
  onNavigate,
}: {
  groups: readonly HeaderNavLink[];
  pathname: string;
  onNavigate: () => void;
}) {
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  return (
    <ul className="space-y-1">
      {groups.map((group) => {
        const groupKey = group.label;
        const isOpen = openGroup === groupKey;
        const panelId = `header-mobile-formations-group-${groupKey.replace(/\s+/g, '-')}`;
        return (
          <li key={groupKey} className="rounded-[12px] border border-[#E2E8F0] bg-[#F8FAFC]">
            <button
              type="button"
              className="flex min-h-11 w-full items-center justify-between gap-2 px-3 py-2.5 text-left"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenGroup(isOpen ? null : groupKey)}
            >
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-[#0F172A]">{group.label}</span>
                {group.description ? (
                  <span className="mt-0.5 block text-xs font-normal text-[#64748B]">
                    {group.description}
                  </span>
                ) : null}
              </span>
              <ChevronDown
                size={16}
                strokeWidth={2}
                className={`shrink-0 text-[#94A3B8] transition-transform duration-150 motion-reduce:transition-none ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden
              />
            </button>
            {isOpen && group.children?.length ? (
              <ul id={panelId} className="border-t border-[#E2E8F0] px-1 pb-2 pt-1">
                <HeaderMobileNavLinks
                  links={group.children}
                  pathname={pathname}
                  onNavigate={onNavigate}
                  nested
                />
              </ul>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

export function HeaderMobileNavSection({
  item,
  pathname,
  expanded,
  onToggle,
  onNavigate,
  icon,
}: {
  item: HeaderNavItem;
  pathname: string;
  expanded: boolean;
  onToggle: () => void;
  onNavigate: () => void;
  icon?: ReactNode;
}) {
  const panelId = `header-mobile-panel-${item.id}`;
  const buttonId = `header-mobile-btn-${item.id}`;
  const itemActive = headerNavItemIsActive(item, pathname);
  const children = item.children ?? [];
  const megaColumns = item.megaColumns ?? [];
  const megaQuickLinks = item.megaQuickLinks ?? [];
  const formationsDual = Boolean(item.dropdownPanelFormationsDual);
  const dualGroups =
    formationsDual &&
    children.length > 0 &&
    children.some((group) => Boolean(group.children?.length));
  const hasFormationsMega =
    Boolean(item.dropdownPanelFormations) && megaColumns.length > 0 && !formationsDual;
  const hasMenu = headerNavItemHasPanel(item);
  const formationsPanel = Boolean(item.dropdownPanelFormations);

  return (
    <div
      className={`header-mobile-section mb-2 ${itemActive ? 'header-mobile-section--active' : ''}`}
    >
      <div className="header-mobile-section__head">
        {hasMenu ? (
          <div className="flex min-h-11 w-full items-stretch">
            <Link
              href={item.href}
              aria-current={itemActive ? 'page' : undefined}
              onClick={onNavigate}
              className={`header-mobile-section__link min-w-0 flex-1 ${
                itemActive ? 'font-semibold text-[#377CF3]' : 'font-medium text-[#0F172A]'
              }`}
            >
              {icon}
              <span className="flex-1 text-left">{item.label}</span>
            </Link>
            <button
              id={buttonId}
              type="button"
              onClick={onToggle}
              aria-expanded={expanded}
              aria-controls={panelId}
              aria-haspopup="true"
              aria-label={
                expanded ? `Fermer le menu ${item.label}` : `Ouvrir le menu ${item.label}`
              }
              className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-[10px] text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
            >
              <ChevronDown
                size={16}
                strokeWidth={2}
                className={`shrink-0 transition-transform duration-150 motion-reduce:transition-none ${
                  expanded ? 'rotate-180' : ''
                }`}
                aria-hidden
              />
            </button>
          </div>
        ) : (
          <Link
            href={item.href}
            aria-current={itemActive ? 'page' : undefined}
            onClick={onNavigate}
            className={`header-mobile-section__link ${
              itemActive ? 'font-semibold text-[#377CF3]' : 'font-medium text-[#0F172A]'
            }`}
          >
            {icon}
            <span className="min-w-0 flex-1">{item.label}</span>
            {item.badge ? (
              <span className="header-mobile-submenu-link__badge">{item.badge}</span>
            ) : null}
          </Link>
        )}
      </div>
      {hasMenu && expanded ? (
        <div
          id={panelId}
          className={`header-mobile-submenu${
            formationsPanel ? ' header-mobile-submenu--formations' : ''
          }${hasFormationsMega ? ' header-mobile-submenu--formations-flat max-h-[min(70vh,28rem)] overflow-y-auto overscroll-contain' : ''}`}
          aria-labelledby={buttonId}
        >
          {dualGroups ? (
            <HeaderMobileFormationsDualGroups
              groups={children}
              pathname={pathname}
              onNavigate={onNavigate}
            />
          ) : hasFormationsMega ? (
            <>
              {megaQuickLinks.length > 0 ? (
                <div className="mb-2 px-1">
                  {megaQuickLinks.map((link) => (
                    <Link
                      key={`${link.href}-${link.label}`}
                      href={link.href}
                      title={link.title}
                      onClick={onNavigate}
                      className="header-nav-dropdown-footer"
                    >
                      {link.label}
                      <span aria-hidden className="text-base leading-none">
                        →
                      </span>
                    </Link>
                  ))}
                </div>
              ) : null}
              <HeaderNavFormationsByLevel
                columns={megaColumns}
                pathname={pathname}
                onNavigate={onNavigate}
                layout="stack"
              />
              {item.footer ? (
                <HeaderNavFormationsFooter footer={item.footer} onNavigate={onNavigate} />
              ) : null}
            </>
          ) : children.length > 0 ? (
            <ul>
              <HeaderMobileNavLinks links={children} pathname={pathname} onNavigate={onNavigate} />
              {item.footer ? (
                <li className="mt-1 border-t border-slate-100 pt-1">
                  <HeaderNavFormationsFooter footer={item.footer} onNavigate={onNavigate} />
                </li>
              ) : null}
            </ul>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
