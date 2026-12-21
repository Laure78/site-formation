import { render } from '@react-email/render';
import {
  SatisfactionJ1Email,
  satisfactionJ1EmailSubject,
  satisfactionJ1EmailText,
} from '@/emails/SatisfactionJ1Email';
import { QUESTIONNAIRE_SATISFACTION_URL } from '@/lib/questionnaire-satisfaction';
import { sendOrgEmail } from '@/lib/email/send-org-email';

export type SendSatisfactionJ1Params = {
  to: string;
  prenom: string | null;
  nomFormation: string;
  dateFormation: string | null;
};

/** Envoi via la fonction centrale — respecte EMAIL_MODE. */
export async function sendSatisfactionJ1Email(
  params: SendSatisfactionJ1Params
): Promise<{ ok: true } | { ok: false; error: string }> {
  const payload = {
    prenom: params.prenom,
    nomFormation: params.nomFormation,
    dateFormation: params.dateFormation,
    questionnaireUrl: QUESTIONNAIRE_SATISFACTION_URL,
  };

  try {
    const html = await render(SatisfactionJ1Email(payload));
    const sent = await sendOrgEmail({
      to: params.to,
      subject: satisfactionJ1EmailSubject(),
      html,
      text: satisfactionJ1EmailText(payload),
    });
    if (!sent.ok) return { ok: false, error: sent.error };
    return { ok: true };
  } catch {
    console.error('[sendSatisfactionJ1Email] rendu impossible');
    return { ok: false, error: 'Préparation de l’e-mail impossible.' };
  }
}
