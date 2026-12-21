import { Resend } from 'resend';
import { CONTACT } from '@/lib/constants';
import { resolveCampaignRecipient } from '@/lib/email/campaign-redirect';
import { assertEmailReadyToSend } from '@/lib/email/unreplaced-vars';
import { resolveEmailMode, type EmailMode } from '@/lib/email/mode';
import { recordOrgEmailSend } from '@/lib/email/send-history';

export type OrgEmailSendResult =
  | {
      ok: true;
      mode: EmailMode;
      /** Identifiant prestataire si l’envoi réel a été accepté. Jamais une preuve de livraison. */
      providerId: string | null;
    }
  | { ok: false; mode: EmailMode; error: string };

function resolveFromAddress(): string {
  return (
    process.env.EMAIL_FROM?.trim() ||
    process.env.INVITATION_FROM_EMAIL?.trim() ||
    process.env.RESEND_FROM_EMAIL?.trim() ||
    'Laure Olivié <noreply@laureolivie.fr>'
  );
}

/**
 * Point d’envoi unique des e-mails organisme.
 * Ne journalise jamais le destinataire complet, le jeton ni le corps.
 */
export async function sendOrgEmail(params: {
  to: string;
  subject: string;
  html: string;
  text: string;
  idempotencyKey?: string;
}): Promise<OrgEmailSendResult> {
  const mode = resolveEmailMode();
  const to = resolveCampaignRecipient(params.to);

  try {
    assertEmailReadyToSend(params);
  } catch {
    return { ok: false, mode, error: 'E-mail incomplet : envoi bloqué.' };
  }

  if (mode === 'simulate') {
    recordOrgEmailSend({
      to,
      subject: params.subject,
      mode,
      ok: true,
      providerAccepted: false,
    });
    return { ok: true, mode, providerId: null };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    recordOrgEmailSend({
      to,
      subject: params.subject,
      mode,
      ok: false,
      providerAccepted: false,
    });
    return { ok: false, mode, error: 'Service d’envoi non configuré.' };
  }

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send(
      {
        from: resolveFromAddress(),
        replyTo: CONTACT.email,
        to,
        subject: params.subject,
        html: params.html,
        text: params.text,
      },
      params.idempotencyKey ? { idempotencyKey: params.idempotencyKey } : undefined
    );
    if (error) {
      recordOrgEmailSend({
        to,
        subject: params.subject,
        mode,
        ok: false,
        providerAccepted: false,
      });
      return { ok: false, mode, error: 'Le prestataire a refusé l’envoi.' };
    }
    recordOrgEmailSend({
      to,
      subject: params.subject,
      mode,
      ok: true,
      providerAccepted: Boolean(data?.id),
    });
    return { ok: true, mode, providerId: data?.id ?? null };
  } catch {
    console.error('[sendOrgEmail] échec prestataire');
    recordOrgEmailSend({
      to,
      subject: params.subject,
      mode,
      ok: false,
      providerAccepted: false,
    });
    return { ok: false, mode, error: 'Envoi temporairement impossible.' };
  }
}
