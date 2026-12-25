'use server';

import {
  cancelAppointmentByManageToken,
  getAppointmentByManageToken as loadByToken,
  rescheduleAppointmentByManageToken,
} from '@/lib/booking/reservations';

export type ManagedAppointment = {
  id: string;
  start_at: string;
  end_at: string;
  client_name: string;
  client_email: string;
  client_phone: string | null;
  status: string;
  meet_link: string | null;
  type_rdv: string | null;
  google_event_id: string | null;
};

export async function getAppointmentByManageToken(
  token: string,
): Promise<ManagedAppointment | null> {
  const data = await loadByToken(token);
  if (!data) return null;
  return {
    id: String(data.id),
    start_at: String(data.start_at),
    end_at: String(data.end_at),
    client_name: String(data.client_name ?? ''),
    client_email: String(data.client_email ?? ''),
    client_phone: (data.client_phone as string | null) ?? null,
    status: String(data.status),
    meet_link:
      data.meet_status === 'success' || (!data.meet_status && data.meet_link)
        ? ((data.meet_link as string | null) ?? null)
        : null,
    type_rdv: (data.type_rdv as string | null) ?? 'visio',
    google_event_id: (data.google_event_id as string | null) ?? null,
  };
}

export async function cancelAppointmentByToken(
  token: string,
): Promise<{ ok: boolean; error?: string }> {
  return cancelAppointmentByManageToken(token);
}

export async function rescheduleAppointmentByToken(params: {
  token: string;
  start_at: string;
  end_at: string;
}): Promise<{ ok: boolean; error?: string }> {
  return rescheduleAppointmentByManageToken({
    token: params.token,
    startAt: params.start_at,
    endAt: params.end_at,
  });
}
