import { NextRequest, NextResponse } from 'next/server';
import { assertCronAuthorized } from '@/lib/cron-auth';
import { createAdminClient } from '@/lib/supabase/admin';
import { reconcilePendingMeetLinks } from '@/lib/booking/reservations';
import { loadBookingSettings } from '@/lib/booking/settings';
import { sendBookingReminderEmail } from '@/lib/booking/emails';
import { manageTokenFromRow } from '@/lib/booking/reservations';
import { parisHour } from '@/lib/rdv-datetime';

export const maxDuration = 60;

function siteBaseUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.laureolivie.fr').replace(/\/$/, '');
}

export async function GET(req: NextRequest) {
  const denied = assertCronAuthorized(req);
  if (denied) return denied;

  const supabase = createAdminClient();
  try {
    await supabase.rpc('booking_release_expired_holds');
  } catch {
    /* ignore */
  }

  const meet = await reconcilePendingMeetLinks();
  const settings = await loadBookingSettings();
  const now = new Date();
  let reminders = 0;

  if (settings.reminderH1Enabled) {
    const from = new Date(now.getTime() + 50 * 60_000).toISOString();
    const to = new Date(now.getTime() + 70 * 60_000).toISOString();
    const { data } = await supabase
      .from('appointments')
      .select('id, start_at, client_name, client_email, meet_link, topic, manage_token, manage_token_encrypted, status')
      .gte('start_at', from)
      .lt('start_at', to)
      .is('reminder_h1_sent_at', null)
      .in('status', ['confirme', 'attente_meet']);

    for (const row of data ?? []) {
      const { data: claimed } = await supabase
        .from('appointments')
        .update({ reminder_h1_sent_at: new Date().toISOString() })
        .eq('id', row.id)
        .is('reminder_h1_sent_at', null)
        .in('status', ['confirme', 'attente_meet'])
        .select('id')
        .maybeSingle();
      if (!claimed) continue;
      const token = manageTokenFromRow(row as Record<string, unknown>);
      if (!token) continue;
      const name = String(row.client_name || '').split(/\s+/);
      await sendBookingReminderEmail(
        {
          prenom: name[0] || '',
          nom: name.slice(1).join(' '),
          email: String(row.client_email),
          entreprise: '—',
          startAt: String(row.start_at),
          meetLink: (row.meet_link as string | null) ?? null,
          topic: (row.topic as string | null) ?? null,
          manageUrl: `${siteBaseUrl()}/rdv/${token}`,
        },
        'h1',
      );
      reminders += 1;
    }
  }

  return NextResponse.json({
    ok: true,
    parisHour: parisHour(now),
    meet,
    remindersH1: reminders,
  });
}
