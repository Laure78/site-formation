/**
 * Sous-menu « Ressources » — guides, tutoriels, modèles, blog, veille AO et diagnostic IA.
 */
import type { HeaderNavLink } from '@/lib/header-nav';
import { LINKS } from '@/lib/internal-links';

/** Entrées du menu déroulant Ressources (ordre d’affichage desktop + mobile). */
export const RESSOURCES_NAV_CHILDREN: readonly HeaderNavLink[] = [
  {
    href: `${LINKS.ressources}#guides-pdf`,
    label: 'Guides et PDF',
    title: 'Guides PDF gratuits — conducteur de travaux, MOE, dirigeant…',
  },
  {
    href: LINKS.guideIaBtp,
    label: 'Guide IA BTP (gratuit)',
    title: 'Guide IA BTP gratuit — 9 cas pratiques et 31 prompts ChatGPT et Claude',
  },
  {
    href: LINKS.ressourcesTutos,
    label: 'Tutoriels et skills',
    title: 'Tutoriels, skills Claude et ChatGPT pour le BTP',
  },
  {
    href: LINKS.bibliothequePromptsBtpParMetier,
    label: 'Modèles et prompts',
    title: 'Bibliothèque de prompts IA BTP par métier',
  },
  {
    href: LINKS.blog,
    label: 'Blog',
    title: 'Articles IA BTP — méthodes et cas d’usage',
  },
  {
    href: LINKS.appelsOffres,
    label: 'Veille des appels d’offres',
    title: 'Veille gratuite — marchés publics travaux et maîtrise d’œuvre',
    featured: true,
    icon: 'search',
  },
  {
    href: LINKS.diagnostic,
    label: 'Diagnostic IA BTP',
    title: 'Auto-diagnostic — maturité IA de votre entreprise',
  },
] as const;

/** Alias stable pour le menu mobile (même liste plate). */
export function buildRessourcesMobileNavGroups(): readonly HeaderNavLink[] {
  return RESSOURCES_NAV_CHILDREN;
}
