/**
 * Menu « Formations IA » — catalogue par niveau + modalités (sans fiches individuelles).
 */
import { buildFormationsIaNiveauHref } from '@/lib/catalogue-filter-url';
import { FORMATIONS_NIVEAUX_IA } from '@/lib/formations-niveaux-ia';
import type { HeaderMegaColumn, HeaderNavLink } from '@/lib/header-nav';
import { LINKS } from '@/lib/internal-links';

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
  {
    href: LINKS.datesEtLieux,
    label: 'Calendrier des sessions inter-entreprises',
    title: 'Dates et lieux des sessions inter-entreprises IA BTP',
  },
] as const;

/** Desktop — deux colonnes avec séparateur implicite. */
export function buildFormationsIaNavMegaColumns(): readonly HeaderMegaColumn[] {
  return [
    { title: 'Catalogue de formations', links: FORMATIONS_CATALOGUE_LINKS },
    { title: 'Modalités de formation', links: FORMATIONS_MODALITES_LINKS },
  ];
}

/** Mobile — deux groupes accordéon (`dropdownPanelFormationsDual`). */
export function buildFormationsIaMobileNavGroups(): readonly HeaderNavLink[] {
  return [
    {
      href: LINKS.formations,
      label: 'Catalogue de formations',
      title: 'Catalogue des formations IA BTP',
      children: FORMATIONS_CATALOGUE_LINKS,
    },
    {
      href: LINKS.formations,
      label: 'Modalités de formation',
      title: 'Intra-entreprise et inter-entreprises',
      children: FORMATIONS_MODALITES_LINKS,
    },
  ];
}