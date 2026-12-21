import { render } from '@react-email/render';
import {
  InvitationApprenantEmail,
  invitationApprenantPreheader,
  invitationEmailSubject,
  invitationEmailSubjectNewFormation,
  invitationEmailText,
} from '@/emails/InvitationApprenantEmail';
import {
  InvitationFormateurEmail,
  invitationFormateurEmailText,
  invitationFormateurPreheader,
  invitationFormateurSubject,
} from '@/emails/InvitationFormateurEmail';
import { sendOrgEmail } from '@/lib/email/send-org-email';
import {
  buildLearnerInviteUrl,
  buildLoginUrl,
  buildTrainerInviteUrl,
  formatInvitationExpiryParis,
} from '@/lib/email/site-url';
import type { EmailMode } from '@/lib/email/mode';

export function buildInviteUrl(token: string): string {
  return buildLearnerInviteUrl(token);
}

export { buildLoginUrl };

export async function sendInvitationEmail(params: {
  to: string;
  formationTitle: string;
  token: string;
  firstName?: string | null;
  lastName?: string | null;
  sessionDateLabel?: string | null;
  accountAlreadyActive?: boolean;
  expiresAt?: string | null;
  subjectOverride?: string | null;
  preheader?: string | null;
  idempotencyKey?: string;
}): Promise<{ ok: true; mode: EmailMode; providerId: string | null } | { ok: false; error: string }> {
  const inviteUrl = buildInviteUrl(params.token);
  const loginUrl = buildLoginUrl();
  const payload = {
    formationTitle: params.formationTitle,
    inviteUrl,
    loginUrl,
    email: params.to,
    accountAlreadyActive: Boolean(params.accountAlreadyActive),
    firstName: params.firstName,
    lastName: params.lastName,
    sessionDateLabel: params.sessionDateLabel ?? null,
    expiresAtLabel: params.expiresAt ? formatInvitationExpiryParis(params.expiresAt) : null,
    preheader: params.preheader ?? invitationApprenantPreheader(),
  };

  const subject =
    params.subjectOverride?.trim() ||
    (params.accountAlreadyActive
      ? invitationEmailSubjectNewFormation(params.formationTitle)
      : invitationEmailSubject(params.formationTitle));

  try {
    const html = await render(InvitationApprenantEmail(payload));
    const sent = await sendOrgEmail({
      to: params.to,
      subject,
      html,
      text: invitationEmailText(payload),
      idempotencyKey: params.idempotencyKey,
    });
    if (!sent.ok) return { ok: false, error: sent.error };
    return { ok: true, mode: sent.mode, providerId: sent.providerId };
  } catch {
    console.error('[sendInvitationEmail] rendu impossible');
    return { ok: false, error: 'Préparation de l’e-mail impossible.' };
  }
}

export async function sendTrainerInvitationEmail(params: {
  to: string;
  token: string;
  firstName?: string | null;
  expiresAt: string;
  accountAlreadyActive?: boolean;
  subjectOverride?: string | null;
  preheader?: string | null;
  idempotencyKey?: string;
}): Promise<{ ok: true; mode: EmailMode; providerId: string | null } | { ok: false; error: string }> {
  const payload = {
    firstName: params.firstName,
    inviteUrl: buildTrainerInviteUrl(params.token),
    loginUrl: `${buildLoginUrl()}?next=${encodeURIComponent('/espace-formateurs')}`,
    expiresAtLabel: formatInvitationExpiryParis(params.expiresAt),
    accountAlreadyActive: Boolean(params.accountAlreadyActive),
    preheader: params.preheader ?? invitationFormateurPreheader(),
  };

  try {
    const html = await render(InvitationFormateurEmail(payload));
    const sent = await sendOrgEmail({
      to: params.to,
      subject: params.subjectOverride?.trim() || invitationFormateurSubject(),
      html,
      text: invitationFormateurEmailText(payload),
      idempotencyKey: params.idempotencyKey,
    });
    if (!sent.ok) return { ok: false, error: sent.error };
    return { ok: true, mode: sent.mode, providerId: sent.providerId };
  } catch {
    console.error('[sendTrainerInvitationEmail] rendu impossible');
    return { ok: false, error: 'Préparation de l’e-mail impossible.' };
  }
}
