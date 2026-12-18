import { createAdminClient } from '@/lib/supabase/admin';
import { getLmsAutomationSettings } from '@/lib/lms-automation-settings';
import { inviteOrResendApprenant } from '@/lib/invitation';

export type InviteSessionPersonToLmsResult =
  | {
      ok: true;
      status: 'cree' | 'deja_invite' | 'renvoye' | 'skipped';
      detail?: string;
      inviteUrl?: string;
      emailSent?: boolean;
      invitationId?: string;
    }
  | { ok: false; error: string };

function formatSessionDateFr(startsOn: string | null, endsOn: string | null): string | null {
  const key = endsOn ?? startsOn;
  if (!key) return null;
  return new Date(`${key}T12:00:00`).toLocaleDateString('fr-FR', {
    timeZone: 'Europe/Paris',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/**
 * Inscrit un participant de session ops au cours LMS lié au programme,
 * envoie l’invitation (si activée) et rattache profile_id sur training_people.
 */
export async function inviteSessionPersonToLms(params: {
  sessionId: string;
  person: { id: string; email: string; first_name: string; last_name: string };
  invitedBy: string;
  /** Action admin explicite : ignore le réglage d’automatisation. */
  force?: boolean;
  /** Si une invitation est déjà en attente, génère un nouveau lien copiable. */
  renewIfPending?: boolean;
}): Promise<InviteSessionPersonToLmsResult> {
  const settings = await getLmsAutomationSettings();
  if (!params.force && !settings.invitation_auto_enabled) {
    return { ok: true, status: 'skipped', detail: 'invitation_auto_disabled' };
  }

  const admin = createAdminClient();
  const { data: session, error: sErr } = await admin
    .from('training_sessions')
    .select('starts_on, ends_on, program_id')
    .eq('id', params.sessionId)
    .maybeSingle();

  if (sErr || !session) {
    return { ok: false, error: sErr?.message ?? 'Session introuvable' };
  }

  const programId = session.program_id as string | null;
  if (!programId) {
    return { ok: true, status: 'skipped', detail: 'no_lms_course_linked' };
  }

  const { data: program, error: progErr } = await admin
    .from('training_programs')
    .select('course_id')
    .eq('id', programId)
    .maybeSingle();
  if (progErr) {
    return { ok: false, error: progErr.message };
  }

  const courseId = (program?.course_id as string | null) ?? null;
  if (!courseId) {
    return { ok: true, status: 'skipped', detail: 'no_lms_course_linked' };
  }

  const sessionDateLabel = formatSessionDateFr(
    session.starts_on as string | null,
    session.ends_on as string | null,
  );

  const result = await inviteOrResendApprenant(
    {
      email: params.person.email,
      firstName: params.person.first_name,
      lastName: params.person.last_name,
      formationId: courseId,
      action: 'create',
      sessionDateLabel: sessionDateLabel ?? undefined,
    },
    params.invitedBy,
    { renewIfPending: Boolean(params.renewIfPending) },
  );

  if (!result.ok) {
    return { ok: false, error: result.error };
  }

  let finalResult = result;
  if (params.renewIfPending && result.status === 'deja_invite') {
    const renewed = await inviteOrResendApprenant(
      {
        email: params.person.email,
        firstName: params.person.first_name,
        lastName: params.person.last_name,
        formationId: courseId,
        action: 'resend',
        invitationId: result.invitationId,
        sessionDateLabel: sessionDateLabel ?? undefined,
      },
      params.invitedBy,
    );
    if (!renewed.ok) {
      return { ok: false, error: renewed.error };
    }
    finalResult = renewed;
  }

  const inviteMeta = {
    inviteUrl: finalResult.inviteUrl,
    emailSent: finalResult.emailSent,
    invitationId: finalResult.invitationId,
  };

  const email = params.person.email.trim().toLowerCase();
  const { data: profile } = await admin.from('profiles').select('id').eq('email', email).maybeSingle();
  if (profile?.id) {
    await admin
      .from('training_people')
      .update({ profile_id: profile.id, updated_at: new Date().toISOString() })
      .eq('id', params.person.id);
  }

  return { ok: true, status: finalResult.status, ...inviteMeta };
}
