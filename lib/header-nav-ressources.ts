/**
 * Sous-menu « Ressources » — guides, prompts, skills, tutoriels, blog, outils et charte IA.
 */
import type { HeaderNavLink } from '@/lib/header-nav';
import {
  APPLICATIONS_METIER_BTP,
  APPLICATIONS_METIER_BTP_HUB,
} from '@/lib/applications-metier-btp';
import { LINKS } from '@/lib/internal-links';

/** Entrées du menu déroulant Ressources (ordre d’affichage desktop + mobile). */
export const RESSOURCES_NAV_CHILDREN: readonly HeaderNavLink[] = [
  {
    href: LINKS.guideConducteurTravauxIaBtp,
    label: 'Le guide du conducteur de travaux',
    title: 'Guide IA conducteur de travaux — skills Claude et tutoriels chantier',
  },
  {
    href: LINKS.guideMaitriseOeuvreIa,
    label: 'Le guide du maître d’œuvre',
    title: 'Guide maîtrise d’œuvre × IA — 12 missions classées IA, mixte ou humain',
  },
  {
    href: LINKS.guideChatgptBtpConducteur,
    label: 'Le guide ChatGPT BTP',
    title: 'Le guide ChatGPT BTP — V9, 24 pages, prompts chantier',
  },
  {
    href: LINKS.guideClaudeBtpConducteur,
    label: 'Le guide Claude BTP',
    title: 'Le guide Claude BTP — V9, 25 pages, CR, CCTP et skills',
  },
  {
    href: LINKS.ressourcesGuidesMetiers,
    label: 'Guides métier',
    title: 'Guides PDF et outils — section Tous les guides et outils',
  },
  {
    href: LINKS.guideIaBtp,
    label: 'Guide IA BTP (gratuit)',
    title: 'Guide IA BTP gratuit — 9 cas pratiques et 31 prompts ChatGPT et Claude',
  },
  {
    href: LINKS.bibliothequePromptsBtpParMetier,
    label: 'Prompts',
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
    href: LINKS.blog,
    label: 'Blog',
    title: 'Articles IA BTP — méthodes et cas d’usage',
  },
  {
    href: APPLICATIONS_METIER_BTP_HUB.href,
    label: APPLICATIONS_METIER_BTP_HUB.title,
    title: APPLICATIONS_METIER_BTP_HUB.subtitle,
    description: APPLICATIONS_METIER_BTP_HUB.subtitle,
    featured: true,
    icon: 'apps',
    demoToolId: 'toutes_les_demos',
    children: [
      ...APPLICATIONS_METIER_BTP.map((tool) => ({
        href: tool.href,
        label: tool.title,
        title: tool.description,
        demoToolId: tool.id,
      })),
      {
        href: APPLICATIONS_METIER_BTP_HUB.href,
        label: `${APPLICATIONS_METIER_BTP_HUB.seeAllLabel} →`,
        title: APPLICATIONS_METIER_BTP_HUB.subtitle,
        demoToolId: 'toutes_les_demos',
      },
    ],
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
