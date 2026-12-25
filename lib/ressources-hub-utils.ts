import {
  getGuidesLibraryEntries,
  RESSOURCES_GUIDE_FONCTIONS,
  RESSOURCES_GUIDES_FEATURED_IDS,
  type GuideLibraryFilterId,
  type RessourceGuideEntry,
  type RessourceGuideFonction,
} from '@/lib/ressources-guides';
import type { RessourceCatalogEntry } from '@/lib/ressources-catalog';
import { getRessourceMetierId } from '@/lib/ressources-formation';

function guideIdFromHref(href: string): string {
  return href
    .replace(/^\/ressources\//, '')
    .replace(/^\//, '')
    .replace(/\//g, '-');
}

/** Trois guides « à la une » — appels d’offres, conducteur de travaux, maîtrise d’œuvre. */
export function getHubFeaturedGuides(): readonly RessourceGuideEntry[] {
  const guides = getGuidesLibraryEntries();
  const picked: RessourceGuideEntry[] = [];
  for (const id of RESSOURCES_GUIDES_FEATURED_IDS) {
    const guide = guides.find((g) => guideIdFromHref(g.href) === id);
    if (guide) picked.push(guide);
  }
  return picked;
}

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .trim();
}

/** Recherche hub — titres, promesses, audience, catégories, highlights. */
export function matchesGuideHubSearch(guide: RessourceGuideEntry, rawQuery: string): boolean {
  const q = normalizeText(rawQuery);
  if (!q) return true;
  const haystack = normalizeText(
    [
      guide.title,
      guide.promise,
      guide.description,
      guide.audience,
      guide.categoryLabel,
      ...guide.highlights,
      ...guide.categories,
    ].join(' '),
  );
  return q.split(/\s+/).filter(Boolean).every((term) => haystack.includes(term));
}

export function filterGuidesHub(
  guides: readonly RessourceGuideEntry[],
  options: {
    category: GuideLibraryFilterId | 'tous';
    query: string;
  },
): readonly RessourceGuideEntry[] {
  let list = guides;
  if (options.category !== 'tous') {
    const category = options.category;
    list = list.filter((g) => g.categories.includes(category));
  }
  if (options.query.trim()) {
    list = list.filter((g) => matchesGuideHubSearch(g, options.query));
  }
  return list;
}

export type RessourceMetierGroup<T> = {
  readonly fonction: RessourceGuideFonction;
  readonly items: readonly T[];
};

function groupsFromFonctions<T>(
  items: readonly T[],
  metierOf: (item: T) => RessourceGuideFonction['id'],
): readonly RessourceMetierGroup<T>[] {
  return RESSOURCES_GUIDE_FONCTIONS.map((fonction) => ({
    fonction,
    items: items.filter((item) => metierOf(item) === fonction.id),
  })).filter((group) => group.items.length > 0);
}

export function groupGuidesByMetier(
  guides: readonly RessourceGuideEntry[],
): readonly RessourceMetierGroup<RessourceGuideEntry>[] {
  return groupsFromFonctions(guides, (guide) => guide.fonctionId);
}

export function groupCatalogByMetier(
  resources: readonly RessourceCatalogEntry[],
): readonly RessourceMetierGroup<RessourceCatalogEntry>[] {
  return groupsFromFonctions(resources, (resource) =>
    getRessourceMetierId({
      id: resource.id,
      audiences: resource.audiences,
      needs: resource.needs,
    }),
  );
}
