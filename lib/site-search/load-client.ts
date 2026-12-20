import { createSiteSearchEngine, type SiteSearchEngine } from '@/lib/site-search/engine';
import type { SiteSearchIndexPayload } from '@/lib/site-search/types';

const INDEX_STATIC_URL = '/site-search-index.json';
const INDEX_FALLBACK_URL = '/api/search-index';

let enginePromise: Promise<{ engine: SiteSearchEngine; version: string }> | null = null;

async function fetchIndex(): Promise<SiteSearchIndexPayload> {
  const staticResponse = await fetch(INDEX_STATIC_URL, { credentials: 'same-origin' });
  if (staticResponse.ok) {
    return (await staticResponse.json()) as SiteSearchIndexPayload;
  }
  const fallback = await fetch(INDEX_FALLBACK_URL, { credentials: 'same-origin' });
  if (!fallback.ok) {
    throw new Error('index-unavailable');
  }
  return (await fallback.json()) as SiteSearchIndexPayload;
}

/** Charge l’index une seule fois par session de navigation. */
export function loadSiteSearchEngine(): Promise<{ engine: SiteSearchEngine; version: string }> {
  if (!enginePromise) {
    enginePromise = fetchIndex()
      .then((payload) => {
        if (!payload?.documents?.length) throw new Error('index-empty');
        return {
          engine: createSiteSearchEngine(payload.documents),
          version: payload.version,
        };
      })
      .catch((error) => {
        enginePromise = null;
        throw error;
      });
  }
  return enginePromise;
}

export function prefetchSiteSearchEngine(): void {
  void loadSiteSearchEngine().catch(() => {
    /* le dialogue affichera l’état d’erreur */
  });
}
