import 'server-only';
import { createAdminClient } from '@/lib/supabase/admin';
import { checkRateLimit } from '@/lib/rate-limit';
import { buildGoogleCalendarUrl } from '@/lib/rdv-datetime';
import {
  decryptSecret,
  encryptSecret,
  generateManageToken,
  googleEventIdForAppointment,
  hashManageToken,
  newMeetRequestId,
} from '@/lib/booking/crypto';
import { isSlotCurrentlyAvailable } from '@/lib/booking/availability';
import { loadBookingSettings } from '@/lib/booking/settings';
import {
  createGoogleMeetEvent,
  deleteGoogleEvent,
  getGoogleEvent,
  isGoogleBookingReady,
  queryGoogleFreeBusy,
  updateGoogleEventTime,
} from '@/lib/booking/google-client';
import {
  sendBookingAdminEmail,
  sendBookingChangeEmail,
  sendBookingConfirmationEmail,
  type BookingEmailPayload,
} from '@/lib/booking/emails';
import { isBookingTopic, topicLabel } from '@/lib/booking/topics';
import { BOOKING_DURATION_MINUTES } from '@/lib/booking/constants';
import { SITE_RDV_DUREE_LONGUE } from '@/lib/site-config';

export type ReserveInput = {
  startAt: string;
  endAt: string;
  prenom: string;
  nom: string;
  email: string;
  entreprise: string;
  fonction?: string;
  telephone?: string;
  ville?: string;
  personnes?: string;
  topic: string;
  notes?: string;
  sourcePage?: string;
  website?: string;
  idempotencyKey?: string;
  ip?: string;
  typeRdv?: 'visio' | 'telephone';
};

export type ReserveResult =
  | {
      ok: true;
      manageToken: string;
      status: string;
      meetStatus: 'pending' | 'success' | 'failure';
      meetLink: string | null;
      startAt: string;
      endAt: string;
    }
  | { ok: false; error: string; code?: string };

const FIELD_MAX = {
  prenom: 80,
  nom: 80,
  email: 160,
  entreprise: 160,
  fonction: 80,
  telephone: 30,
  ville: 80,
  notes: 1200,
};

function siteBaseUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.laureolivie.fr').replace(/\/$/, '');
}

function clip(value: string | undefined, max: number): string {
  return (value ?? '').trim().slice(0, max);
}

function validEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function publicDescription(input: {
  topic: string;
  notes?: string;
  typeRdv: 'visio' | 'telephone';
}): string {
  const mode = input.typeRdv === 'telephone' ? 'appel téléphonique' : 'visioconférence Google Meet';
  return [
    'Rendez-vous découverte — formation IA BTP',
    `Sujet : ${topicLabel(input.topic)}`,
    `Durée : ${SITE_RDV_DUREE_LONGUE} — ${mode}`,
    input.notes ? `Précisions : ${input.notes}` : '',
    "L'IA prépare, le professionnel valide. Aucun document confidentiel n'est demandé.",
  ]
    .filter(Boolean)
    .join('\n');
}

async function sleep(ms: number) {
  await new Promise((r) => setTimeout(r, ms));
}

async function pollMeetLink(eventId: string, attempts = 4): Promise<{ meetLink?: string; pending: boolean }> {
  for (let i = 0; i < attempts; i++) {
    const ev = await getGoogleEvent(eventId);
    if (ev.meetLink) return { meetLink: ev.meetLink, pending: false };
    if (!ev.ok && ev.meetStatus === 'failure') return { pending: false };
    await sleep(800 * (i + 1));
  }
  return { pending: true };
}

function toEmailPayload(
  row: Record<string, unknown>,
  manageToken: string,
  extras?: Partial<BookingEmailPayload>,
): BookingEmailPayload {
  const name = String(row.client_name || '');
  const [prenom, ...rest] = name.split(/\s+/);
  const manageUrl = `${siteBaseUrl()}/rdv/${manageToken}`;
  const meetLink = (row.meet_link as string | null) ?? extras?.meetLink ?? null;
  return {
    prenom: extras?.prenom || prenom || '',
    nom: extras?.nom || rest.join(' '),
    email: String(row.client_email || extras?.email || ''),
    entreprise: extras?.entreprise || '—',
    fonction: extras?.fonction,
    telephone: (row.client_phone as string | null) ?? extras?.telephone,
    ville: (row.ville as string | null) ?? extras?.ville,
    personnes: extras?.personnes,
    topic: (row.topic as string | null) ?? extras?.topic,
    notes: (row.client_message as string | null) ?? extras?.notes,
    sourcePage: (row.source_page as string | null) ?? extras?.sourcePage,
    startAt: String(row.start_at),
    meetLink,
    meetPending: row.type_rdv === 'telephone' ? false : !meetLink,
    typeRdv: row.type_rdv === 'telephone' ? 'telephone' : 'visio',
    manageUrl,
    googleCalUrl: buildGoogleCalendarUrl({
      title: 'Rendez-vous Laure Olivié — Formation IA BTP',
      startIso: String(row.start_at),
      endIso: String(row.end_at),
      details:
        row.type_rdv === 'telephone'
          ? `Appel téléphonique${((row.client_phone as string | null) ?? extras?.telephone) ? ` — ${(row.client_phone as string | null) ?? extras?.telephone}` : ''}`
          : meetLink
            ? `Visio : ${meetLink}`
            : '',
      location:
        row.type_rdv === 'telephone'
          ? ((row.client_phone as string | null) ?? extras?.telephone ?? undefined)
          : meetLink || undefined,
    }),
  };
}

export async function reserveDiscoveryCall(input: ReserveInput): Promise<ReserveResult> {
  if (input.website?.trim()) {
    return {
      ok: true,
      manageToken: 'ok',
      status: 'confirme',
      meetStatus: 'success',
      meetLink: null,
      startAt: input.startAt,
      endAt: input.endAt,
    };
  }

  const prenom = clip(input.prenom, FIELD_MAX.prenom);
  const nom = clip(input.nom, FIELD_MAX.nom);
  const email = clip(input.email, FIELD_MAX.email).toLowerCase();
  const entreprise = clip(input.entreprise, FIELD_MAX.entreprise);
  const notes = clip(input.notes, FIELD_MAX.notes);
  const topic = isBookingTopic(input.topic) ? input.topic : 'autre';
  const typeRdv = input.typeRdv === 'telephone' ? 'telephone' : 'visio';
  const telephone = clip(input.telephone, FIELD_MAX.telephone);

  if (!prenom || !nom || !email || !entreprise) {
    return { ok: false, error: 'Merci de renseigner prénom, nom, email et entreprise.' };
  }
  if (!validEmail(email)) return { ok: false, error: 'Adresse email invalide.' };
  if (typeRdv === 'telephone' && !telephone) {
    return { ok: false, error: 'Merci d’indiquer un numéro de téléphone pour un rendez-vous par téléphone.' };
  }

  const ip = input.ip || 'unknown';
  if (!checkRateLimit(`rdv:ip:${ip}`, 8, 60 * 60_000).ok || !checkRateLimit(`rdv:email:${email}`, 4, 60 * 60_000).ok) {
    return { ok: false, error: 'Trop de tentatives. Réessayez dans quelques minutes.' };
  }

  const start = new Date(input.startAt);
  const end = new Date(input.endAt);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end <= start) {
    return { ok: false, error: 'Créneau invalide.' };
  }
  const durationMin = Math.round((end.getTime() - start.getTime()) / 60_000);
  if (durationMin !== BOOKING_DURATION_MINUTES) {
    return { ok: false, error: `La durée du rendez-vous doit être de ${SITE_RDV_DUREE_LONGUE}.` };
  }

  const settings = await loadBookingSettings();
  if (!settings.bookingEnabled) {
    return { ok: false, error: 'Les réservations sont temporairement suspendues.' };
  }
  if (!(await isGoogleBookingReady())) {
    return { ok: false, error: "L'agenda n'est pas disponible pour le moment. Merci d'écrire à contact@laureolivie.fr." };
  }

  const eligible = await isSlotCurrentlyAvailable(start.toISOString(), end.toISOString());
  if (!eligible) {
    return { ok: false, error: "Ce créneau n'est plus disponible. Merci d'en choisir un autre.", code: 'SLOT_TAKEN' };
  }

  const supabase = createAdminClient();
  const meetRequestId = newMeetRequestId();
  const idempotencyKey = clip(input.idempotencyKey, 80) || null;

  let prospectId: string | null = null;
  const { data: prospect } = await supabase
    .from('prospects')
    .insert({
      nom,
      prenom,
      email,
      telephone: telephone || null,
      entreprise,
      fonction: clip(input.fonction, FIELD_MAX.fonction) || null,
      personnes_concernees: input.personnes || null,
      projet: notes || topicLabel(topic),
      source_page: clip(input.sourcePage, 300) || null,
      pipeline_etape: 'rdv_programme',
      secteur: 'btp',
    })
    .select('id')
    .single();
  prospectId = prospect?.id ?? null;

  const { data: heldId, error: holdErr } = await supabase.rpc('booking_hold_slot', {
    p_start: start.toISOString(),
    p_end: end.toISOString(),
    p_buffer_before: settings.bufferBeforeMinutes,
    p_buffer_after: settings.bufferAfterMinutes,
    p_hold_minutes: settings.holdMinutes,
    p_client_name: `${prenom} ${nom}`,
    p_client_email: email,
    p_client_phone: telephone || null,
    p_client_message: notes || null,
    p_idempotency_key: idempotencyKey,
    p_meet_request_id: meetRequestId,
    p_source_page: clip(input.sourcePage, 300) || null,
    p_topic: topic,
    p_ville: clip(input.ville, FIELD_MAX.ville) || null,
    p_prospect_id: prospectId,
  });

  if (holdErr || !heldId) {
    const taken = /SLOT_TAKEN|exclusion/i.test(holdErr?.message || '');
    return {
      ok: false,
      error: taken
        ? "Ce créneau vient d'être réservé. Merci d'en choisir un autre."
        : holdErr?.message || 'Impossible de bloquer ce créneau.',
      code: taken ? 'SLOT_TAKEN' : 'HOLD_FAILED',
    };
  }

  const appointmentId = String(heldId);
  const { data: held } = await supabase.from('appointments').select('*').eq('id', appointmentId).single();
  if (held?.status === 'confirme' && held.manage_token_hash) {
    const existingToken = manageTokenFromRow(held as Record<string, unknown>);
    if (existingToken) {
      return {
        ok: true,
        manageToken: existingToken,
        status: 'confirme',
        meetStatus:
          held.type_rdv === 'telephone'
            ? 'success'
            : held.meet_status === 'success'
              ? 'success'
              : held.meet_link
                ? 'success'
                : 'pending',
        meetLink: held.type_rdv === 'telephone' ? null : ((held.meet_link as string | null) ?? null),
        startAt: String(held.start_at),
        endAt: String(held.end_at),
      };
    }
    return {
      ok: false,
      error: 'Cette réservation a déjà été enregistrée. Consultez votre email de confirmation.',
    };
  }

  await supabase.from('appointments').update({ status: 'creation', type_rdv: typeRdv }).eq('id', appointmentId);

  const googleBusy = await queryGoogleFreeBusy(start, end);
  if (!googleBusy.ok) {
    await supabase
      .from('appointments')
      .update({ status: 'sync_a_verifier', google_sync_error: googleBusy.error })
      .eq('id', appointmentId);
    return {
      ok: false,
      error: "La disponibilité n'a pas pu être revérifiée. Aucun créneau n'a été confirmé.",
    };
  }
  const conflict = googleBusy.busy.some((b) => start < b.end && b.start < end);
  if (conflict) {
    await supabase.from('appointments').update({ status: 'echec', hold_expires_at: null }).eq('id', appointmentId);
    return { ok: false, error: "Ce créneau n'est plus disponible. Merci d'en choisir un autre.", code: 'SLOT_TAKEN' };
  }

  const eventId = googleEventIdForAppointment(appointmentId);
  const requestId = String(held?.meet_request_id || meetRequestId);
  let created = await createGoogleMeetEvent({
    eventId,
    requestId,
    startAt: start.toISOString(),
    endAt: end.toISOString(),
    attendeeEmail: email,
    attendeeName: `${prenom} ${nom}`,
    description: publicDescription({ topic, notes, typeRdv }),
    withMeet: typeRdv === 'visio',
    location: typeRdv === 'telephone' ? telephone || undefined : undefined,
  });

  if (!created.ok && created.retryable) {
    await sleep(1200);
    const existing = await getGoogleEvent(eventId);
    created = existing.ok ? existing : await createGoogleMeetEvent({
      eventId,
      requestId,
      startAt: start.toISOString(),
      endAt: end.toISOString(),
      attendeeEmail: email,
      attendeeName: `${prenom} ${nom}`,
      description: publicDescription({ topic, notes, typeRdv }),
      withMeet: typeRdv === 'visio',
      location: typeRdv === 'telephone' ? telephone || undefined : undefined,
    });
  }

  if (typeRdv === 'telephone' && created.ok) {
    created = { ...created, meetLink: undefined, meetStatus: 'success' };
  }

  if (!created.ok) {
    const existing = await getGoogleEvent(eventId);
    if (!existing.ok) {
      await supabase
        .from('appointments')
        .update({
          status: 'sync_a_verifier',
          google_sync_error: created.error,
          meet_status: 'failure',
        })
        .eq('id', appointmentId);
      const failToken = generateManageToken();
      await supabase
        .from('appointments')
        .update({
          manage_token_hash: hashManageToken(failToken),
          manage_token_encrypted: encryptSecret(failToken),
          manage_token_expires_at: new Date(end.getTime() + 90 * 24 * 3600_000).toISOString(),
        })
        .eq('id', appointmentId);
      await sendBookingAdminEmail(
        toEmailPayload(
          { ...(held ?? {}), start_at: start.toISOString(), end_at: end.toISOString(), client_email: email, client_name: `${prenom} ${nom}`, type_rdv: typeRdv, client_phone: telephone || null },
          failToken,
          { prenom, nom, email, entreprise, topic, notes, sourcePage: input.sourcePage, meetPending: typeRdv === 'visio', typeRdv, telephone: telephone || null },
        ),
      );
      return {
        ok: false,
        error:
          typeRdv === 'telephone'
            ? "La réservation n'a pas pu être finalisée dans l'agenda. L'équipe a été informée. Merci d'écrire à contact@laureolivie.fr."
            : "La réservation n'a pas pu être finalisée dans l'agenda. Aucun lien Google Meet n'a été inventé. L'équipe a été informée. Merci d'écrire à contact@laureolivie.fr.",
      };
    }
    created = existing;
  }

  let meetLink = typeRdv === 'visio' ? created.meetLink : undefined;
  let meetStatus = typeRdv === 'telephone' ? 'success' : created.meetStatus;
  if (typeRdv === 'visio' && !meetLink && created.eventId) {
    const polled = await pollMeetLink(created.eventId);
    meetLink = polled.meetLink;
    meetStatus = meetLink ? 'success' : polled.pending ? 'pending' : 'failure';
  }

  const manageToken = generateManageToken();
  const status =
    typeRdv === 'telephone'
      ? 'confirme'
      : meetStatus === 'success'
        ? 'confirme'
        : meetStatus === 'pending'
          ? 'attente_meet'
          : 'sync_a_verifier';

  await supabase
    .from('appointments')
    .update({
      status,
      google_event_id: created.eventId ?? eventId,
      meet_link: meetLink ?? null,
      meet_status: meetStatus,
      manage_token_hash: hashManageToken(manageToken),
      manage_token_encrypted: encryptSecret(manageToken),
      manage_token_expires_at: new Date(end.getTime() + 90 * 24 * 3600_000).toISOString(),
      hold_expires_at: null,
      type_rdv: typeRdv,
    })
    .eq('id', appointmentId);

  const { data: finalRow } = await supabase.from('appointments').select('*').eq('id', appointmentId).single();
  const payload = toEmailPayload(finalRow ?? held ?? {}, manageToken, {
    prenom,
    nom,
    email,
    entreprise,
    fonction: input.fonction,
    telephone: input.telephone,
    ville: input.ville,
    personnes: input.personnes,
    topic,
    notes,
    sourcePage: input.sourcePage,
    meetLink: meetLink ?? null,
  });

  if (!finalRow?.confirmation_email_sent_at) {
    await sendBookingConfirmationEmail(payload);
    await supabase
      .from('appointments')
      .update({ confirmation_email_sent_at: new Date().toISOString() })
      .eq('id', appointmentId);
  }
  if (!finalRow?.admin_email_sent_at) {
    await sendBookingAdminEmail(payload);
    await supabase
      .from('appointments')
      .update({ admin_email_sent_at: new Date().toISOString() })
      .eq('id', appointmentId);
  }

  return {
    ok: true,
    manageToken,
    status,
    meetStatus,
    meetLink: meetLink ?? null,
    startAt: start.toISOString(),
    endAt: end.toISOString(),
  };
}

export function manageTokenFromRow(row: Record<string, unknown>): string | null {
  if (typeof row.manage_token_encrypted === 'string' && row.manage_token_encrypted) {
    try {
      return decryptSecret(row.manage_token_encrypted);
    } catch {
      /* ignore */
    }
  }
  if (typeof row.manage_token === 'string' && row.manage_token) return row.manage_token;
  return null;
}

export async function getAppointmentByManageToken(token: string) {
  if (!token?.trim() || token.trim().length < 8) return null;
  const supabase = createAdminClient();
  const hash = hashManageToken(token.trim());
  const byHash = await supabase.from('appointments').select('*').eq('manage_token_hash', hash).maybeSingle();
  const row = (byHash.data as Record<string, unknown> | null)
    ?? ((await supabase.from('appointments').select('*').eq('manage_token', token.trim()).maybeSingle()).data as Record<string, unknown> | null);
  if (!row) return null;
  if (typeof row.manage_token_expires_at === 'string' && new Date(row.manage_token_expires_at).getTime() < Date.now()) {
    return null;
  }
  return row;
}

export async function refreshMeetStatus(token: string) {
  const appt = await getAppointmentByManageToken(token);
  if (!appt) return null;
  const eventId = appt.google_event_id ? String(appt.google_event_id) : null;
  if (!eventId) return appt;
  if (appt.type_rdv === 'telephone') return appt;
  if (appt.meet_link && appt.meet_status === 'success') return appt;
  const ev = await getGoogleEvent(eventId);
  if (ev.meetLink) {
    const supabase = createAdminClient();
    await supabase
      .from('appointments')
      .update({
        meet_link: ev.meetLink,
        meet_status: 'success',
        status: appt.status === 'attente_meet' ? 'confirme' : appt.status,
      })
      .eq('id', appt.id);
    return { ...appt, meet_link: ev.meetLink, meet_status: 'success', status: 'confirme' };
  }
  return appt;
}

export async function cancelAppointmentById(appointmentId: string, tokenForEmail?: string): Promise<{ ok: boolean; error?: string }> {
  const supabase = createAdminClient();
  const { data: appt } = await supabase.from('appointments').select('*').eq('id', appointmentId).maybeSingle();
  if (!appt) return { ok: false, error: 'Rendez-vous introuvable.' };
  const token = tokenForEmail || manageTokenFromRow(appt as Record<string, unknown>) || '';
  return finalizeCancellation(appt as Record<string, unknown>, token);
}

async function finalizeCancellation(
  appt: Record<string, unknown>,
  token: string,
): Promise<{ ok: boolean; error?: string }> {
  if (appt.status === 'annule') return { ok: true };

  const supabase = createAdminClient();
  await supabase.from('appointments').update({ status: 'annulation' }).eq('id', appt.id);

  if (appt.google_event_id) {
    const del = await deleteGoogleEvent(String(appt.google_event_id));
    if (!del.ok) {
      await supabase
        .from('appointments')
        .update({ status: 'sync_a_verifier', google_sync_error: del.error })
        .eq('id', appt.id);
      return { ok: false, error: "L'annulation n'a pas pu être synchronisée. Merci de réessayer." };
    }
  }

  await supabase
    .from('appointments')
    .update({ status: 'annule', reminder_sent_at: null, reminder_h1_sent_at: null })
    .eq('id', appt.id);

  if (token) {
    const payload = toEmailPayload(appt, token);
    await sendBookingChangeEmail(payload, 'cancelled', 'client');
    await sendBookingChangeEmail(payload, 'cancelled', 'admin');
  }
  return { ok: true };
}

export async function cancelAppointmentByManageToken(token: string): Promise<{ ok: boolean; error?: string }> {
  const appt = await getAppointmentByManageToken(token);
  if (!appt) return { ok: false, error: 'Rendez-vous introuvable.' };
  return finalizeCancellation(appt, token);
}

export async function rescheduleAppointmentById(params: {
  appointmentId: string;
  startAt: string;
  endAt: string;
}): Promise<{ ok: boolean; error?: string }> {
  const supabase = createAdminClient();
  const { data: appt } = await supabase.from('appointments').select('*').eq('id', params.appointmentId).maybeSingle();
  if (!appt) return { ok: false, error: 'Rendez-vous introuvable.' };
  const token = manageTokenFromRow(appt as Record<string, unknown>);
  if (!token) return { ok: false, error: 'Jeton de gestion introuvable pour ce rendez-vous.' };
  return rescheduleAppointmentByManageToken({
    token,
    startAt: params.startAt,
    endAt: params.endAt,
  });
}

export async function rescheduleAppointmentByManageToken(params: {
  token: string;
  startAt: string;
  endAt: string;
}): Promise<{ ok: boolean; error?: string }> {
  const appt = await getAppointmentByManageToken(params.token);
  if (!appt) return { ok: false, error: 'Rendez-vous introuvable.' };
  if (appt.status === 'annule') return { ok: false, error: 'Ce rendez-vous est annulé.' };

  const eligible = await isSlotCurrentlyAvailable(params.startAt, params.endAt);
  if (!eligible) return { ok: false, error: "Ce créneau n'est plus disponible." };

  const supabase = createAdminClient();
  const settings = await loadBookingSettings();
  const previousStatus = String(appt.status || 'confirme');
  await supabase.from('appointments').update({ status: 'modification' }).eq('id', appt.id);

  const { data: holdId, error: holdErr } = await supabase.rpc('booking_hold_slot', {
    p_start: params.startAt,
    p_end: params.endAt,
    p_buffer_before: settings.bufferBeforeMinutes,
    p_buffer_after: settings.bufferAfterMinutes,
    p_hold_minutes: settings.holdMinutes,
    p_client_name: 'HOLD_RESCHEDULE',
    p_client_email: 'hold-reschedule@invalid.local',
    p_client_phone: null,
    p_client_message: null,
    p_idempotency_key: `reschedule-${String(appt.id)}-${params.startAt}`,
    p_meet_request_id: `hold-${String(appt.id)}`,
    p_source_page: null,
    p_topic: null,
    p_ville: null,
    p_prospect_id: null,
    p_exclude_id: appt.id,
  });
  if (holdErr || !holdId) {
    await supabase.from('appointments').update({ status: previousStatus }).eq('id', appt.id);
    return { ok: false, error: "Ce créneau n'est plus disponible." };
  }

  const googleBusy = await queryGoogleFreeBusy(new Date(params.startAt), new Date(params.endAt));
  if (!googleBusy.ok) {
    await supabase.from('appointments').delete().eq('id', holdId);
    await supabase.from('appointments').update({ status: previousStatus }).eq('id', appt.id);
    return { ok: false, error: "La disponibilité n'a pas pu être vérifiée." };
  }
  const currentStart = new Date(String(appt.start_at));
  const currentEnd = new Date(String(appt.end_at));
  const conflict = googleBusy.busy.some((b) => {
    const overlapsNew = new Date(params.startAt) < b.end && b.start < new Date(params.endAt);
    const isCurrentEvent = b.start < currentEnd && currentStart < b.end;
    return overlapsNew && !isCurrentEvent;
  });
  if (conflict) {
    await supabase.from('appointments').delete().eq('id', holdId);
    await supabase.from('appointments').update({ status: previousStatus }).eq('id', appt.id);
    return { ok: false, error: "Ce créneau n'est plus disponible." };
  }

  if (appt.google_event_id) {
    const updated = await updateGoogleEventTime({
      eventId: String(appt.google_event_id),
      startAt: params.startAt,
      endAt: params.endAt,
    });
    if (!updated.ok) {
      await supabase.from('appointments').delete().eq('id', holdId);
      await supabase.from('appointments').update({ status: previousStatus }).eq('id', appt.id);
      return { ok: false, error: "La modification n'a pas pu être enregistrée dans l'agenda." };
    }
    await supabase
      .from('appointments')
      .update({
        start_at: params.startAt,
        end_at: params.endAt,
        status: 'confirme',
        reminder_sent_at: null,
        reminder_h1_sent_at: null,
        meet_link: updated.meetLink || appt.meet_link,
        buffer_before_minutes: settings.bufferBeforeMinutes,
        buffer_after_minutes: settings.bufferAfterMinutes,
      })
      .eq('id', appt.id);
  } else {
    await supabase.from('appointments').delete().eq('id', holdId);
    await supabase.from('appointments').update({ status: previousStatus }).eq('id', appt.id);
    return { ok: false, error: "L'événement agenda est introuvable." };
  }

  await supabase.from('appointments').delete().eq('id', holdId);

  const payload = toEmailPayload({ ...appt, start_at: params.startAt, end_at: params.endAt }, params.token);
  await sendBookingChangeEmail(payload, 'modified', 'client');
  await sendBookingChangeEmail(payload, 'modified', 'admin');
  return { ok: true };
}

export async function reconcilePendingMeetLinks(): Promise<{ checked: number; updated: number }> {
  const supabase = createAdminClient();
  const { data } = await supabase
    .from('appointments')
    .select('id, google_event_id, meet_status, status')
    .in('status', ['attente_meet', 'sync_a_verifier', 'creation'])
    .limit(40);

  let updated = 0;
  for (const row of data ?? []) {
    if (!row.google_event_id) {
      const existing = await getGoogleEvent(googleEventIdForAppointment(String(row.id)));
      if (existing.ok && existing.eventId) {
        await supabase
          .from('appointments')
          .update({
            google_event_id: existing.eventId,
            meet_link: existing.meetLink ?? null,
            meet_status: existing.meetStatus,
            status: existing.meetLink ? 'confirme' : 'attente_meet',
          })
          .eq('id', row.id);
        updated += 1;
      }
      continue;
    }
    const ev = await getGoogleEvent(String(row.google_event_id));
    if (ev.meetLink) {
      await supabase
        .from('appointments')
        .update({ meet_link: ev.meetLink, meet_status: 'success', status: 'confirme' })
        .eq('id', row.id);
      updated += 1;
    }
  }
  return { checked: data?.length ?? 0, updated };
}
