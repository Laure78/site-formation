import { NextRequest, NextResponse } from 'next/server';
import { computeAvailability } from '@/lib/booking/availability';
import { computePreviewAvailability } from '@/lib/booking/availability-preview';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const from = req.nextUrl.searchParams.get('from') ?? undefined;
  const to = req.nextUrl.searchParams.get('to') ?? undefined;
  const preview =
    process.env.NODE_ENV !== 'production' && req.nextUrl.searchParams.get('preview') === '1';
  const result = preview
    ? await computePreviewAvailability()
    : await computeAvailability({ fromDate: from, toDate: to });
  return NextResponse.json(result, {
    headers: { 'Cache-Control': 'no-store' },
  });
}
