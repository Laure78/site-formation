import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { createClient } from '@/lib/supabase/server';
import { SITE_CONFIG } from '@/lib/seo';
import { checkRateLimit, clientIpFromRequest } from '@/lib/rate-limit';
import { escapeHtml } from '@/lib/contact-form-validation';
import { LINKS } from '@/lib/internal-links';
import { RESSOURCES_UPDATES_EMAIL_TAG } from '@/lib/ressources-updates-email';

export const runtime = 'nodejs';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Body = {
  email?: string;
  consent?: boolean;
  resourceId?: string;
};

export async function POST(req: Request) {
  const ip = clientIpFromRequest(req);
  const rlIp = checkRateLimit(`ressources-updates:ip:${ip}`, 5, 15 * 60_000);
  if (!rlIp.ok) {
    return NextResponse.json(
      { success: false, error: 'Trop de demandes. Réessayez plus tard.' },
      { status: 429, headers: { 'Retry-After': String(rlIp.retryAfterSec) } },
    );
  }

  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ success: false, error: 'Corps JSON invalide.' }, { status: 400 });
  }

  const email = (body.email ?? '').trim().toLowerCase().slice(0, 254);
  const consent = body.consent === true;
  const resourceId = (body.resourceId ?? '').trim().slice(0, 120);

  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json({ success: false, error: 'Adresse e-mail invalide.' }, { status: 400 });
  }
  if (!consent) {
    return NextResponse.json(
      { success: false, error: 'Le consentement est obligatoire pour recevoir les mises à jour.' },
      { status: 400 },
    );
  }

  const rlEmail = checkRateLimit(`ressources-updates:email:${email}`, 3, 60 * 60_000);
  if (!rlEmail.ok) {
    return NextResponse.json(
      { success: false, error: 'Trop de demandes pour cet e-mail.' },
      { status: 429, headers: { 'Retry-After': String(rlEmail.retryAfterSec) } },
    );
  }

  const supabase = await createClient();
  const { error: errLeadMagnet } = await supabase.from('leads_lead_magnet').insert({
    first_name: 'Ressources',
    email,
    company: resourceId || null,
    role: 'hub-ressources',
    tag: RESSOURCES_UPDATES_EMAIL_TAG,
    consent_rgpd: true,
  });

  let errInsert = errLeadMagnet;
  if (errLeadMagnet) {
    const { error: errChecklist } = await supabase.from('leads_checklist').insert({
      nom: 'Mises à jour ressources',
      email,
      entreprise: resourceId || null,
      secteur: RESSOURCES_UPDATES_EMAIL_TAG,
    });
    errInsert = errChecklist;
  }

  if (errInsert) {
    return NextResponse.json(
      { success: false, error: 'Enregistrement impossible pour le moment. Réessayez plus tard.' },
      { status: 500 },
    );
  }

  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.laureolivie.fr';
    const resend = new Resend(resendKey);
    const safeEmail = escapeHtml(email);
    await resend.emails.send({
      from: 'Laure Olivié <noreply@laureolivie.fr>',
      replyTo: SITE_CONFIG.email,
      to: email,
      subject: 'Inscription aux mises à jour des ressources IA BTP',
      html: `
        <p>Bonjour,</p>
        <p>Vous avez demandé à recevoir les mises à jour des ressources IA BTP (${safeEmail}).</p>
        <p>Le téléchargement des guides et tutoriels reste libre, sans inscription.</p>
        <p><a href="${baseUrl}${LINKS.ressources}">Voir les ressources</a></p>
        <p>Pour ne plus recevoir ces messages, répondez à cet email ou écrivez à ${escapeHtml(SITE_CONFIG.email)}.</p>
        <p>Laure Olivié<br/>organisme de formation Laure Olivié — Qualiopi</p>
      `,
    });
    await resend.emails.send({
      from: 'Laure Olivié <noreply@laureolivie.fr>',
      replyTo: email,
      to: SITE_CONFIG.email,
      subject: 'Nouvel opt-in mises à jour ressources',
      html: `<p>${safeEmail} a accepté de recevoir les mises à jour des ressources IA BTP${
        resourceId ? ` (ressource : ${escapeHtml(resourceId)})` : ''
      }.</p>`,
    });
  }

  return NextResponse.json({ success: true });
}
