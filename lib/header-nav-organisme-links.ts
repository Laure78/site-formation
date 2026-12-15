/**
 * Sous-menu « Notre organisme » — menu principal du header.
 */
import type { HeaderMegaColumn, HeaderNavLink } from '@/lib/header-nav';
import { LINKS } from '@/lib/internal-links';

const ORGANISME_EXPERTISE_LINKS: readonly HeaderNavLink[] = [
  {
    href: LINKS.formateurs,
    label: 'Nos formateurs',
    title: 'Équipe de formateurs IA BTP — profils et programmes',
    description: 'Laure Olivié et intervenants métier BTP',
  },
  {
    href: LINKS.aPropos,
    label: 'Présentation de l’organisme',
    title: 'Laure Olivié — formatrice et organisme IA BTP',
    description: 'OFC Création d’Entreprise, Qualiopi',
  },
  {
    href: LINKS.retoursFormations,
    label: 'Retours de formation',
    title: 'Interventions, ateliers et références IA BTP',
    description: 'Ateliers, conférences et références',
  },
] as const;

const ORGANISME_QUALITE_LINKS: readonly HeaderNavLink[] = [
  {
    href: LINKS.avisClients,
    label: 'Avis clients',
    title: 'Avis et témoignages — formations IA BTP',
    description: 'Témoignages de professionnels du BTP',
  },
  {
    href: LINKS.indicateursResultats,
    label: 'Indicateurs de résultats',
    title: 'Indicateurs Qualiopi et satisfaction',
    description: 'Satisfaction et résultats Qualiopi',
  },
  {
    href: LINKS.qualiopi,
    label: 'Certification Qualiopi',
    title: 'Certification Qualiopi — organisme de formation Laure Olivié',
    description: 'Certificat n° 520911-2 · Certifopac',
  },
] as const;

export function buildOrganismeNavMegaColumns(): readonly HeaderMegaColumn[] {
  return [
    { title: 'Notre expertise', links: ORGANISME_EXPERTISE_LINKS },
    { title: 'Qualité et références', links: ORGANISME_QUALITE_LINKS },
  ];
}

export function buildOrganismeMobileNavGroups(): readonly HeaderNavLink[] {
  return [
    {
      href: LINKS.aPropos,
      label: 'Notre expertise',
      children: ORGANISME_EXPERTISE_LINKS,
    },
    {
      href: LINKS.aPropos,
      label: 'Qualité et références',
      children: ORGANISME_QUALITE_LINKS,
    },
  ];
}

/** @deprecated Utiliser les builders — conservé pour active state et exports ponctuels. */
export const UTILITY_ORGANISME_NAV_LINKS: readonly HeaderNavLink[] = [
  ...ORGANISME_EXPERTISE_LINKS,
  ...ORGANISME_QUALITE_LINKS,
];

export function utilityOrganismeNavActive(pathname: string): boolean {
  if (pathname === LINKS.formationIaIntraEntrepriseBtp || pathname.startsWith(`${LINKS.formationIaIntraEntrepriseBtp}/`)) {
    return false;
  }
  if (pathname === LINKS.formateurs || pathname.startsWith(`${LINKS.formateurs}/`)) {
    return true;
  }
  return UTILITY_ORGANISME_NAV_LINKS.some((link) => {
    const path = link.href.split('#')[0] || '/';
    return pathname === path || pathname.startsWith(`${path}/`);
  });
}