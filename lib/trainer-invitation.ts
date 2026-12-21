import { randomBytes } from 'crypto';
import { z } from 'zod';
import { createAdminClient } from '@/lib/supabase/admin';
import {
  generateInvitationToken,
  hashInvitationToken,
  invitationExpiresAt,
} from '@/lib/invitation-token';
import { sendTrainerInvitationEmail } from '@/lib/send-invitation-email';
import { buildTrainerInviteUrl } from '@/lib/email/site-url';
import type { EmailMode } from '@/lib/email/mode';

export const MAX_TRAINER_INVITATION_SENT_COUNT = 5;

export const inviteTrainerSchema = z.object({
  email: z
    .string()
    .trim()
    .email('E-mail invalide')
    .max(254)
    .transform((v) => v.toLowerCase()),
  firstName: z.string().trim().max(80).optional(),
  lastName: z.string().trim().max(80).optional(),
  specialty: z.string().trim().max(160).optional(),
  trainerId: z.string().uuid().optional(),
  action: z.enum(['create', 'resend', 'revoke']).default('create'),
});

export type InviteTrainerInput = z.infer<typeof inviteTrainerSchema>;

export type InviteTrainerResult =
  | {
      ok: true;
      status: 'cree' | 'renvoye' | 'revoque' | 'deja_invite';
      trainerId: string;
      invitationId: string | null;
      inviteUrl?: string;
      emailSent?: boolean;
      emailMode?: EmailMode;
    }
  | { ok: false; error: string };

export type TrainerInvitationByHash = {
  id: string;
  trainer_id: string;
  email: string;
  expires_at: string;
  accepted_at: string | null;
  revoked_at: string | null;
};

function bootstrapPassword(): string {
  return randomBytes(24).toString('base64url') + 'Aa1!';
}

function isPendingTrainerInvite(row: {
  accepted_at: string | null;
  revoked_at: string | null;
  expires_at: string;
}): boolean {
  if (row.accepted_at || row.revoked_at) return false;
  return new Date(row.expires_at).getTime() > Date.now();
}

export async function getTrainerInvitationByToken(
  token: string
): Promise<TrainerInvitationByHash | null> {
  if (!token || token.length < 20 || token.length > 200) return null;
  const admin = createAdminClient();
  const { data, error } = await admin
    .from('extranet_trainer_invitations')
    .select('id, trainer_id, email, expires_at, accepted_at, revoked_at')
    .eq('token_hash', hashInvitationToken(token))
    .maybeSingle();
  if (error || !data) return null;
  return {
    ...data,
    email: String(data.email).toLowerCase(),
  };
}

async function findProfileByEmail(email: string) {
  const admin = createAdminClient();
  const { data } = await admin
    .from('profiles')
    .select('id, role, account_status, email')
    .eq('email', email)
    .maybeSingle();
  return data;
}

async function ensureTrainerAccount(params: {
  email: string;
  firstName: string;
  lastName: string;
}): Promise<
  | { ok: true; userId: string; accountStatus: string | null; role: string | null; alreadyActive: boolean }
  | { ok: false; error: string }
> {
  const admin = createAdminClient();
  const existing = await findProfileByEmail(params.email);
  const fullName = `${params.firstName} ${params.lastName}`.trim();

  if (existing) {
    if (existing.account_status === 'disabled') {
      return { ok: false, error: 'Ce compte est suspendu. Réactivez-le avant d’inviter.' };
    }
    if (existing.role === 'apprenant') {
      return {
        ok: false,
        error:
          'Cet e-mail correspond déjà à un compte apprenant. Le cumul de rôles doit être autorisé explicitement.',
      };
    }
    return {
      ok: true,
      userId: existing.id,
      accountStatus: existing.account_status ?? null,
      role: existing.role ?? null,
      alreadyActive: existing.account_status === 'active' || existing.account_status == null,
    };
  }

  const { data: created, error: createError } = await admin.auth.admin.createUser({
    email: params.email,
    password: bootstrapPassword(),
    email_confirm: true,
    user_metadata: {
      first_name: params.firstName,
      last_name: params.lastName,
      full_name: fullName,
    },
  });
  if (createError || !created.user) {
    console.error('[ensureTrainerAccount] createUser failed');
    return { ok: false, error: 'Impossible de préparer le compte formateur.' };
  }

  await admin.from('profiles').upsert({
    id: created.user.id,
    email: params.email,
    first_name: params.firstName || null,
    last_name: params.lastName || null,
    full_name: fullName || null,
    role: 'formateur',
    account_status: 'invited',
    updated_at: new Date().toISOString(),
  });

  return {
    ok: true,
    userId: created.user.id,
    accountStatus: 'invited',
    role: 'formateur',
    alreadyActive: false,
  };
}

async function revokeOpenTrainerInvitations(trainerId: string): Promise<void> {
  const admin = createAdminClient();
  await admin
    .from('extranet_trainer_invitations')
    .update({ revoked_at: new Date().toISOString() })
    .eq('trainer_id', trainerId)
    .is('accepted_at', null)
    .is('revoked_at', null);
}

async function countTrainerInvitations(trainerId: string): Promise<number> {
  const admin = createAdminClient();
  const { count } = await admin
    .from('extranet_trainer_invitations')
    .select('id', { count: 'exact', head: true })
    .eq('trainer_id', trainerId);
  return count ?? 0;
}

/**
 * Crée ou retrouve le dossier, prépare une invitation hachée, envoie l’e-mail.
 * Le jeton n’est jamais stocké ni journalisé en clair.
 */
export async function inviteOrResendTrainer(
  input: InviteTrainerInput,
  invitedBy: string
): Promise<InviteTrainerResult> {
  const admin = createAdminClient();
  const email = input.email;
  const firstName = input.firstName?.trim() || '';
  const lastName = input.lastName?.trim() || '';

  if (input.action === 'revoke') {
    const trainerId = input.trainerId;
    if (!trainerId) return { ok: false, error: 'Dossier introuvable.' };
    await revokeOpenTrainerInvitations(trainerId);
    await admin.from('extranet_audit_log').insert({
      trainer_id: trainerId,
      actor_id: invitedBy,
      action: 'trainer_invitation_revoked',
      details: { email },
    });
    return { ok: true, status: 'revoque', trainerId, invitationId: null };
  }

  let trainerId = input.trainerId ?? null;
  if (!trainerId) {
    const { data: existingTrainer } = await admin
      .from('extranet_trainers')
      .select('id, status, user_id, first_name, last_name, specialty')
      .eq('email', email)
      .maybeSingle();

    if (existingTrainer) {
      if (existingTrainer.status === 'suspended' || existingTrainer.status === 'archived') {
        return { ok: false, error: 'Ce dossier formateur est suspendu ou archivé.' };
      }
      trainerId = existingTrainer.id;
      if (existingTrainer.user_id && input.action === 'create') {
        return { ok: false, error: 'Ce formateur a déjà activé son dossier.' };
      }
    } else {
      const { data: inserted, error } = await admin
        .from('extranet_trainers')
        .insert({
          email,
          first_name: firstName || null,
          last_name: lastName || null,
          specialty: input.specialty || null,
          status: 'invited',
        })
        .select('id')
        .single();
      if (error || !inserted) {
        if (error?.code === '23505') return { ok: false, error: 'Un dossier existe déjà pour cet e-mail.' };
        console.error('[inviteOrResendTrainer] insert trainer');
        return { ok: false, error: 'Création du dossier impossible.' };
      }
      trainerId = inserted.id;
    }
  }

  if (!trainerId) return { ok: false, error: 'Dossier introuvable.' };

  const sentCount = await countTrainerInvitations(trainerId);
  if (sentCount >= MAX_TRAINER_INVITATION_SENT_COUNT) {
    return {
      ok: false,
      error: `Nombre maximum d’invitations atteint (${MAX_TRAINER_INVITATION_SENT_COUNT}).`,
    };
  }

  const account = await ensureTrainerAccount({ email, firstName, lastName });
  if (!account.ok) return account;

  await revokeOpenTrainerInvitations(trainerId);

  const token = generateInvitationToken();
  const expiresAt = invitationExpiresAt();
  const { data: invitation, error: inviteError } = await admin
    .from('extranet_trainer_invitations')
    .insert({
      trainer_id: trainerId,
      email,
      token_hash: hashInvitationToken(token),
      expires_at: expiresAt.toISOString(),
      created_by: invitedBy,
    })
    .select('id')
    .single();

  if (inviteError || !invitation) {
    console.error('[inviteOrResendTrainer] insert invitation');
    return { ok: false, error: 'Invitation impossible à enregistrer.' };
  }

  const sent = await sendTrainerInvitationEmail({
    to: email,
    token,
    firstName: firstName || null,
    expiresAt: expiresAt.toISOString(),
    accountAlreadyActive: account.alreadyActive,
  });

  await admin.from('extranet_audit_log').insert({
    trainer_id: trainerId,
    actor_id: invitedBy,
    action: input.action === 'resend' ? 'trainer_invitation_resent' : 'trainer_invitation_prepared',
    details: {
      email,
      invitation_id: invitation.id,
      email_sent: sent.ok,
      email_mode: sent.ok ? sent.mode : null,
    },
  });

  const inviteUrl = account.alreadyActive ? undefined : buildTrainerInviteUrl(token);

  if (!sent.ok) {
    return {
      ok: true,
      status: input.action === 'resend' ? 'renvoye' : 'cree',
      trainerId,
      invitationId: invitation.id,
      inviteUrl,
      emailSent: false,
    };
  }

  return {
    ok: true,
    status: input.action === 'resend' || sentCount > 0 ? 'renvoye' : 'cree',
    trainerId,
    invitationId: invitation.id,
    inviteUrl,
    emailSent: true,
    emailMode: sent.mode,
  };
}

export async function trainerHasPendingInvitation(trainerId: string): Promise<boolean> {
  const admin = createAdminClient();
  const { data } = await admin
    .from('extranet_trainer_invitations')
    .select('id, expires_at, accepted_at, revoked_at')
    .eq('trainer_id', trainerId)
    .is('accepted_at', null)
    .is('revoked_at', null)
    .order('created_at', { ascending: false })
    .limit(5);
  return (data ?? []).some((row) => isPendingTrainerInvite(row));
}
