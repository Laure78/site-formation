'use server';

import { revalidatePath } from 'next/cache';
import { createAdminClient } from '@/lib/supabase/admin';
import { requireAdminAccess } from '@/lib/admin-access';
import { inviteOrResendTrainer, inviteTrainerSchema } from '@/lib/trainer-invitation';
import { checkRateLimit } from '@/lib/rate-limit';
import type { ExtranetDocStatus } from '@/lib/extranet-formateurs/document-types';
import type { ExtranetNdaStatus } from '@/lib/extranet-formateurs/document-types';
import type { ExtranetAdminValidationStatus } from '@/lib/extranet-formateurs/types';

const BUCKET = 'extranet-formateurs';

export async function inviteExtranetTrainerAction(formData: FormData): Promise<{
  ok: boolean;
  error?: string;
  inviteUrl?: string;
  emailSent?: boolean;
  emailMode?: string;
  message?: string;
}> {
  const access = await requireAdminAccess();
  if (!access.ok) return { ok: false, error: 'Non autorisé.' };

  const rl = checkRateLimit(`admin-invite-trainer:${access.userId}`, 20, 10 * 60_000);
  if (!rl.ok) return { ok: false, error: 'Trop d’invitations récentes. Réessayez plus tard.' };

  const parsed = inviteTrainerSchema.safeParse({
    email: String(formData.get('email') ?? ''),
    firstName: String(formData.get('first_name') ?? ''),
    lastName: String(formData.get('last_name') ?? ''),
    specialty: String(formData.get('specialty') ?? ''),
    trainerId: String(formData.get('trainer_id') ?? '') || undefined,
    action: String(formData.get('action') ?? 'create'),
  });
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? 'Données invalides.' };
  }

  const result = await inviteOrResendTrainer(parsed.data, access.userId);
  if (!result.ok) return result;

  revalidatePath('/admin/formateurs');
  revalidatePath('/admin/invitations');

  if (result.status === 'revoque') {
    return { ok: true, message: 'Invitation révoquée. L’ancien lien n’est plus utilisable.' };
  }

  const simulated = result.emailMode === 'simulate';
  const message = result.emailSent
    ? simulated
      ? 'Invitation préparée. Envoi simulé : aucun e-mail réel n’a été transmis.'
      : 'Invitation préparée. L’e-mail a été accepté par le prestataire ; la livraison n’est pas encore prouvée.'
    : 'Invitation enregistrée, mais l’e-mail n’a pas pu partir. Copiez le lien ou renvoyez plus tard.';

  return {
    ok: true,
    inviteUrl: result.inviteUrl,
    emailSent: result.emailSent,
    emailMode: result.emailMode,
    message,
  };
}

export async function updateExtranetTrainerAdminAction(
  trainerId: string,
  patch: {
    nda_status?: ExtranetNdaStatus;
    admin_validation_status?: ExtranetAdminValidationStatus;
    first_contract_at?: string | null;
    nda_declaration_deadline?: string | null;
    requires_urssaf_vigilance?: boolean;
    requires_rc_pro?: boolean;
    requires_qualiopi_certificate?: boolean;
    requires_pedagogy_proof?: boolean;
    admin_notes?: string | null;
    status?: string;
  }
): Promise<{ ok: boolean; error?: string }> {
  const access = await requireAdminAccess();
  if (!access.ok) return { ok: false, error: 'Non autorisé.' };

  const admin = createAdminClient();
  const { error } = await admin.from('extranet_trainers').update(patch).eq('id', trainerId);
  if (error) {
    console.error('[updateExtranetTrainerAdmin]', error.message);
    return { ok: false, error: 'Mise à jour impossible.' };
  }

  await admin.from('extranet_audit_log').insert({
    trainer_id: trainerId,
    actor_id: access.userId,
    action: 'trainer_admin_update',
    details: patch,
  });

  revalidatePath('/admin/formateurs');
  revalidatePath(`/admin/formateurs/${trainerId}`);
  return { ok: true };
}

export async function reviewExtranetDocumentAction(
  documentId: string,
  status: ExtranetDocStatus,
  adminComment?: string
): Promise<{ ok: boolean; error?: string }> {
  const access = await requireAdminAccess();
  if (!access.ok) return { ok: false, error: 'Non autorisé.' };

  if (!['approved', 'rejected', 'expired'].includes(status)) {
    return { ok: false, error: 'Statut invalide.' };
  }

  const admin = createAdminClient();
  const { data: doc } = await admin
    .from('extranet_trainer_documents')
    .select('id, trainer_id')
    .eq('id', documentId)
    .maybeSingle();

  if (!doc) return { ok: false, error: 'Document introuvable.' };

  const { error } = await admin
    .from('extranet_trainer_documents')
    .update({
      status,
      admin_comment: adminComment?.trim() || null,
      reviewed_by: access.userId,
      reviewed_at: new Date().toISOString(),
    })
    .eq('id', documentId);

  if (error) {
    console.error('[reviewExtranetDocument]', error.message);
    return { ok: false, error: 'Validation impossible.' };
  }

  await admin.from('extranet_document_events').insert({
    document_id: documentId,
    trainer_id: doc.trainer_id,
    event_type: status === 'approved' ? 'approved' : status === 'rejected' ? 'rejected' : 'expired',
    actor_id: access.userId,
    payload: { admin_comment: adminComment ?? null },
  });

  revalidatePath('/admin/formateurs');
  revalidatePath(`/admin/formateurs/${doc.trainer_id}`);
  return { ok: true };
}

export async function publishCharterVersionAction(formData: FormData): Promise<{ ok: boolean; error?: string }> {
  const access = await requireAdminAccess();
  if (!access.ok) return { ok: false, error: 'Non autorisé.' };

  const versionLabel = String(formData.get('version_label') ?? '').trim();
  const contentMd = String(formData.get('content_md') ?? '').trim();
  if (!versionLabel || !contentMd) {
    return { ok: false, error: 'Version et contenu requis.' };
  }

  const admin = createAdminClient();
  await admin.from('extranet_charter_versions').update({ is_current: false }).eq('is_current', true);

  const { error } = await admin.from('extranet_charter_versions').insert({
    version_label: versionLabel,
    content_md: contentMd,
    is_current: true,
    created_by: access.userId,
  });

  if (error) {
    console.error('[publishCharterVersion]', error.message);
    return { ok: false, error: 'Publication impossible.' };
  }

  revalidatePath('/admin/formateurs/charte');
  revalidatePath('/espace-formateurs/charte');
  return { ok: true };
}

export async function getExtranetAdminDocumentSignedUrlAction(
  documentId: string
): Promise<{ ok: true; url: string } | { ok: false; error: string }> {
  const access = await requireAdminAccess();
  if (!access.ok) return { ok: false, error: 'Non autorisé.' };

  const admin = createAdminClient();
  const { data: doc } = await admin
    .from('extranet_trainer_documents')
    .select('storage_path')
    .eq('id', documentId)
    .maybeSingle();

  if (!doc?.storage_path || doc.storage_path.includes('..')) {
    return { ok: false, error: 'Document introuvable.' };
  }

  const { data, error } = await admin.storage.from(BUCKET).createSignedUrl(doc.storage_path, 300);
  if (error || !data?.signedUrl) {
    return { ok: false, error: 'Lien indisponible.' };
  }
  return { ok: true, url: data.signedUrl };
}
