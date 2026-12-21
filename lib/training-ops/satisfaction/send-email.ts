import { CONTACT } from '@/lib/constants';
import { sendOrgEmail } from '@/lib/email/send-org-email';
import type { EmailTemplateKey, SatisfactionEmailKind } from '@/lib/training-ops/satisfaction/types';
import {
  applyTemplateVars,
  defaultOrganismeLabel,
  getEmailTemplate,
  getGoogleReviewUrl,
  getQuestionnairePublicUrl,
  getSatisfactionSettings,
  type TemplateVars,
} from '@/lib/training-ops/satisfaction/settings';

function templateKeyForKind(kind: SatisfactionEmailKind): EmailTemplateKey {
  switch (kind) {
    case 'questionnaire_initial':
      return 'questionnaire_initial';
    case 'questionnaire_reminder_1':
    case 'questionnaire_reminder_2':
      return 'questionnaire_reminder';
    case 'google_initial':
      return 'google_initial';
    case 'google_reminder_1':
      return 'google_reminder';
    default:
      return 'questionnaire_initial';
  }
}

const siteBase = () =>
  (process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://www.laureolivie.fr');

export type SendParticipantEmailParams = {
  kind: SatisfactionEmailKind;
  to: string;
  participantSatisfactionId: string;
  vars: Omit<TemplateVars, 'lien_questionnaire' | 'lien_google' | 'organisme' | 'email_contact'>;
  questionnaireLink?: string;
};

export async function sendParticipantSatisfactionEmail(
  params: SendParticipantEmailParams,
): Promise<{ ok: true; messageId?: string } | { ok: false; error: string }> {
  const settings = await getSatisfactionSettings();
  const template = await getEmailTemplate(templateKeyForKind(params.kind));
  if (!template.is_active) {
    return { ok: false, error: 'Modèle email désactivé.' };
  }

  const googleDirect = getGoogleReviewUrl(settings);
  const lienGoogle = params.kind.startsWith('google')
    ? `${siteBase()}/api/google-review/click?ps=${params.participantSatisfactionId}`
    : googleDirect;

  const fullVars: TemplateVars = {
    ...params.vars,
    organisme: defaultOrganismeLabel(),
    email_contact: settings.email_reply_to || CONTACT.email,
    lien_questionnaire: params.questionnaireLink ?? getQuestionnairePublicUrl(settings),
    lien_google: lienGoogle,
  };

  const subject = applyTemplateVars(template.subject, fullVars);
  const html = applyTemplateVars(template.body_html, fullVars);
  const text = applyTemplateVars(template.body_text, fullVars);

  const sent = await sendOrgEmail({
    to: params.to,
    subject,
    html,
    text,
  });
  if (!sent.ok) return { ok: false, error: sent.error };
  return { ok: true, messageId: sent.providerId ?? undefined };
}
