import 'server-only';
import { google, type calendar_v3 } from 'googleapis';
import { createAdminClient } from '@/lib/supabase/admin';
import { decryptSecret, encryptSecret } from '@/lib/booking/crypto';

export const GOOGLE_BOOKING_SCOPES = [
  'https://www.googleapis.com/auth/calendar.events',
  'https://www.googleapis.com/auth/calendar.freebusy',
  'https://www.googleapis.com/auth/calendar.calendarlist.readonly',
] as const;

export type GoogleBusyInterval = { start: Date; end: Date };

export type GoogleConnectionPublic = {
  configured: boolean;
  oauthReady: boolean;
  status: 'disconnected' | 'connected' | 'revoked' | 'error' | 'service_account';
  accountEmail: string | null;
  writeCalendarId: string | null;
  busyCalendarIds: string[];
  lastSyncAt: string | null;
  lastError: string | null;
  calendars: { id: string; summary: string; primary?: boolean }[];
};

type ConnectionRow = {
  google_account_email: string | null;
  refresh_token_encrypted: string | null;
  access_token_encrypted: string | null;
  access_token_expires_at: string | null;
  write_calendar_id: string | null;
  busy_calendar_ids: string[] | null;
  status: string | null;
  last_sync_at: string | null;
  last_error: string | null;
};

function oauthEnv() {
  const clientId = process.env.GOOGLE_OAUTH_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_OAUTH_CLIENT_SECRET?.trim();
  const redirect = process.env.GOOGLE_OAUTH_REDIRECT_URI?.trim();
  return { clientId, clientSecret, redirect, ready: Boolean(clientId && clientSecret) };
}

export function googleOAuthRedirectUri(): string {
  const env = oauthEnv();
  if (env.redirect) return env.redirect;
  const base = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.laureolivie.fr').replace(/\/$/, '');
  return `${base}/api/booking/google/callback`;
}

export function createOAuthClient() {
  const { clientId, clientSecret, ready } = oauthEnv();
  if (!ready || !clientId || !clientSecret) return null;
  return new google.auth.OAuth2(clientId, clientSecret, googleOAuthRedirectUri());
}

async function loadConnection(): Promise<ConnectionRow | null> {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('booking_google_connection')
      .select('*')
      .eq('id', 'default')
      .maybeSingle();
    if (error || !data) return null;
    return data as ConnectionRow;
  } catch {
    return null;
  }
}

async function saveConnection(patch: Record<string, unknown>) {
  const supabase = createAdminClient();
  await supabase
    .from('booking_google_connection')
    .update({ ...patch, updated_at: new Date().toISOString() })
    .eq('id', 'default');
}

function serviceAccountAuth() {
  const credsJson = process.env.GOOGLE_CALENDAR_CREDENTIALS_JSON;
  const calendarId = process.env.GOOGLE_CALENDAR_ID;
  if (!credsJson || !calendarId) return null;
  try {
    const credentials = JSON.parse(credsJson);
    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: [
        'https://www.googleapis.com/auth/calendar',
        'https://www.googleapis.com/auth/calendar.events',
      ],
    });
    return { auth, calendarId };
  } catch {
    return null;
  }
}

export async function getGoogleConnectionPublic(): Promise<GoogleConnectionPublic> {
  const oauth = oauthEnv();
  const row = await loadConnection();
  const sa = serviceAccountAuth();
  const calendars = row?.status === 'connected' ? await listGoogleCalendarsSafe() : [];

  if (row?.status === 'connected' && row.refresh_token_encrypted) {
    return {
      configured: true,
      oauthReady: oauth.ready,
      status: 'connected',
      accountEmail: row.google_account_email,
      writeCalendarId: row.write_calendar_id,
      busyCalendarIds: row.busy_calendar_ids ?? [],
      lastSyncAt: row.last_sync_at,
      lastError: row.last_error,
      calendars,
    };
  }

  if (sa) {
    return {
      configured: true,
      oauthReady: oauth.ready,
      status: 'service_account',
      accountEmail: null,
      writeCalendarId: sa.calendarId,
      busyCalendarIds: [sa.calendarId],
      lastSyncAt: row?.last_sync_at ?? null,
      lastError: row?.last_error ?? null,
      calendars: [],
    };
  }

  return {
    configured: false,
    oauthReady: oauth.ready,
    status: (row?.status as GoogleConnectionPublic['status']) || 'disconnected',
    accountEmail: row?.google_account_email ?? null,
    writeCalendarId: row?.write_calendar_id ?? null,
    busyCalendarIds: row?.busy_calendar_ids ?? [],
    lastSyncAt: row?.last_sync_at ?? null,
    lastError: row?.last_error ?? null,
    calendars,
  };
}

async function oauthCalendarClient(): Promise<{
  calendar: calendar_v3.Calendar;
  writeCalendarId: string;
  busyCalendarIds: string[];
} | null> {
  const row = await loadConnection();
  const oauth = createOAuthClient();
  if (!row?.refresh_token_encrypted || !oauth) return null;
  try {
    const refresh = decryptSecret(row.refresh_token_encrypted);
    oauth.setCredentials({ refresh_token: refresh });
    const token = await oauth.getAccessToken();
    if (!token.token) {
      await saveConnection({ status: 'revoked', last_error: 'Autorisation Google révoquée ou expirée.' });
      return null;
    }
    let previousAccess: string | null = null;
    if (row.access_token_encrypted) {
      try {
        previousAccess = decryptSecret(row.access_token_encrypted);
      } catch {
        previousAccess = null;
      }
    }
    if (token.token !== previousAccess) {
      await saveConnection({
        access_token_encrypted: encryptSecret(token.token),
        access_token_expires_at: oauth.credentials.expiry_date
          ? new Date(oauth.credentials.expiry_date).toISOString()
          : null,
        status: 'connected',
        last_error: null,
      });
    }
    const writeCalendarId = row.write_calendar_id || 'primary';
    const busy = row.busy_calendar_ids?.length ? row.busy_calendar_ids : [writeCalendarId];
    return {
      calendar: google.calendar({ version: 'v3', auth: oauth }),
      writeCalendarId,
      busyCalendarIds: busy,
    };
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Erreur OAuth Google';
    const revoked = /invalid_grant|unauthorized|revoked/i.test(msg);
    await saveConnection({
      status: revoked ? 'revoked' : 'error',
      last_error: revoked ? 'Autorisation Google révoquée. Reconnectez le compte.' : msg,
    });
    return null;
  }
}

function googleApiError(e: unknown): { code?: number; message: string } {
  const err = e as {
    code?: number | string;
    message?: string;
    response?: { status?: number; data?: { error?: { message?: string } } };
  };
  const rawCode = err.response?.status ?? err.code;
  const code = typeof rawCode === 'number' ? rawCode : Number(rawCode);
  const message =
    err.response?.data?.error?.message ||
    err.message ||
    'Erreur Google Agenda';
  return { code: Number.isFinite(code) ? code : undefined, message };
}

async function calendarClient(): Promise<{
  calendar: calendar_v3.Calendar;
  writeCalendarId: string;
  busyCalendarIds: string[];
  mode: 'oauth' | 'service_account';
} | null> {
  const row = await loadConnection();
  const oauth = await oauthCalendarClient();
  if (oauth) return { ...oauth, mode: 'oauth' };
  // Un compte organisateur déjà connecté doit écrire via OAuth : un compte de
  // service Gmail ne peut ni inviter le participant ni créer de lien Meet.
  if (row?.refresh_token_encrypted && row.status === 'connected') {
    return null;
  }
  const sa = serviceAccountAuth();
  if (!sa) return null;
  return {
    calendar: google.calendar({ version: 'v3', auth: sa.auth }),
    writeCalendarId: sa.calendarId,
    busyCalendarIds: [sa.calendarId],
    mode: 'service_account',
  };
}

export async function isGoogleBookingReady(): Promise<boolean> {
  const client = await calendarClient();
  return Boolean(client);
}

export async function queryGoogleFreeBusy(
  timeMin: Date,
  timeMax: Date,
): Promise<{ ok: true; busy: GoogleBusyInterval[] } | { ok: false; error: string }> {
  const client = await calendarClient();
  if (!client) {
    return { ok: false, error: 'Agenda Google non connecté.' };
  }
  try {
    const res = await client.calendar.freebusy.query({
      requestBody: {
        timeMin: timeMin.toISOString(),
        timeMax: timeMax.toISOString(),
        timeZone: 'Europe/Paris',
        items: client.busyCalendarIds.map((id) => ({ id })),
      },
    });
    const calendars = res.data.calendars ?? {};
    const busy: GoogleBusyInterval[] = [];
    for (const id of client.busyCalendarIds) {
      const cal = calendars[id];
      if (!cal) {
        return { ok: false, error: `Calendrier indisponible : ${id}` };
      }
      if (cal.errors?.length) {
        return { ok: false, error: `Impossible de lire le calendrier ${id}.` };
      }
      for (const b of cal.busy ?? []) {
        if (b.start && b.end) busy.push({ start: new Date(b.start), end: new Date(b.end) });
      }
    }
    const supabase = createAdminClient();
    await supabase
      .from('booking_google_connection')
      .update({ last_sync_at: new Date().toISOString(), last_error: null })
      .eq('id', 'default');
    return { ok: true, busy };
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Erreur FreeBusy';
    return { ok: false, error: msg };
  }
}

export type CreateMeetEventInput = {
  eventId: string;
  requestId: string;
  startAt: string;
  endAt: string;
  attendeeEmail: string;
  attendeeName: string;
  description: string;
  withMeet?: boolean;
  location?: string;
};

export type MeetEventResult = {
  ok: boolean;
  eventId?: string;
  meetLink?: string;
  meetStatus: 'pending' | 'success' | 'failure';
  error?: string;
  retryable?: boolean;
};

function extractMeetLink(data: calendar_v3.Schema$Event | undefined): string | undefined {
  const uri = data?.conferenceData?.entryPoints?.find((e) => e.entryPointType === 'video')?.uri;
  if (uri && /^https:\/\/meet\.google\.com\//.test(uri)) return uri;
  const hangout = data?.hangoutLink;
  if (hangout && /^https:\/\/meet\.google\.com\//.test(hangout)) return hangout;
  return undefined;
}

export async function createGoogleMeetEvent(input: CreateMeetEventInput): Promise<MeetEventResult> {
  const client = await calendarClient();
  if (!client) return { ok: false, meetStatus: 'failure', error: 'Agenda Google non connecté.' };

  try {
    const withMeet = input.withMeet !== false;
    const inviteAttendee = client.mode === 'oauth';
    const res = await client.calendar.events.insert({
      calendarId: client.writeCalendarId,
      conferenceDataVersion: withMeet ? 1 : 0,
      sendUpdates: inviteAttendee ? 'all' : 'none',
      requestBody: {
        id: input.eventId,
        summary: `Rendez-vous découverte — ${input.attendeeName}`,
        description: input.description,
        ...(input.location ? { location: input.location } : {}),
        start: { dateTime: input.startAt, timeZone: 'Europe/Paris' },
        end: { dateTime: input.endAt, timeZone: 'Europe/Paris' },
        ...(inviteAttendee
          ? { attendees: [{ email: input.attendeeEmail, displayName: input.attendeeName }] }
          : {}),
        ...(withMeet
          ? {
              conferenceData: {
                createRequest: {
                  requestId: input.requestId,
                  conferenceSolutionKey: { type: 'hangoutsMeet' },
                },
              },
            }
          : {}),
        reminders: { useDefault: true },
      },
    });
    const meetLink = withMeet ? extractMeetLink(res.data) : undefined;
    return {
      ok: true,
      eventId: res.data.id ?? input.eventId,
      meetLink,
      meetStatus: withMeet ? (meetLink ? 'success' : 'pending') : 'success',
    };
  } catch (e: unknown) {
    const err = googleApiError(e);
    if (err.code === 409) {
      const existing = await getGoogleEvent(input.eventId);
      if (existing.ok) return existing;
    }
    const retryable = err.code === 429 || (typeof err.code === 'number' && err.code >= 500);
    return {
      ok: false,
      meetStatus: 'failure',
      error: err.message || 'Création Google Agenda impossible',
      retryable,
    };
  }
}

export async function getGoogleEvent(eventId: string): Promise<MeetEventResult> {
  const client = await calendarClient();
  if (!client) return { ok: false, meetStatus: 'failure', error: 'Agenda Google non connecté.' };
  try {
    const res = await client.calendar.events.get({
      calendarId: client.writeCalendarId,
      eventId,
    });
    if (res.data.status === 'cancelled') {
      return { ok: false, meetStatus: 'failure', error: 'Événement annulé dans Google Agenda.' };
    }
    const meetLink = extractMeetLink(res.data);
    return {
      ok: true,
      eventId: res.data.id ?? eventId,
      meetLink,
      meetStatus: meetLink ? 'success' : 'pending',
    };
  } catch (e) {
    return {
      ok: false,
      meetStatus: 'failure',
      error: e instanceof Error ? e.message : 'Lecture événement impossible',
    };
  }
}

export async function updateGoogleEventTime(params: {
  eventId: string;
  startAt: string;
  endAt: string;
}): Promise<MeetEventResult> {
  const client = await calendarClient();
  if (!client) return { ok: false, meetStatus: 'failure', error: 'Agenda Google non connecté.' };
  try {
    const res = await client.calendar.events.patch({
      calendarId: client.writeCalendarId,
      eventId: params.eventId,
      sendUpdates: 'all',
      requestBody: {
        start: { dateTime: params.startAt, timeZone: 'Europe/Paris' },
        end: { dateTime: params.endAt, timeZone: 'Europe/Paris' },
      },
    });
    const meetLink = extractMeetLink(res.data);
    return {
      ok: true,
      eventId: params.eventId,
      meetLink,
      meetStatus: meetLink ? 'success' : 'pending',
    };
  } catch (e) {
    return {
      ok: false,
      meetStatus: 'failure',
      error: e instanceof Error ? e.message : 'Mise à jour Google impossible',
    };
  }
}

export async function deleteGoogleEvent(eventId: string): Promise<{ ok: boolean; error?: string }> {
  const client = await calendarClient();
  if (!client) return { ok: false, error: 'Agenda Google non connecté.' };
  try {
    await client.calendar.events.delete({
      calendarId: client.writeCalendarId,
      eventId,
      sendUpdates: 'all',
    });
    return { ok: true };
  } catch (e: unknown) {
    const err = e as { code?: number; message?: string };
    if (err.code === 404 || err.code === 410) return { ok: true };
    return { ok: false, error: err.message ?? 'Annulation Google impossible' };
  }
}

async function listGoogleCalendarsSafe(): Promise<{ id: string; summary: string; primary?: boolean }[]> {
  const client = await oauthCalendarClient();
  if (!client) return [];
  try {
    const res = await client.calendar.calendarList.list({ minAccessRole: 'reader' });
    return (res.data.items ?? [])
      .filter((c) => c.id)
      .map((c) => ({
        id: c.id as string,
        summary: c.summary || (c.id as string),
        primary: Boolean(c.primary),
      }));
  } catch {
    return [];
  }
}

export async function persistOAuthTokens(params: {
  refreshToken: string;
  accessToken?: string | null;
  expiryDate?: number | null;
  email?: string | null;
  scopes?: string | null;
}) {
  const supabase = createAdminClient();
  await supabase.from('booking_google_connection').upsert({
    id: 'default',
    refresh_token_encrypted: encryptSecret(params.refreshToken),
    access_token_encrypted: params.accessToken ? encryptSecret(params.accessToken) : null,
    access_token_expires_at: params.expiryDate ? new Date(params.expiryDate).toISOString() : null,
    google_account_email: params.email ?? null,
    scopes: params.scopes ?? GOOGLE_BOOKING_SCOPES.join(' '),
    status: 'connected',
    connected_at: new Date().toISOString(),
    last_error: null,
    write_calendar_id: 'primary',
    busy_calendar_ids: ['primary'],
    updated_at: new Date().toISOString(),
  });
  const calendars = await listGoogleCalendarsSafe();
  const primaryId = calendars.find((c) => c.primary)?.id;
  if (primaryId) {
    await saveConnection({
      write_calendar_id: primaryId,
      busy_calendar_ids: [primaryId],
    });
  }
}

export async function disconnectGoogleOAuth() {
  const supabase = createAdminClient();
  await supabase
    .from('booking_google_connection')
    .update({
      refresh_token_encrypted: null,
      access_token_encrypted: null,
      access_token_expires_at: null,
      status: 'disconnected',
      last_error: null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', 'default');
}

export async function updateGoogleCalendarSelection(params: {
  writeCalendarId: string;
  busyCalendarIds: string[];
}) {
  const supabase = createAdminClient();
  const busy = params.busyCalendarIds.length ? params.busyCalendarIds : [params.writeCalendarId];
  await supabase
    .from('booking_google_connection')
    .update({
      write_calendar_id: params.writeCalendarId,
      busy_calendar_ids: busy,
      updated_at: new Date().toISOString(),
    })
    .eq('id', 'default');
}
