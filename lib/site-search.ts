import { createSiteSearchEngine, type SiteSearchEngine } from '@/lib/site-search/engine';
import { buildSiteSearchDocuments } from '@/lib/site-search/build-index';
import type { SiteSearchKind, SiteSearchScope } from '@/lib/site-search-labels';

export type { SiteSearchKind, SiteSearchScope } from '@/lib/site-search-labels';
export type { SiteSearchHit as SiteSearchResult } from '@/lib/site-search/types';

/** Compatibilité API — entrée allégée (sans score). */
export type SiteSearchEntry = {
  id: string;
  title: string;
  description: string;
  href: string;
  kind: SiteSearchKind;
  keywords: string;
};

let engineCache: SiteSearchEngine | null = null;

function getEngine(): SiteSearchEngine {
  if (!engineCache) {
    engineCache = createSiteSearchEngine(buildSiteSearchDocuments());
  }
  return engineCache;
}

export function searchSite(
  query: string,
  scope: SiteSearchScope = 'all',
  limit = 12,
): Array<SiteSearchEntry & { score: number; geo: string }> {
  return getEngine()
    .search(query, { scope, limit })
    .results.map((hit) => ({
      id: hit.id,
      title: hit.title,
      description: hit.description,
      href: hit.href,
      kind: hit.kind,
      keywords: '',
      geo: hit.geo,
      score: hit.score,
    }));
}
