/**
 * Sous-menu « Parcours métiers » — dérivé du catalogue 2027 (5 parcours).
 */
import { METIERS_CATALOGUE_2027 } from '@/data/catalogue-2027';
import { parcoursHref } from '@/lib/catalogue-2027/parcours-href';
import type { HeaderNavLink } from '@/lib/header-nav';
import { LINKS } from '@/lib/internal-links';
import { isParcoursMetiers2027Visible } from '@/lib/parcours-metiers-2027-visibility';
import { getParcoursMetiersPublicsComputed } from '@/lib/parcours-metiers-public';

export function buildParcoursNavChildren(): readonly HeaderNavLink[] {
  if (!isParcoursMetiers2027Visible()) return [];
  const parcoursLinks = getParcoursMetiersPublicsComputed().map((parcours) => {
    const metier = METIERS_CATALOGUE_2027.find((m) => m.parcoursId === parcours.id);
    const label =
      parcours.id === 'maitre-oeuvre'
        ? 'Maître d’œuvre / MOEX'
        : (metier?.label ?? parcours.titre);
    return {
      href: parcoursHref(parcours.id),
      label,
      title: `Parcours ${parcours.titre}`,
      badge: parcours.disponibilite === 'ouverture-2027' ? 'Ouverture 2027' : undefined,
    };
  });
  return [
    {
      href: LINKS.parcoursMetiers,
      label: 'Tous les parcours métiers',
      title: 'Hub parcours métiers IA BTP',
    },
    ...parcoursLinks,
  ];
}
