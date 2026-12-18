/**
 * Architecture SEO/GEO — laureolivie.fr
 * Pillar pages, clusters, internal linking, schema
 */

import { LINKS } from '@/lib/internal-links';

export const PILLAR_PAGES = [
  {
    id: 'formation-ia-btp',
    path: '/formation-ia-btp',
    title: 'Formation IA BTP et bâtiment | Laure Olivié',
    description:
      'Formation IA BTP : analyse de DCE, devis, CCTP et comptes rendus. Présentiel Île-de-France, Qualiopi. ChatGPT et Claude pour PME du bâtiment et TP.',
    h1: 'Formation IA BTP : l’intelligence artificielle appliquée à vos métiers',
    keywords: [
      'formation IA BTP',
      'formation IA bâtiment',
      'formation IA pour le BTP',
      'formation ChatGPT BTP',
      'formation intelligence artificielle bâtiment',
    ],
  },
  {
    id: 'intelligence-artificielle-batiment',
    path: '/intelligence-artificielle-batiment',
    title: 'Intelligence artificielle bâtiment — Guide complet',
    description: 'L\'IA au service du bâtiment. ChatGPT, automatisation, gains de productivité pour les professionnels du BTP et les entreprises.',
    h1: 'L\'intelligence artificielle au service du bâtiment',
    keywords: ['intelligence artificielle bâtiment', 'usages IA BTP', 'IA construction'],
  },
  {
    id: 'chatgpt-entreprises-btp',
    path: '/formations/ia-batiment-travaux-publics',
    title: 'Fondamentaux IA BTP : initiation (4 h) | Laure Olivié',
    description: 'Fondamentaux IA BTP en 4 h : devis, emails, comptes rendus et DOE avec ChatGPT et Claude. Présentiel Île-de-France, Qualiopi. OPCO selon éligibilité.',
    h1: 'Fondamentaux de l’intelligence artificielle pour démarrer sur vos documents BTP',
    keywords: ['fondamentaux de l’intelligence artificielle', 'formation IA débutant', 'ChatGPT PME BTP'],
  },
  {
    id: 'ia-entreprises-btp',
    path: '/ia-pour-entreprises-btp',
    title: 'IA pour entreprises BTP — Automatisation et productivité',
    description: 'IA pour PME du BTP. Appels d\'offres, conducteurs de travaux, RH. Gains mesurés.',
    h1: 'IA pour les entreprises du BTP',
    keywords: ['IA entreprises BTP', 'IA PME bâtiment', 'automatisation BTP'],
  },
] as const;

export const BLOG_CLUSTERS = [
  { id: 'ia-pme-batiment', path: '/blog/ia-pme-batiment', name: 'IA pour PME du bâtiment', pillarId: 'chatgpt-entreprises-btp' },
  { id: 'ia-btp', path: '/blog/ia-btp', name: 'IA pour le BTP', pillarId: 'intelligence-artificielle-batiment' },
  { id: 'chatgpt-btp', path: '/blog/chatgpt-btp', name: 'ChatGPT BTP', pillarId: 'chatgpt-entreprises-btp' },
  { id: 'automatisation-entreprises', path: '/blog/automatisation-entreprises', name: 'Automatisation entreprises', pillarId: 'ia-entreprises-btp' },
  { id: 'outils-ia', path: '/blog/outils-ia', name: 'Outils IA', pillarId: 'ia-entreprises-btp' },
] as const;

/** Mapping cluster → pillar path pour internal linking */
export function getPillarPathForCluster(clusterId: string): string {
  const cluster = BLOG_CLUSTERS.find((c) => c.id === clusterId);
  if (!cluster) return LINKS.formationIaBtpPillar;
  const pillar = PILLAR_PAGES.find((p) => p.id === cluster.pillarId);
  return pillar?.path ?? LINKS.formationIaBtpPillar;
}

/** Liens internes par défaut pour les articles (URLs canoniques) */
export const DEFAULT_INTERNAL_LINKS = {
  formation: { path: LINKS.formationIaBtpPillar, anchor: 'formation IA pour le BTP' },
  prendreRdv: { path: LINKS.prendreRdv, anchor: 'Prendre RDV' },
  chatgptArtisans: { path: LINKS.chatgptPmeBatiment, anchor: 'ChatGPT pour PME du bâtiment' },
  chatgptPmeBatiment: { path: LINKS.chatgptPmeBatiment, anchor: 'ChatGPT pour PME du bâtiment' },
  iaDevis: { path: '/ia-devis-batiment', anchor: 'IA devis bâtiment' },
} as const;

/** CTAs par bloc */
export const CTA_BLOCKS = [
  {
    label: 'Découvrir la formation IA pour les pros du BTP',
    href: LINKS.formationIaBtpPillar,
    variant: 'primary' as const,
  },
  { label: 'Prendre RDV', href: LINKS.prendreRdv, variant: 'secondary' as const },
  { label: 'Télécharger le guide', href: '/ressources', variant: 'outline' as const },
] as const;
