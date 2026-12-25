/**
 * Cron rappel RDV — la veille à 15:00 Europe/Paris.
 *
 * Vercel Cron est en UTC : on planifie 13:00 et 14:00 UTC, puis on n'agit
 * que si l'heure civile à Paris est exactement 15 h.
 *
 * Règles :
 * - RDV confirmés (status ≠ annule), start_at = demain (date Paris)
 * - reminder_sent_at IS NULL (idempotence)
 * - RDV le jour même → jamais sélectionnés (pas « demain »)
 * - RDV demain réservé après 15 h J-1 → le cron J-1 a déjà tourné : pas de rappel redondant
 */

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import { CONTACT } from '@/lib/constants';
import { SITE_RDV_DUREE_MINUTES } from '@/lib/site-config';
import {
  buildClientReminderEmail,
  type RdvEmailContext,
} from '@/lib/rdv-emails';
import {
  buildGoogleCalendarUrl,
  parisHour,
  parisTomorrowDateKey,
  utcRangeForParisDate,
} from '@/lib/rdv-datetime';
import { labelsForBesoins } from '@/lib/rdv-form-options';
import { assertCronAuthorized } from '@/lib/cron-auth';
import { manageTokenFromRow } from '@/lib/booking/reservations';
import { loadBookingSettings } from '@/lib/booking/settings';
import { sendBookingReminderEmail } from '@/lib/booking/emails';

export const maxDuration = 60;

const FROM_EMAIL = process.env.RESEND_FROM_EMAIL?.trim() || 'Laure Olivié <noreply@laureolivie.fr>';

function siteBaseUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.laureolivie.fr').replace(/\/$/, '');
}

export async function GET(req: NextRequest) {
  const denied = assertCronAuthorized(req);
  if (denied) return denied;

  const now = new Date();
  const force = req.nextUrl.searchParams.get('force') === '1';
  const hour = parisHour(now);

  // Ne s'exécute qu'à 15 h Paris (sauf force=1 pour tests manuels)
  if (!force && hour !== 15) {
    return NextResponse.json({
      ok: true,
      skipped: true,
      reason: `Heure Paris = ${hour}h (attendu 15h)`,
    });
  }

  if (!process.env.SUPABASE_SERVICE_ROLE_KEY || !process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return NextResponse.json({ error: 'Config Supabase manquante' }, { status: 500 });
  }

  const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

  const bookingSettings = await loadBookingSettings();
  if (!bookingSettings.reminderJ1Enabled) {
    return NextResponse.json({ ok: true, skipped: true, reason: 'Rappel J-1 désactivé' });
  }

  const tomorrowKey = parisTomorrowDateKey(now);
  const { startIso, endIso } = utcRangeForParisDate(tomorrowKey);

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
  );

  const { data: rows, error } = await supabase
    .from('appointments')
    .select(
      `
      id,
      start_at,
      end_at,
      client_name,
      client_email,
      client_phone,
      client_message,
      status,
      meet_link,
      type_rdv,
      manage_token,
      manage_token_encrypted,
      reminder_sent_at,
      topic,
      prospect_id,
      prospects (
        prenom,
        nom,
        entreprise,
        fonction,
        besoins,
        taille_entreprise,
        niveau_ia,
        personnes_concernees,
        echeance,
        priorite_detail,
        projet,
        meta
      )
    `,
    )
    .gte('start_at', startIso)
    .lt('start_at', endIso)
    .is('reminder_sent_at', null)
    .in('status', ['demande', 'confirme', 'attente_meet']);

  if (error) {
    console.error('[rdv-reminders]', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const baseUrl = siteBaseUrl();
  let sent = 0;
  let skipped = 0;
  const errors: string[] = [];

  for (const row of rows ?? []) {
    // Claim atomique — évite double envoi multi-instance
    const { data: claimed, error: claimErr } = await supabase
      .from('appointments')
      .update({ reminder_sent_at: new Date().toISOString() })
      .eq('id', row.id)
      .is('reminder_sent_at', null)
      .neq('status', 'annule')
      .select('id, status')
      .maybeSingle();

    if (claimErr || !claimed) {
      skipped += 1;
      continue;
    }

    // Re-vérifier statut après claim
    if (claimed.status === 'annule') {
      skipped += 1;
      continue;
    }

    const prospect = Array.isArray(row.prospects) ? row.prospects[0] : row.prospects;
    const p = prospect as {
      prenom?: string;
      nom?: string;
      entreprise?: string;
      fonction?: string;
      besoins?: string[];
      taille_entreprise?: string;
      niveau_ia?: string;
      personnes_concernees?: string;
      echeance?: string;
      projet?: string;
      meta?: {
        taille_ux?: string;
        niveau_ia_ux?: string;
        echeance?: string;
        fonction?: string;
        personnes_concernees?: string;
        besoins?: string[];
      } | null;
    } | null;
    const meta = p?.meta ?? null;
    const nameParts = String(row.client_name || '').trim().split(/\s+/);
    const prenom = p?.prenom || nameParts[0] || '';
    const nom = p?.nom || nameParts.slice(1).join(' ') || '';
    const besoins = meta?.besoins || p?.besoins || [];

    const manageToken = manageTokenFromRow(row as unknown as Record<string, unknown>);
    const meetLink = row.meet_link as string | null;
    const googleCalUrl = buildGoogleCalendarUrl({
      title: 'Rendez-vous Laure Olivié — Formation IA BTP',
      startIso: row.start_at,
      endIso: row.end_at,
      details:
        row.type_rdv === 'telephone'
          ? `Appel téléphonique${row.client_phone ? ` — ${row.client_phone}` : ''}`
          : meetLink
            ? `Visio : ${meetLink}`
            : '',
      location: row.type_rdv === 'telephone' ? row.client_phone || undefined : meetLink || undefined,
    });

    const ctx: RdvEmailContext = {
      prenom,
      nom,
      email: row.client_email,
      telephone: row.client_phone,
      entreprise: p?.entreprise || '—',
      fonction: meta?.fonction || p?.fonction,
      taille: meta?.taille_ux || p?.taille_entreprise,
      besoins,
      personnesConcernees: meta?.personnes_concernees || p?.personnes_concernees,
      niveauIa: meta?.niveau_ia_ux || p?.niveau_ia,
      echeance: meta?.echeance || p?.echeance,
      probleme: p?.projet || (row.client_message as string | null),
      startAt: row.start_at,
      endAt: row.end_at,
      dureeMinutes: SITE_RDV_DUREE_MINUTES,
      meetLink,
      typeRdv: row.type_rdv === 'telephone' ? 'telephone' : 'visio',
      manageUrl: manageToken ? `${baseUrl}/rdv/${manageToken}` : null,
      googleCalUrl,
    };

    const manageUrl = manageToken ? `${baseUrl}/rdv/${manageToken}` : null;
    const sendResult = manageUrl
      ? await sendBookingReminderEmail(
          {
            prenom,
            nom,
            email: row.client_email,
            entreprise: p?.entreprise || '—',
            startAt: row.start_at,
            meetLink,
            telephone: row.client_phone,
            typeRdv: row.type_rdv === 'telephone' ? 'telephone' : 'visio',
            topic: (row as { topic?: string | null }).topic ?? null,
            manageUrl,
          },
          'j1',
        )
      : await (async () => {
          if (!resend) return { ok: false as const, error: 'RESEND_API_KEY manquant' };
          const mail = buildClientReminderEmail(ctx);
          const { error: sendErr } = await resend.emails.send({
            from: FROM_EMAIL,
            replyTo: CONTACT.email,
            to: row.client_email,
            subject: mail.subject,
            html: mail.html,
          });
          return sendErr ? { ok: false as const, error: sendErr.message } : { ok: true as const };
        })();

    if (!sendResult.ok) {
      errors.push(`${row.id}: ${'error' in sendResult ? sendResult.error : 'envoi impossible'}`);
      console.error('[rdv-reminders] send', row.id);
    } else {
      sent += 1;
      console.info('[rdv-reminders] sent', row.id, labelsForBesoins(besoins).join(','));
    }
  }

  return NextResponse.json({
    ok: true,
    tomorrow: tomorrowKey,
    candidates: rows?.length ?? 0,
    sent,
    skipped,
    errors: errors.length ? errors : undefined,
  });
}
