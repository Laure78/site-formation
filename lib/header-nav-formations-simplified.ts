/**
 * Menu « Formations » — catalogue, niveaux, intra et parcours métiers.
 */
import { buildFormationsIaNiveauHref } from '@/lib/catalogue-filter-url';
import { FORMATIONS_NIVEAUX_IA } from '@/lib/formations-niveaux-ia';
import type { HeaderMegaColumn, HeaderNavLink } from '@/lib/header-nav';
import { buildParcoursNavChildren } from '@/lib/header-nav-parcours';
import { LINKS } from '@/lib/internal-links';
import { isParcoursMetiers2027Visible } from '@/lib/parcours-metiers-2027-visibility';

const FORMATIONS_CATALOGUE_LINKS: readonly HeaderNavLink[] = [
  {
    href: LINKS.formations,
    label: 'Toutes les formations IA BTP',
    title: 'Catalogue des formations IA BTP — présentiel Île-de-France',
  },
  ...FORMATIONS_NIVEAUX_IA.map((def) => ({
    href: buildFormationsIaNiveauHref(def.niveau),
    label: def.labelComplet,
    title: `${def.labelComplet} — formations catalogue`,
  })),
] as const;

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

/** Desktop — catalogue / niveaux, puis intra et parcours (ouvertures distinguées par badge). */
export function buildFormationsIaNavMegaColumns(): readonly HeaderMegaColumn[] {
  const parcours = formationsParcoursLinks();
  return [
    { title: 'Catalogue de formations', links: FORMATIONS_CATALOGUE_LINKS },
    {
      title: 'Intra et parcours métiers',
      links: [...FORMATIONS_MODALITES_LINKS, ...parcours],
    },
  ];
}

/** Mobile — groupes accordéon. */
export function buildFormationsIaMobileNavGroups(): readonly HeaderNavLink[] {
  const parcours = formationsParcoursLinks();
  return [
    {
      href: LINKS.formations,
      label: 'Catalogue de formations',
      title: 'Catalogue des formations IA BTP',
      children: FORMATIONS_CATALOGUE_LINKS,
    },
    {
      href: `${LINKS.formations}#plan-formation-entreprise`,
      label: 'Intra et parcours métiers',
      title: 'Intra-entreprise et parcours métiers',
      children: [...FORMATIONS_MODALITES_LINKS, ...parcours],
    },
  ];
}
