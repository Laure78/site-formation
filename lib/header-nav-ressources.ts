/**
 * Sous-menu « Ressources » — guides métiers, bibliothèques et veille.
 */
import type { HeaderMegaColumn, HeaderNavLink } from '@/lib/header-nav';
import { LINKS } from '@/lib/internal-links';

/** Guides prioritaires + accès à la bibliothèque complète. */
export const RESSOURCES_GUIDE_NAV_LINKS: readonly HeaderNavLink[] = [
  {
    href: LINKS.guideConducteurTravauxIaBtp,
    label: 'Conducteur de travaux',
    title: 'Guide IA conducteur de travaux — skills Claude et tutoriels chantier',
  },
  {
    href: LINKS.guideMaitriseOeuvreIa,
    label: 'Maître d’œuvre',
    title: 'Guide maîtrise d’œuvre × IA — 12 missions classées IA, mixte ou humain',
  },
  {
    href: LINKS.guideRepondreAoBtpOfc2026,
    label: 'Appels d’offres',
    title: 'Répondre à un appel d’offres BTP avec l’IA — méthode en 5 étapes',
  },
  {
    href: LINKS.guideChatgptBtpConducteur,
    label: 'ChatGPT BTP',
    title: 'Le guide ChatGPT BTP — V9, 24 pages, prompts chantier',
  },
  {
    href: LINKS.guideClaudeBtpConducteur,
    label: 'Claude BTP',
    title: 'Le guide Claude BTP — V9, 25 pages, CR, CCTP et skills',
  },
  {
    href: LINKS.guideIaBtp,
    label: 'Guide IA BTP',
    title: 'Guide IA BTP gratuit — 9 cas pratiques et 31 prompts ChatGPT et Claude',
  },
  {
    href: LINKS.ressourcesGuidesMetiers,
    label: 'Tous les guides métier',
    title: 'Guides PDF et outils — section Tous les guides et outils',
  },
] as const;

/** Bibliothèques, contenus et outils transverses. */
export const RESSOURCES_OUTILS_NAV_LINKS: readonly HeaderNavLink[] = [
  {
    href: LINKS.bibliothequePromptsBtpParMetier,
    label: 'Prompts par métier',
    title: 'Bibliothèque de prompts IA BTP par métier',
  },
  {
    href: LINKS.bibliothequeSkills,
    label: 'Skills ChatGPT et Claude',
    title: 'Bibliothèque de skills IA pour le BTP',
  },
  {
    href: LINKS.ressourcesTutos,
    label: 'Tutoriels',
    title: 'Tutoriels IA BTP pas à pas',
  },
  {
    href: LINKS.outilsIaBtp,
    label: 'Outils',
    title: 'Outils interactifs IA BTP',
  },
  {
    href: LINKS.charteIaBtp,
    label: 'Charte IA',
    title: 'Charte IA BTP — usages maîtrisés et validation humaine',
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
  },
  {
    href: LINKS.diagnostic,
    label: 'Diagnostic IA BTP',
    title: 'Auto-diagnostic — maturité IA de votre entreprise',
  },
] as const;

export const RESSOURCES_NAV_FOOTER: HeaderNavLink = {
  href: LINKS.ressources,
  label: 'Toutes les ressources',
  title: 'Guides, tutoriels, prompts et modèles IA BTP gratuits',
};

/** Liste plate — exports, audits et état actif. */
export const RESSOURCES_NAV_CHILDREN: readonly HeaderNavLink[] = [
  ...RESSOURCES_GUIDE_NAV_LINKS,
  ...RESSOURCES_OUTILS_NAV_LINKS,
];

/** Desktop — deux colonnes. */
export function buildRessourcesNavMegaColumns(): readonly HeaderMegaColumn[] {
  return [
    { title: 'Guides', links: RESSOURCES_GUIDE_NAV_LINKS },
    { title: 'Bibliothèques', links: RESSOURCES_OUTILS_NAV_LINKS },
  ];
}

/** Mobile — groupes repliables. */
export function buildRessourcesMobileNavGroups(): readonly HeaderNavLink[] {
  return [
    {
      href: LINKS.ressources,
      label: 'Guides',
      description: 'Conducteur de travaux, MOE, appels d’offres',
      children: RESSOURCES_GUIDE_NAV_LINKS,
    },
    {
      href: LINKS.bibliothequePromptsBtpParMetier,
      label: 'Bibliothèques',
      description: 'Prompts, skills, tutoriels et veille',
      children: RESSOURCES_OUTILS_NAV_LINKS,
    },
  ];
}
