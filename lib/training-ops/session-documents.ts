import { createAdminClient } from '@/lib/supabase/admin';
import { logSessionActivity } from '@/lib/training-ops/activity';
import { refreshSessionChecklist } from '@/lib/training-ops/checklist';
import type { DocumentCategory } from '@/lib/training-ops/types';

export const SESSION_DOCUMENTS_BUCKET = 'session-documents';
export const SESSION_DOCUMENT_MAX_BYTES = 15 * 1024 * 1024;
export const SESSION_DOCUMENT_MIME = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/jpeg',
  'image/png',
  'image/webp',
]);

const CATEGORIES: DocumentCategory[] = [
  'convention',
  'programme',
  'convocation',
  'emargement',
  'evaluation',
  'bilan_formateur',
  'attestation',
  'certificat',
  'facture',
  'document_client',
  'autre',
];

export function isDocumentCategory(value: string): value is DocumentCategory {
  return (CATEGORIES as string[]).includes(value);
}

export async function uploadSessionDocument(params: {
  sessionId: string;
  actorId: string;
  title: string;
  category: DocumentCategory;
  file: File;
}): Promise<{ ok: true } | { ok: false; error: string }> {
  if (params.file.size > SESSION_DOCUMENT_MAX_BYTES) {
    return { ok: false, error: 'Fichier trop volumineux (15 Mo maximum).' };
  }
  if (params.file.type && !SESSION_DOCUMENT_MIME.has(params.file.type)) {
    return { ok: false, error: 'Format de fichier refusé.' };
  }

  const admin = createAdminClient();
  const safeName = params.file.name.replace(/[^\w.\-]+/g, '_').slice(0, 80);
  const path = `${params.sessionId}/${Date.now()}-${safeName}`;
  const buffer = Buffer.from(await params.file.arrayBuffer());

  const uploaded = await admin.storage.from(SESSION_DOCUMENTS_BUCKET).upload(path, buffer, {
    contentType: params.file.type || 'application/octet-stream',
    upsert: false,
  });
  if (uploaded.error) {
    return { ok: false, error: 'Stockage indisponible. Le document n’a pas été enregistré.' };
  }

  const { error } = await admin.from('training_session_documents').insert({
    session_id: params.sessionId,
    category: params.category,
    title: params.title.trim() || params.file.name,
    storage_path: path,
    status: 'genere',
    version_label: '1',
    created_by: params.actorId,
  });
  if (error) {
    await admin.storage.from(SESSION_DOCUMENTS_BUCKET).remove([path]);
    return { ok: false, error: error.message };
  }

  await logSessionActivity({
    sessionId: params.sessionId,
    actorId: params.actorId,
    action: 'document_uploaded',
    details: { title: params.title, category: params.category },
  });
  await refreshSessionChecklist(params.sessionId);
  return { ok: true };
}

export async function signedSessionDocumentUrl(params: {
  sessionId: string;
  documentId: string;
}): Promise<{ ok: true; url: string } | { ok: false; error: string }> {
  const admin = createAdminClient();
  const { data } = await admin
    .from('training_session_documents')
    .select('id, session_id, storage_path, external_url')
    .eq('id', params.documentId)
    .eq('session_id', params.sessionId)
    .maybeSingle();
  if (!data) return { ok: false, error: 'Document introuvable.' };
  if (data.external_url) return { ok: true, url: data.external_url };
  if (!data.storage_path) return { ok: false, error: 'Aucun fichier associé.' };

  const signed = await admin.storage
    .from(SESSION_DOCUMENTS_BUCKET)
    .createSignedUrl(data.storage_path, 120);
  if (signed.error || !signed.data?.signedUrl) {
    return { ok: false, error: 'Téléchargement impossible.' };
  }
  return { ok: true, url: signed.data.signedUrl };
}
