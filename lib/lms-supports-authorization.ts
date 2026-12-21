import type { LmsSupportItem, LmsSupportPack, LmsSupportsCatalog } from '@/lib/lms-supports-display';

/**
 * Correspondance slug LMS / catalogue → packs de supports.
 * Un pack n’est visible que s’il est rattaché à au moins une formation inscrite.
 * Les slugs inconnus n’ouvrent aucun pack (moindre privilège).
 */
export const COURSE_SLUG_SUPPORT_PACKS: Record<string, readonly string[]> = {
  'ia-batiment-travaux-publics': ['batiment-ffb', 'litteratie-ia', 'formation-initiale'],
  'ia-au-service-du-btp': ['batiment-ffb', 'litteratie-ia', 'formation-initiale'],
  'ia-artisans-batiment-ffb': ['batiment-ffb', 'litteratie-ia'],
  'agents-ia-autonomes-btp': ['assistant-ia', 'skills-claude', 'biblio-skills'],
  'ia-appels-offre-btp': ['administratif-chantier', 'conduite-travaux', 'litteratie-ia'],
  'ia-niveau2-assistant-ao-dce-memoire': ['administratif-chantier', 'conduite-travaux', 'litteratie-ia'],
  'ia-conduite-travaux-suivi-chantier': ['conduite-travaux', 'administratif-chantier'],
  'maitriser-claude-ai-btp': ['skills-claude', 'biblio-skills', 'litteratie-ia', 'assistant-ia'],
  'ia-architecture-claude-dpgf': ['skills-claude', 'conduite-travaux', 'administratif-chantier'],
  'ia-maitrise-oeuvre': ['conduite-travaux', 'administratif-chantier'],
  'ia-assistance-maitrise-ouvrage': ['conduite-travaux', 'administratif-chantier'],
  'ia-maitrise-oeuvre-cctp-dpgf': ['conduite-travaux', 'administratif-chantier'],
  'application-metier-btp-niveau-1': ['batiment-ffb', 'bois-cpb', 'etancheite-csfe', 'formation-initiale'],
  'application-metier-btp-niveau-2': ['batiment-ffb', 'bois-cpb', 'etancheite-csfe', 'conduite-travaux'],
  'application-metier-btp-niveau-3': ['conduite-travaux', 'administratif-chantier', 'assistant-ia'],
  'assistants-ia-personnalises-btp': ['assistant-ia', 'skills-claude', 'biblio-skills'],
  'developpement-web-ia-sans-coder': ['assistant-ia', 'litteratie-ia'],
  'automatiser-ses-taches-ia-btp': ['assistant-ia', 'administratif-chantier', 'skills-claude'],
  'ia-pdf-btp-administratif-chantier': ['administratif-chantier', 'litteratie-ia'],
  'ia-rh-btp': ['administratif-chantier', 'litteratie-ia'],
  'ia-travaux-publics': ['conduite-travaux', 'administratif-chantier', 'litteratie-ia'],
};

export function packIdsForCourseSlugs(slugs: readonly string[]): Set<string> {
  const packs = new Set<string>();
  for (const slug of slugs) {
    const mapped = COURSE_SLUG_SUPPORT_PACKS[slug];
    if (!mapped) continue;
    for (const packId of mapped) packs.add(packId);
  }
  return packs;
}

export function filterCatalogByPackIds(
  catalog: LmsSupportsCatalog,
  allowedPackIds: Set<string> | 'all'
): LmsSupportsCatalog {
  if (allowedPackIds === 'all') return catalog;
  const items = catalog.items.filter((item) => item.packs.some((p) => allowedPackIds.has(p)));
  const used = new Set(items.flatMap((item) => item.packs.filter((p) => allowedPackIds.has(p))));
  const packs: LmsSupportPack[] = catalog.packs.filter((p) => used.has(p.id));
  return { packs, items };
}

export function itemAllowedForPacks(
  item: LmsSupportItem,
  allowedPackIds: Set<string> | 'all'
): boolean {
  if (allowedPackIds === 'all') return true;
  return item.packs.some((p) => allowedPackIds.has(p));
}
