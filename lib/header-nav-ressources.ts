/**
 * Sous-menu « Ressources » — guides et outils.
 */
import type { HeaderMegaColumn, HeaderNavLink } from '@/lib/header-nav';
import { LINKS } from '@/lib/internal-links';

const RESSOURCES_GUIDES_LINKS: readonly HeaderNavLink[] = [
  {
    href: LINKS.ressources,
    label: 'Toutes les ressources',
    title: 'Hub ressources IA BTP',
  },
  {
    href: `${LINKS.ressources}#guides-pdf`,
    label: 'Guides pratiques IA BTP',
    title: 'Guides PDF gratuits — conducteur de travaux, MOE, dirigeant…',
  },
  {
    href: LINKS.bibliothequePromptsBtpParMetier,
    label: 'Modèles et prompts BTP',
    title: 'Bibliothèque de prompts IA BTP par métier',
  },
] as const;

const RESSOURCES_OUTILS_LINKS: readonly HeaderNavLink[] = [
  {
    href: `${LINKS.ressources}#bibliotheque-ressources`,
    label: 'Tutoriels et Skills IA',
    title: 'Tutoriels, skills Claude et ChatGPT pour le BTP',
  },
  {
    href: LINKS.diagnostic,
    label: 'Diagnostic IA BTP',
    title: 'Auto-diagnostic — maturité IA de votre entreprise',
  },
  {
    href: LINKS.blog,
    label: 'Articles et actualités',
    title: 'Blog IA et bâtiment — conseils et méthodes',
  },
] as const;

export function buildRessourcesNavMegaColumns(): readonly HeaderMegaColumn[] {
  return [
    { title: 'Guides et documentation', links: RESSOURCES_GUIDES_LINKS },
    { title: 'Outils et mise en pratique', links: RESSOURCES_OUTILS_LINKS },
  ];
}

export function buildRessourcesMobileNavGroups(): readonly HeaderNavLink[] {
  return [
    {
      href: LINKS.ressources,
      label: 'Guides et documentation',
      children: RESSOURCES_GUIDES_LINKS,
    },
    {
      href: LINKS.ressources,
      label: 'Outils et mise en pratique',
      children: RESSOURCES_OUTILS_LINKS,
    },
  ];
}