import { NextResponse } from 'next/server';
import { isNativeBookingReady } from '@/lib/booking/ready';

export const dynamic = 'force-dynamic';

export async function GET() {
  const nativeReady = await isNativeBookingReady();
  return NextResponse.json(
    { nativeReady },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
