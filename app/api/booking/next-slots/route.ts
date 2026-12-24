import { NextResponse } from 'next/server';
import { computeAvailability } from '@/lib/booking/availability';

export const dynamic = 'force-dynamic';

export async function GET() {
  const availability = await computeAvailability();
  const slots =
    availability.ok && availability.ready
      ? availability.days.flatMap((day) => day.slots).slice(0, 3)
      : [];
  return NextResponse.json(
    {
      ok: availability.ok,
      ready: availability.ready,
      reason: availability.reason ?? null,
      slots,
    },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
