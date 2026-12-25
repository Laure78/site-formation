import { CONTACT } from '@/lib/constants';
import { sendOrgEmail } from '@/lib/email/send-org-email';
import { formatRdvDateLong, formatRdvTime } from '@/lib/rdv-datetime';
import { topicLabel } from '@/lib/booking/topics';
import { BOOKING_DURATION_MINUTES } from '@/lib/booking/constants';

const ACCENT = '#377CF3';
const TEXT = '#0f172a';
const MUTED = '#64748b';

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function btn(href: string, label: string, primary = false): string {
  const bg = primary ? ACCENT : '#ffffff';
  const color = primary ? '#ffffff' : ACCENT;
  const border = primary ? ACCENT : '#cbd5e1';
  return `<a href="${esc(href)}" style="display:inline-block;margin:4px 8px 4px 0;padding:12px 18px;border-radius:8px;background:${bg};color:${color};border:1px solid ${border};text-decoration:none;font-weight:600;font-size:14px;line-height:1.2;">${esc(label)}</a>`;
}

function shell(title: string, body: string): string {
  return `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/></head>
<body style="margin:0;padding:0;background:#f2f2f2;font-family:Arial,Helvetica,sans-serif;color:${TEXT};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f2f2f2;padding:24px 12px;">
  <tr><td align="center">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e2e8f0;">
      <tr><td style="padding:20px 24px;border-bottom:3px solid ${ACCENT};">
        <p style="margin:0;font-size:18px;font-weight:700;color:${TEXT};">Laure Olivié</p>
        <p style="margin:4px 0 0;font-size:13px;color:${MUTED};">Formatrice IA spécialisée BTP</p>
      </td></tr>
      <tr><td style="padding:28px 24px;">
        <h1 style="margin:0 0 16px;font-size:20px;line-height:1.3;color:${TEXT};">${esc(title)}</h1>
        ${body}
      </td></tr>
      <tr><td style="padding:16px 24px;background:#f8fafc;border-top:1px solid #e2e8f0;">
        <p style="margin:0;font-size:12px;color:${MUTED};line-height:1.5;">
          Laure Olivié<br/>Formatrice IA spécialisée BTP<br/>OFC Création d'Entreprise<br/>
          <a href="mailto:${CONTACT.email}" style="color:${ACCENT};">${CONTACT.email}</a>
          · <a href="https://www.laureolivie.fr" style="color:${ACCENT};">www.laureolivie.fr</a>
        </p>
      </td></tr>
    </table>
  </td></tr>
</table>
</body></html>`;
}

export type BookingEmailPayload = {
  prenom: string;
  nom: string;
  email: string;
  entreprise: string;
  fonction?: string | null;
  telephone?: string | null;
  ville?: string | null;
  personnes?: string | null;
  topic?: string | null;
  notes?: string | null;
  sourcePage?: string | null;
  startAt: string;
  meetLink?: string | null;
  meetPending?: boolean;
  manageUrl: string;
  googleCalUrl?: string | null;
  typeRdv?: 'visio' | 'telephone';
};

function meetBlock(p: BookingEmailPayload): { html: string; text: string } {
  if (p.typeRdv === 'telephone') {
    const tel = p.telephone ? ` au ${esc(p.telephone)}` : '';
    return {
      html: `<p style="margin:16px 0 0;font-size:15px;line-height:1.55;">Rendez-vous par téléphone${tel}.</p>`,
      text: `Rendez-vous par téléphone${p.telephone ? ` au ${p.telephone}` : ''}.`,
    };
  }
  if (p.meetLink) {
    return {
      html: `<p style="margin:16px 0 0;">${btn(p.meetLink, 'Rejoindre la visioconférence', true)}</p>`,
      text: `Lien Google Meet : ${p.meetLink}`,
    };
  }
  return {
    html: `<p style="margin:16px 0 0;font-size:15px;line-height:1.55;">Le lien de visioconférence Google Meet est en cours de génération. Vous le recevrez dès qu'il sera disponible. Aucun lien n'est communiqué tant qu'il n'est pas confirmé.</p>`,
    text: "Le lien Google Meet est en cours de génération. Vous le recevrez dès qu'il sera disponible.",
  };
}

function lieuLabel(p: BookingEmailPayload): string {
  return p.typeRdv === 'telephone' ? 'appel téléphonique' : 'visioconférence Google Meet';
}

export async function sendBookingConfirmationEmail(p: BookingEmailPayload) {
  const date = formatRdvDateLong(p.startAt);
  const time = formatRdvTime(p.startAt);
  const meet = meetBlock(p);
  const subject = 'Confirmation de votre rendez-vous avec Laure Olivié';
  const html = shell(
    'Votre rendez-vous est confirmé',
    `
    <p style="margin:0 0 12px;font-size:15px;line-height:1.55;">Bonjour ${esc(p.prenom)},</p>
    <p style="margin:0 0 12px;font-size:15px;line-height:1.55;">Votre rendez-vous est confirmé.</p>
    <p style="margin:0 0 12px;font-size:15px;line-height:1.55;">Nous échangerons sur votre projet de formation en intelligence artificielle appliquée au BTP.</p>
    <p style="margin:0;font-size:15px;line-height:1.55;"><strong>Date :</strong> ${esc(date)}</p>
    <p style="margin:4px 0 0;font-size:15px;line-height:1.55;"><strong>Heure :</strong> ${esc(time)} (heure de Paris)</p>
    <p style="margin:4px 0 0;font-size:15px;line-height:1.55;"><strong>Durée :</strong> ${BOOKING_DURATION_MINUTES} minutes</p>
    <p style="margin:4px 0 0;font-size:15px;line-height:1.55;"><strong>Lieu :</strong> ${lieuLabel(p)}</p>
    <p style="margin:4px 0 12px;font-size:15px;line-height:1.55;"><strong>Sujet :</strong> ${esc(topicLabel(p.topic))}</p>
    ${meet.html}
    <p style="margin:16px 0 0;font-size:15px;line-height:1.55;">Pour préparer notre échange, vous pouvez identifier les tâches sur lesquelles vous souhaitez gagner du temps.</p>
    <p style="margin:8px 0 0;font-size:15px;line-height:1.55;">Aucun document confidentiel n'est nécessaire.</p>
    <p style="margin:20px 0 0;">${btn(`${p.manageUrl}?action=modifier`, 'Modifier mon rendez-vous')}${btn(`${p.manageUrl}?action=annuler`, 'Annuler mon rendez-vous')}</p>
    <p style="margin:24px 0 0;font-size:15px;line-height:1.55;">Laure Olivié<br/>Formatrice IA spécialisée BTP<br/>OFC Création d'Entreprise</p>
    `,
  );
  const text = [
    `Bonjour ${p.prenom},`,
    '',
    'Votre rendez-vous est confirmé.',
    'Nous échangerons sur votre projet de formation en intelligence artificielle appliquée au BTP.',
    `Date : ${date}`,
    `Heure : ${time} (heure de Paris)`,
    `Durée : ${BOOKING_DURATION_MINUTES} minutes`,
    `Lieu : ${lieuLabel(p)}`,
    meet.text,
    '',
    'Pour préparer notre échange, vous pouvez identifier les tâches sur lesquelles vous souhaitez gagner du temps.',
    "Aucun document confidentiel n'est nécessaire.",
    '',
    `Modifier : ${p.manageUrl}?action=modifier`,
    `Annuler : ${p.manageUrl}?action=annuler`,
    '',
    'Laure Olivié',
    'Formatrice IA spécialisée BTP',
    "OFC Création d'Entreprise",
    CONTACT.email,
    'www.laureolivie.fr',
  ].join('\n');

  return sendOrgEmail({
    to: p.email,
    subject,
    html,
    text,
    idempotencyKey: `rdv-confirm-${p.manageUrl}`,
  });
}

export async function sendBookingAdminEmail(p: BookingEmailPayload) {
  const date = formatRdvDateLong(p.startAt);
  const time = formatRdvTime(p.startAt);
  const subject = `Nouveau rendez-vous — ${p.entreprise} — ${date}`;
  const inbox = process.env.RDV_NOTIFY_EMAIL?.trim() || CONTACT.email;
  const html = shell(
    'Nouveau rendez-vous',
    `
    <p style="margin:0 0 8px;font-size:15px;"><strong>${esc(p.prenom)} ${esc(p.nom)}</strong> — ${esc(p.entreprise)}</p>
    <p style="margin:0;font-size:14px;">Fonction : ${esc(p.fonction || '—')}</p>
    <p style="margin:0;font-size:14px;">Email : ${esc(p.email)}</p>
    <p style="margin:0;font-size:14px;">Téléphone : ${esc(p.telephone || '—')}</p>
    <p style="margin:0;font-size:14px;">Personnes à former : ${esc(p.personnes || '—')}</p>
    <p style="margin:0;font-size:14px;">Ville : ${esc(p.ville || '—')}</p>
    <p style="margin:0;font-size:14px;">Sujet : ${esc(topicLabel(p.topic))}</p>
    <p style="margin:0;font-size:14px;">Précisions : ${esc(p.notes || '—')}</p>
    <p style="margin:0;font-size:14px;">Page d'origine : ${esc(p.sourcePage || '—')}</p>
    <p style="margin:12px 0 0;font-size:14px;">${esc(date)} à ${esc(time)}</p>
    <p style="margin:8px 0 0;font-size:14px;">Modalité : ${esc(lieuLabel(p))}${p.meetLink ? ` — ${esc(p.meetLink)}` : ''}</p>
    <p style="margin:16px 0 0;">${btn(p.manageUrl, 'Ouvrir la réservation', true)}${btn(`${(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.laureolivie.fr').replace(/\/$/, '')}/admin/rendez-vous`, 'Ouvrir l’administration')}</p>
    `,
  );
  const text = [
    subject,
    `${p.prenom} ${p.nom} — ${p.entreprise}`,
    p.email,
    `${date} ${time}`,
    p.meetLink || 'Meet en cours',
    p.manageUrl,
    `${(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.laureolivie.fr').replace(/\/$/, '')}/admin/rendez-vous`,
  ].join('\n');
  return sendOrgEmail({ to: inbox, subject, html, text, idempotencyKey: `rdv-admin-${p.manageUrl}` });
}

export async function sendBookingReminderEmail(p: BookingEmailPayload, kind: 'j1' | 'h1') {
  const date = formatRdvDateLong(p.startAt);
  const time = formatRdvTime(p.startAt);
  const meet = meetBlock(p);
  const subject =
    kind === 'h1'
      ? `Rappel — rendez-vous dans une heure avec Laure Olivié`
      : `Rappel — rendez-vous demain à ${time} avec Laure Olivié`;
  const intro =
    kind === 'h1'
      ? 'Votre rendez-vous a lieu dans une heure.'
      : 'Petit rappel : notre rendez-vous est prévu demain.';
  const html = shell(
    'Rappel de rendez-vous',
    `
    <p style="margin:0 0 12px;font-size:15px;">Bonjour ${esc(p.prenom)},</p>
    <p style="margin:0 0 12px;font-size:15px;">${intro}</p>
    <p style="margin:0;font-size:15px;"><strong>Date :</strong> ${esc(date)}</p>
    <p style="margin:4px 0 0;font-size:15px;"><strong>Heure :</strong> ${esc(time)} (heure de Paris)</p>
    <p style="margin:4px 0 0;font-size:15px;"><strong>Durée :</strong> ${BOOKING_DURATION_MINUTES} minutes</p>
    ${meet.html}
    <p style="margin:20px 0 0;">${btn(`${p.manageUrl}?action=modifier`, 'Modifier mon rendez-vous')}${btn(`${p.manageUrl}?action=annuler`, 'Annuler mon rendez-vous')}</p>
    `,
  );
  const text = [`Bonjour ${p.prenom},`, intro, date, time, meet.text, p.manageUrl].join('\n');
  return sendOrgEmail({
    to: p.email,
    subject,
    html,
    text,
    idempotencyKey: `rdv-reminder-${kind}-${p.manageUrl}-${p.startAt}`,
  });
}

export async function sendBookingChangeEmail(
  p: BookingEmailPayload,
  kind: 'modified' | 'cancelled',
  audience: 'client' | 'admin',
) {
  const date = formatRdvDateLong(p.startAt);
  const time = formatRdvTime(p.startAt);
  const subject =
    kind === 'cancelled'
      ? audience === 'admin'
        ? `RDV annulé — ${p.entreprise}`
        : 'Votre rendez-vous a été annulé'
      : audience === 'admin'
        ? `RDV modifié — ${p.entreprise}`
        : 'Votre rendez-vous a été modifié';
  const html = shell(
    subject,
    `
    <p style="margin:0 0 12px;font-size:15px;">${
      kind === 'cancelled'
        ? `Le rendez-vous du ${esc(date)} à ${esc(time)} a été annulé.`
        : `Le rendez-vous est désormais prévu le ${esc(date)} à ${esc(time)} (heure de Paris).`
    }</p>
    ${audience === 'client' && kind === 'modified' ? meetBlock(p).html : ''}
    `,
  );
  const to = audience === 'admin' ? process.env.RDV_NOTIFY_EMAIL?.trim() || CONTACT.email : p.email;
  return sendOrgEmail({
    to,
    subject,
    html,
    text: `${subject}\n${date} ${time}`,
    idempotencyKey: `rdv-${kind}-${audience}-${p.manageUrl}-${p.startAt}`,
  });
}
