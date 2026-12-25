/**
 * Menu « Formations » — métiers, usages du catalogue et formats.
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

/** Landings métier — URLs distinctes des fiches catalogue. */
const FORMATIONS_METIER_LINKS: readonly HeaderNavLink[] = [
  {
    href: LINKS.formationConducteurTravaux,
    label: 'Conducteur de travaux',
    title: 'IA conducteur de travaux : usages, prompts et formation',
  },
  {
    href: LINKS.formationChargeAffairesBtp,
    label: "Chargé d'affaires",
    title: "Formation IA chargé d'affaires BTP",
  },
  {
    href: LINKS.formationIaDirigeantPmeBtp,
    label: 'Dirigeant PME BTP',
    title: 'Formation IA dirigeant PME du bâtiment',
  },
  {
    href: LINKS.formationIaRhResponsableFormationBtp,
    label: 'RH et responsable formation',
    title: 'Formation IA pour RH et responsables formation BTP',
  },
  {
    href: LINKS.formationIaAssistanteTravaux,
    label: 'Assistante travaux',
    title: 'Formation IA assistante travaux BTP',
  },
  {
    href: LINKS.guideMaitriseOeuvreIa,
    label: 'Maîtrise d’œuvre — usages IA',
    title: 'Guide des usages IA pour la maîtrise d’œuvre',
  },
];

const FORMATIONS_FORMAT_LINKS: readonly HeaderNavLink[] = [
  {
    href: LINKS.formations,
    label: 'Toutes les formations IA BTP',
    title: 'Catalogue des formations IA BTP — présentiel Île-de-France',
  },
  {
    href: `${LINKS.formations}#catalogue-niveaux`,
    label: 'Comparer les niveaux',
    title: 'Niveaux débutant, avancé et approfondi du catalogue IA BTP',
  },
  {
    href: `${LINKS.formations}#plan-formation-entreprise`,
    label: 'Formations intra-entreprise',
    title: 'Former votre équipe BTP à l’IA — sur site ou en présentiel',
  },
  {
    href: LINKS.formationIaIntraEntrepriseBtp,
    label: 'Intra-entreprise BTP',
    title: 'Formation IA intra-entreprise BTP',
  },
  {
    href: LINKS.datesEtLieux,
    label: 'Dates et lieux',
    title: 'Dates des sessions collectives — présentiel Île-de-France',
  },
  {
    href: LINKS.simulateurCoutFormation,
    label: 'Simulateur de tarif',
    title: 'Estimer le coût d’une formation IA BTP',
  },
  {
    href: LINKS.formationIaBtpIdfZones,
    label: 'Zones d’intervention',
    title: 'Formation IA BTP en Île-de-France et intra sur demande',
  },
] as const;

function formationsParcoursLinks(): readonly HeaderNavLink[] {
  if (!isParcoursMetiers2027Visible()) return [];
  return buildParcoursNavChildren();
}

/** Desktop — métiers, catalogue et formats. */
export function buildFormationsIaNavMegaColumns(
  at: Date = new Date(),
): readonly HeaderMegaColumn[] {
  const parcours = formationsParcoursLinks();
  return [
    {
      title: 'Par métier',
      links: FORMATIONS_METIER_LINKS,
    },
    {
      title: 'Par usage',
      links: buildCatalogueFormationLinks(at),
    },
    {
      title: 'Par format',
      links: [...FORMATIONS_FORMAT_LINKS, ...parcours],
    },
  ];
}

/** Mobile — groupes dépliés (pas de second accordéon). */
export function buildFormationsIaMobileNavGroups(
  at: Date = new Date(),
): readonly HeaderNavLink[] {
  const columns = buildFormationsIaNavMegaColumns(at);
  return columns.map((column) => ({
    href: column.links[0]?.href ?? LINKS.formations,
    label: column.title,
    title: column.title,
    children: column.links,
  }));
}
