/**
 * Menu « Métiers » — landings existantes, distinctes des fiches catalogue.
 */
import type { HeaderNavLink } from '@/lib/header-nav';
import { LINKS } from '@/lib/internal-links';

export const METIERS_NAV_CHILDREN: readonly HeaderNavLink[] = [
  {
    href: LINKS.formationIaDirigeantPmeBtp,
    label: 'Dirigeants',
    title: 'Formation IA dirigeant PME du bâtiment',
  },
  {
    href: LINKS.formationIaRhResponsableFormationBtp,
    label: 'RH et responsables formation',
    title: 'Formation IA pour RH et responsables formation BTP',
  },
  {
    href: LINKS.formationConducteurTravaux,
    label: 'Conducteurs de travaux',
    title: 'IA conducteur de travaux : usages, prompts et formation',
  },
  {
    href: LINKS.formationChargeAffairesBtp,
    label: "Chargés d'affaires",
    title: "Formation IA chargé d'affaires BTP",
  },
  {
    href: LINKS.guideMaitriseOeuvreIa,
    label: 'Maîtrise d’œuvre et AMO',
    title: 'Guide des usages IA pour la maîtrise d’œuvre',
  },
  {
    href: LINKS.formationIaAssistanceMaitriseOuvrage,
    label: 'AMO bâtiment',
    title: "Formation IA assistance à maîtrise d'ouvrage bâtiment",
  },
  {
    href: LINKS.formationIaAssistanteTravaux,
    label: 'Fonctions support',
    title: 'Formation IA assistante travaux BTP',
  },
] as const;
