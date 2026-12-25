import { NextRequest, NextResponse } from 'next/server';
import { refreshMeetStatus } from '@/lib/booking/reservations';
import { topicLabel } from '@/lib/booking/topics';
import { BOOKING_DURATION_MINUTES } from '@/lib/booking/constants';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get('t')?.trim() || '';
  const appt = await refreshMeetStatus(token);
  if (!appt) {
    return NextResponse.json({ ok: false }, { status: 404 });
  }
  return NextResponse.json({
    ok: true,
    status: appt.status,
    startAt: appt.start_at,
    endAt: appt.end_at,
    meetLink: appt.meet_status === 'success' ? appt.meet_link : null,
    meetStatus: appt.meet_status ?? (appt.meet_link ? 'success' : 'pending'),
    topic: topicLabel(typeof appt.topic === 'string' ? appt.topic : null),
    durationMinutes: BOOKING_DURATION_MINUTES,
    typeRdv: appt.type_rdv === 'telephone' ? 'telephone' : 'visio',
  });
}
