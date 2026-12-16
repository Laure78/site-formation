/**
 * Menu « Formations » — fiches catalogue nommées, intra et parcours métiers.
 */
import { getCatalogueFormationsNavLinks } from '@/lib/catalogue-formations-nav';
import type { HeaderMegaColumn, HeaderNavLink } from '@/lib/header-nav';
import { buildParcoursNavChildren } from '@/lib/header-nav-parcours';
import { LINKS } from '@/lib/internal-links';
import { isParcoursMetiers2027Visible } from '@/lib/parcours-metiers-2027-visibility';

function buildCatalogueFormationLinks(at: Date = new Date()): readonly HeaderNavLink[] {
  return getCatalogueFormationsNavLinks(at).map((formation) => ({
    href: formation.href,
    label: formation.label,
    title: formation.label,
  }));
}

function buildFormationsCatalogueColumnLinks(at: Date = new Date()): readonly HeaderNavLink[] {
  return [
    {
      href: LINKS.formations,
      label: 'Toutes les formations IA BTP',
      title: 'Catalogue des formations IA BTP — présentiel Île-de-France',
    },
    ...buildCatalogueFormationLinks(at),
  ];
}

const FORMATIONS_MODALITES_LINKS: readonly HeaderNavLink[] = [
  {
    href: `${LINKS.formations}#plan-formation-entreprise`,
    label: 'Formations intra-entreprise',
    title: 'Former votre équipe BTP à l’IA — sur site ou en présentiel',
  },
] as const;

function formationsParcoursLinks(): readonly HeaderNavLink[] {
  if (!isParcoursMetiers2027Visible()) return [];
  return buildParcoursNavChildren();
}

/** Desktop — fiches catalogue nommées, puis intra et parcours. */
export function buildFormationsIaNavMegaColumns(
  at: Date = new Date(),
): readonly HeaderMegaColumn[] {
  const parcours = formationsParcoursLinks();
  return [
    { title: 'Catalogue de formations', links: buildFormationsCatalogueColumnLinks(at) },
    {
      title: 'Intra et parcours métiers',
      links: [...FORMATIONS_MODALITES_LINKS, ...parcours],
    },
  ];
}

/** Mobile — groupes accordéon. */
export function buildFormationsIaMobileNavGroups(
  at: Date = new Date(),
): readonly HeaderNavLink[] {
  const parcours = formationsParcoursLinks();
  return [
    {
      href: LINKS.formations,
      label: 'Catalogue de formations',
      title: 'Catalogue des formations IA BTP',
      children: buildFormationsCatalogueColumnLinks(at),
    },
    {
      href: `${LINKS.formations}#plan-formation-entreprise`,
      label: 'Intra et parcours métiers',
      title: 'Intra-entreprise et parcours métiers',
      children: [...FORMATIONS_MODALITES_LINKS, ...parcours],
    },
  ];
}
