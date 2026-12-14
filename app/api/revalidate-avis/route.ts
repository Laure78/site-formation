import { revalidateTag } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { AO_AVIS_CACHE_TAG } from '@/lib/ao/queries';
import { assertCronAuthorized } from '@/lib/cron-auth';

/**
 * Invalide le Data Cache tagué `avis` après import AO.
 * Auth : Authorization Bearer CRON_SECRET (fail-closed).
 */
export async function POST(req: NextRequest) {
  const denied = assertCronAuthorized(req);
  if (denied) return denied;

  revalidateTag(AO_AVIS_CACHE_TAG, 'max');
  return NextResponse.json({
    ok: true,
    revalidated: true,
    tag: AO_AVIS_CACHE_TAG,
    at: new Date().toISOString(),
  });
}
