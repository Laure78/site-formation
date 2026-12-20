import { NextResponse } from 'next/server';
import { searchSite, type SiteSearchScope } from '@/lib/site-search';
import { clampSearchQuery, SITE_SEARCH_MIN_QUERY_LENGTH } from '@/lib/site-search/normalize';

export const dynamic = 'force-dynamic';

function parseScope(value: string | null): SiteSearchScope {
  return value === 'ressources' ? 'ressources' : 'all';
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const { query, truncated } = clampSearchQuery(searchParams.get('q') ?? '');
  const scope = parseScope(searchParams.get('scope'));
  const limitRaw = Number(searchParams.get('limit') ?? '12');
  const limit = Number.isFinite(limitRaw) ? Math.min(Math.max(limitRaw, 1), 24) : 12;

  if (query.length < SITE_SEARCH_MIN_QUERY_LENGTH) {
    return NextResponse.json({ results: [], query, scope, truncated });
  }

  const results = searchSite(query, scope, limit).map((hit) => ({
    id: hit.id,
    title: hit.title,
    description: hit.description,
    href: hit.href,
    kind: hit.kind,
    geo: hit.geo,
  }));

  return NextResponse.json(
    { results, query, scope, truncated },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
      },
    },
  );
}
