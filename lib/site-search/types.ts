import type { SiteSearchKind, SiteSearchScope } from '@/lib/site-search-labels';

/** Document public indexé — aucun champ privé. */
export type SiteSearchDocument = {
  id: string;
  title: string;
  href: string;
  description: string;
  kind: SiteSearchKind;
  keywords: string;
  headings: string;
  body: string;
  geo: string;
};

export type SiteSearchIndexPayload = {
  version: string;
  generatedAt: string;
  documentCount: number;
  documents: SiteSearchDocument[];
};

export type SiteSearchHit = {
  id: string;
  title: string;
  href: string;
  description: string;
  kind: SiteSearchKind;
  geo: string;
  score: number;
};

export type SiteSearchQueryResult = {
  query: string;
  results: SiteSearchHit[];
  total: number;
  suggestions: string[];
  truncated: boolean;
};

export type { SiteSearchKind, SiteSearchScope };
