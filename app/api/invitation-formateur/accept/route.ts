import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { getTrainerInvitationByToken } from '@/lib/trainer-invitation';
import { checkRateLimit, clientIpFromRequest } from '@/lib/rate-limit';
import { generateInvitationToken, hashInvitationToken } from '@/lib/invitation-token';
import { invitationPasswordSchema } from '@/lib/password-policy';

const acceptSchema = z.object({
  token: z.string().min(20).max(200),
  password: invitationPasswordSchema.optional(),
  confirmPassword: z.string().min(1).max(128).optional(),
  confirmExisting: z.boolean().optional(),
});

const GENERIC_INVALID = 'Invitation invalide ou expirée.';
const GENERIC_ERROR = 'Impossible d’activer l’espace formateur. Réessayez ou contactez OFC.';

export async function POST(request: NextRequest) {
  const ip = clientIpFromRequest(request);
  const rl = checkRateLimit(`invitation-formateur-accept:${ip}`, 8, 15 * 60_000);
  if (!rl.ok) {
    return NextResponse.json(
      { error: 'Trop de tentatives. Réessayez plus tard.' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSec) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Données invalides' }, { status: 400 });
  }

  const parsed = acceptSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Données invalides' }, { status: 400 });
  }

  const invitation = await getTrainerInvitationByToken(parsed.data.token);
  if (
    !invitation ||
    invitation.accepted_at ||
    invitation.revoked_at ||
    new Date(invitation.expires_at) <= new Date()
  ) {
    return NextResponse.json({ error: GENERIC_INVALID }, { status: 400 });
  }

  const admin = createAdminClient();
  const { data: trainer } = await admin
    .from('extranet_trainers')
    .select('id, user_id, email, status, first_name, last_name')
    .eq('id', invitation.trainer_id)
    .maybeSingle();

  if (!trainer || trainer.status === 'suspended' || trainer.status === 'archived') {
    return NextResponse.json({ error: GENERIC_INVALID }, { status: 400 });
  }

  const { data: profile } = await admin
    .from('profiles')
    .select('id, role, account_status, email')
    .eq('email', invitation.email)
    .maybeSingle();

  if (!profile) {
    return NextResponse.json({ error: GENERIC_ERROR }, { status: 400 });
  }
  if (profile.account_status === 'disabled') {
    return NextResponse.json({ error: GENERIC_INVALID }, { status: 400 });
  }
  if (profile.role === 'apprenant') {
    return NextResponse.json({ error: GENERIC_INVALID }, { status: 400 });
  }

  const alreadyActive = profile.account_status === 'active' || profile.account_status == null;
  const supabase = await createClient();
  const {
    data: { user: sessionUser },
  } = await supabase.auth.getUser();

  if (sessionUser?.email && sessionUser.email.toLowerCase() !== invitation.email) {
    return NextResponse.json(
      {
        error:
          'Vous êtes connecté avec une autre adresse. Déconnectez-vous, puis rouvrez le lien d’invitation.',
      },
      { status: 400 }
    );
  }

  if (alreadyActive) {
    if (!parsed.data.confirmExisting) {
      return NextResponse.json({ error: 'Confirmation requise.' }, { status: 400 });
    }
    if (!sessionUser || sessionUser.id !== profile.id) {
      return NextResponse.json(
        { error: 'Connectez-vous avec l’adresse invitée, puis confirmez l’activation.', needsLogin: true },
        { status: 401 }
      );
    }
  } else {
    if (!parsed.data.password || !parsed.data.confirmPassword) {
      return NextResponse.json({ error: 'Mot de passe requis.' }, { status: 400 });
    }
    if (parsed.data.password !== parsed.data.confirmPassword) {
      return NextResponse.json({ error: 'Les mots de passe ne correspondent pas.' }, { status: 400 });
    }
  }

  const consumedHash = hashInvitationToken(generateInvitationToken());
  const { data: consumed, error: consumeError } = await admin
    .from('extranet_trainer_invitations')
    .update({
      accepted_at: new Date().toISOString(),
      token_hash: consumedHash,
    })
    .eq('id', invitation.id)
    .is('accepted_at', null)
    .is('revoked_at', null)
    .gt('expires_at', new Date().toISOString())
    .select('id')
    .maybeSingle();

  if (consumeError || !consumed) {
    return NextResponse.json({ error: GENERIC_INVALID }, { status: 400 });
  }

  if (!alreadyActive) {
    const { error: pwdError } = await admin.auth.admin.updateUserById(profile.id, {
      password: parsed.data.password,
      email_confirm: true,
    });
    if (pwdError) {
      console.error('[invitation-formateur/accept] update password failed');
      return NextResponse.json({ error: GENERIC_ERROR }, { status: 400 });
    }

    const nextRole = profile.role === 'admin' ? 'admin' : 'formateur';
    await admin
      .from('profiles')
      .update({
        role: nextRole,
        account_status: 'active',
        first_name: trainer.first_name,
        last_name: trainer.last_name,
        updated_at: new Date().toISOString(),
      })
      .eq('id', profile.id)
      .neq('role', 'admin');
  }

  await admin
    .from('extranet_trainers')
    .update({
      user_id: profile.id,
      status: trainer.status === 'invited' ? 'onboarding' : trainer.status,
      activated_at: new Date().toISOString(),
    })
    .eq('id', trainer.id);

  await admin.from('extranet_audit_log').insert({
    trainer_id: trainer.id,
    actor_id: profile.id,
    action: 'trainer_invitation_accepted',
    details: { invitation_id: invitation.id },
  });

  if (!alreadyActive && parsed.data.password) {
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: invitation.email,
      password: parsed.data.password,
    });
    if (signInError) {
      return NextResponse.json({
        ok: true,
        needsLogin: true,
        redirectTo: '/espace-formateurs',
      });
    }
  }

  return NextResponse.json({
    ok: true,
    redirectTo: '/espace-formateurs',
  });
}
