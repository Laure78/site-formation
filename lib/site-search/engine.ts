import MiniSearch, { type SearchResult } from 'minisearch';
import {
  detectSearchGeoPlace,
  documentIsOtherExclusivePlace,
  documentMatchesGeoPlace,
} from '@/lib/site-search/geo';
import {
  clampSearchQuery,
  normalizeSearchText,
  SITE_SEARCH_MIN_QUERY_LENGTH,
  tokenizeSearchText,
} from '@/lib/site-search/normalize';
import {
  BTP_SHORT_ACRONYMS,
  expandBtpQuery,
  queryHasOnlyShortAcronyms,
  reformulationSuggestions,
} from '@/lib/site-search/synonyms';
import type {
  SiteSearchDocument,
  SiteSearchHit,
  SiteSearchQueryResult,
  SiteSearchScope,
} from '@/lib/site-search/types';

const RESSOURCES_KINDS = new Set(['tuto', 'guide', 'article', 'demo']);

/** Intentions claires → pages canoniques déjà publiées. */
const QUERY_INTENT_HREFS: ReadonlyArray<{ queries: readonly string[]; hrefs: readonly string[] }> = [
  {
    queries: [
      'formation ia btp',
      'formation ia batiment',
      'formation intelligence artificielle batiment',
      'formation intelligence artificielle btp',
    ],
    hrefs: ['/formation-ia-btp'],
  },
  {
    queries: ['formation chatgpt', 'formation chatgpt btp'],
    hrefs: ['/formation-chatgpt-btp'],
  },
  {
    queries: ['financement opco', 'financement', 'opco'],
    hrefs: ['/financement-formation', '/financement-constructys-formation-ia-btp'],
  },
  {
    queries: ['moe', 'formation ia moe', 'formation ia maitrise d oeuvre', 'maitrise d oeuvre'],
    hrefs: ['/formations/ia-maitrise-oeuvre'],
  },
  {
    queries: ['dce', 'analyser un dce', 'analyse dce', 'analyse d un dce'],
    hrefs: ['/ia-analyse-dce-btp'],
  },
  {
    queries: ['memoire technique', 'rediger un memoire technique'],
    hrefs: ['/blog/ia-memoire-technique-appel-offres-guide-2026'],
  },
  {
    queries: ['doe', 'creer un doe'],
    hrefs: ['/ressources/tuto-doe-dossier-ouvrages-executes'],
  },
  {
    queries: ['cctp', 'analyser un cctp', 'analyse cctp'],
    hrefs: [
      '/blog/analyser-cctp-ia-methode-complete-20-minutes',
      '/formations/ia-maitrise-oeuvre',
    ],
  },
  {
    queries: [
      'application btp',
      'application metier',
      'application metier btp',
      'outil gratuit',
      'applications btp',
    ],
    hrefs: [
      'https://app.laureolivie.fr/',
      'https://app.laureolivie.fr/outils/releve-heures',
      'https://app.laureolivie.fr/outils/planning',
      'https://app.laureolivie.fr/outils/devis',
      'https://app.laureolivie.fr/outils/analyse-documents',
    ],
  },
  {
    queries: ['releve d heures', 'feuille d heures', 'pointage chantier'],
    hrefs: ['https://app.laureolivie.fr/outils/releve-heures'],
  },
  {
    queries: ['planning equipes'],
    hrefs: ['https://app.laureolivie.fr/outils/planning'],
  },
];

type IndexedDocument = SiteSearchDocument & {
  titleNorm: string;
  keywordsNorm: string;
  headingsNorm: string;
  descriptionNorm: string;
  bodyNorm: string;
  geoNorm: string;
};

function toIndexed(doc: SiteSearchDocument): IndexedDocument {
  return {
    ...doc,
    titleNorm: normalizeSearchText(doc.title),
    keywordsNorm: normalizeSearchText(doc.keywords),
    headingsNorm: normalizeSearchText(doc.headings),
    descriptionNorm: normalizeSearchText(doc.description),
    bodyNorm: normalizeSearchText(doc.body),
    geoNorm: normalizeSearchText(doc.geo),
  };
}

function createMiniSearch(documents: IndexedDocument[]): MiniSearch<IndexedDocument> {
  const miniSearch = new MiniSearch<IndexedDocument>({
    idField: 'id',
    fields: ['titleNorm', 'keywordsNorm', 'headingsNorm', 'descriptionNorm', 'bodyNorm', 'geoNorm'],
    storeFields: ['id'],
    tokenize: (text) => tokenizeSearchText(text),
    processTerm: (term) => term,
    searchOptions: {
      boost: {
        titleNorm: 10,
        keywordsNorm: 6,
        headingsNorm: 4,
        descriptionNorm: 3,
        geoNorm: 5,
        bodyNorm: 1,
      },
      prefix: true,
    },
  });
  miniSearch.addAll(documents);
  return miniSearch;
}

function wholeTermIn(haystack: string, term: string): boolean {
  if (!term) return false;
  return ` ${haystack} `.includes(` ${term} `);
}

function rerankHit(
  doc: IndexedDocument,
  baseScore: number,
  rawQuery: string,
  expandedQuery: string,
): number {
  const queryNorm = normalizeSearchText(rawQuery);
  const tokens = tokenizeSearchText(rawQuery);
  let score = baseScore;

  if (doc.titleNorm === queryNorm) score += 160;
  else if (doc.titleNorm.startsWith(queryNorm) && queryNorm.length >= 4) score += 120;
  else if (doc.titleNorm.includes(queryNorm) && queryNorm.length >= 4) score += 90;

  const titleHits = tokens.filter((token) => wholeTermIn(doc.titleNorm, token) || doc.titleNorm.includes(token));
  if (tokens.length > 1 && titleHits.length === tokens.length) score += 48;
  else score += titleHits.length * 4;

  if (tokens.includes('formation') && (doc.kind === 'formation' || doc.kind === 'parcours')) {
    score += 16;
  }

  for (const intent of QUERY_INTENT_HREFS) {
    if (intent.queries.includes(queryNorm) && intent.hrefs.includes(doc.href)) {
      score += 110;
    }
  }

  const keywordHits = tokens.filter(
    (token) => wholeTermIn(doc.keywordsNorm, token) || doc.keywordsNorm.includes(token),
  );
  score += keywordHits.length * 3;

  const expandedTokens = tokenizeSearchText(expandedQuery);
  if (expandedTokens.some((token) => wholeTermIn(doc.titleNorm, token))) score += 6;

  if (queryNorm.includes('opco') || queryNorm.includes('constructys') || queryNorm.includes('financement')) {
    if (doc.kind === 'financement') score += 28;
  }

  if (tokens.includes('moex') || queryNorm.includes('maitrise d oeuvre d execution')) {
    if (
      doc.titleNorm.includes('moex') ||
      doc.keywordsNorm.includes('moex') ||
      doc.titleNorm.includes('execution') ||
      doc.keywordsNorm.includes('execution')
    ) {
      score += 30;
    }
    if (doc.kind === 'cas-client' && doc.href.includes('moex')) score += 10;
  }

  if (tokens.includes('cctp')) {
    if (doc.titleNorm.includes('cctp') || doc.keywordsNorm.includes('cctp')) score += 18;
  }

  const place = detectSearchGeoPlace(rawQuery);
  if (place) {
    if (documentMatchesGeoPlace(doc.href, doc.geo, place)) score += 50;
    else if (documentIsOtherExclusivePlace(doc.href, doc.geo, place)) score -= 60;
  }

  return score;
}

function toHit(doc: IndexedDocument, score: number): SiteSearchHit {
  return {
    id: doc.id,
    title: doc.title,
    href: doc.href,
    description: doc.description,
    kind: doc.kind,
    geo: doc.geo,
    score,
  };
}

export type SiteSearchEngine = {
  search: (
    rawQuery: string,
    options?: { scope?: SiteSearchScope; limit?: number; offset?: number },
  ) => SiteSearchQueryResult;
  documentCount: number;
};

export function createSiteSearchEngine(documents: readonly SiteSearchDocument[]): SiteSearchEngine {
  const indexed = documents.map(toIndexed);
  const byId = new Map(indexed.map((doc) => [doc.id, doc]));
  const miniSearch = createMiniSearch(indexed);

  function runSearch(
    searchQuery: string,
    combineWith: 'AND' | 'OR',
    fuzzy: boolean | number,
  ): SearchResult[] {
    return miniSearch.search(searchQuery, {
      combineWith,
      prefix: (term) => term.length >= 4 && !BTP_SHORT_ACRONYMS.has(term),
      fuzzy,
      boost: {
        titleNorm: 10,
        keywordsNorm: 6,
        headingsNorm: 4,
        descriptionNorm: 3,
        geoNorm: 5,
        bodyNorm: 1,
      },
    });
  }

  return {
    documentCount: indexed.length,
    search(rawQuery, options = {}) {
      const { query, truncated } = clampSearchQuery(rawQuery);
      const scope = options.scope ?? 'all';
      const limit = options.limit ?? 8;
      const offset = options.offset ?? 0;

      if (query.length < SITE_SEARCH_MIN_QUERY_LENGTH) {
        return { query, results: [], total: 0, suggestions: [], truncated };
      }

      const original = normalizeSearchText(query);
      const expanded = expandBtpQuery(query);
      const allowFuzzy = !queryHasOnlyShortAcronyms(query);

      // 1) requête d’origine stricte ; 2) expansion BTP ; 3) OR seulement si vide.
      let rawResults = runSearch(original, 'AND', false);
      if (rawResults.length < 3 && expanded !== original) {
        const expandedResults = runSearch(expanded, 'AND', false);
        if (expandedResults.length > rawResults.length) rawResults = expandedResults;
      }
      // Flou uniquement si la recherche stricte est vide : évite « Nantes » ≈ « Mantes ».
      if (rawResults.length === 0 && allowFuzzy) {
        const fuzzyResults = runSearch(original, 'AND', 0.2);
        if (fuzzyResults.length > rawResults.length) rawResults = fuzzyResults;
      }
      if (rawResults.length === 0) {
        rawResults = runSearch(original, 'OR', allowFuzzy ? 0.2 : false);
      }

      const place = detectSearchGeoPlace(query);
      const ranked = rawResults
        .map((result) => {
          const doc = byId.get(String(result.id));
          if (!doc) return null;
          if (scope === 'ressources' && !RESSOURCES_KINDS.has(doc.kind)) return null;
          if (place && documentIsOtherExclusivePlace(doc.href, doc.geo, place)) return null;
          const score = rerankHit(doc, result.score, query, expanded);
          if (score <= 0) return null;
          return toHit(doc, score);
        })
        .filter((hit): hit is SiteSearchHit => hit !== null)
        .sort((a, b) => {
          if (place) {
            const aGeo = documentMatchesGeoPlace(a.href, a.geo, place) ? 1 : 0;
            const bGeo = documentMatchesGeoPlace(b.href, b.geo, place) ? 1 : 0;
            if (aGeo !== bGeo) return bGeo - aGeo;
          }
          return b.score - a.score;
        });

      const deduped: SiteSearchHit[] = [];
      const seenHref = new Set<string>();
      for (const hit of ranked) {
        if (seenHref.has(hit.href)) continue;
        seenHref.add(hit.href);
        deduped.push(hit);
      }

      return {
        query,
        results: deduped.slice(offset, offset + limit),
        total: deduped.length,
        suggestions: deduped.length === 0 ? reformulationSuggestions(query) : [],
        truncated,
      };
    },
  };
}
