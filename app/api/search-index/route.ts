import { NextResponse } from 'next/server';
import { buildSiteSearchIndexPayload } from '@/lib/site-search/build-index';

export const dynamic = 'force-static';

/** Index public de repli si le JSON statique n’est pas encore généré. */
export async function GET() {
  const payload = buildSiteSearchIndexPayload();
  return NextResponse.json(payload, {
    headers: {
      'Cache-Control': 'public, max-age=300, stale-while-revalidate=86400',
    },
  });
}
