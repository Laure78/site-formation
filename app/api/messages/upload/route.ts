import { NextResponse } from 'next/server';
import { checkRateLimit, clientIpFromRequest } from '@/lib/rate-limit';
import { requireActiveAccount } from '@/lib/require-active-account';
import { fileMatchesDeclaredType } from '@/lib/upload-magic';
import { createAdminClient } from '@/lib/supabase/admin';
import {
  MESSAGE_ATTACHMENTS_BUCKET,
  buildMessageAttachmentRef,
} from '@/lib/message-attachments';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 Mo
const ALLOWED_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/gif',
  'image/webp',
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'text/plain',
  'text/csv',
]);
const ALLOWED_EXT = new Set(['jpg', 'jpeg', 'png', 'gif', 'webp', 'pdf', 'doc', 'docx', 'txt', 'csv']);

/**
 * POST /api/messages/upload
 * Upload une pièce jointe pour un message (bucket privé).
 * FormData: file
 * Returns: { url, fileName } — `url` est une référence interne, pas une URL publique.
 */
export async function POST(request: Request) {
  const account = await requireActiveAccount();
  if (!account.ok) {
    return NextResponse.json(
      { error: account.status === 401 ? 'Non authentifié' : 'Accès refusé' },
      { status: account.status }
    );
  }
  const user = { id: account.userId };

  const ip = clientIpFromRequest(request);
  const rl = checkRateLimit(`messages-upload:${user.id}:${ip}`, 20, 60_000);
  if (!rl.ok) {
    return NextResponse.json(
      { error: 'Trop d’uploads. Réessayez plus tard.' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSec) } }
    );
  }

  const formData = await request.formData();
  const file = formData.get('file');
  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json({ error: 'Fichier absent' }, { status: 400 });
  }
  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json({ error: 'Fichier trop volumineux (max 10 Mo)' }, { status: 400 });
  }
  const mime = (file.type || '').toLowerCase();
  if (!mime || !ALLOWED_TYPES.has(mime)) {
    return NextResponse.json({ error: 'Type de fichier non autorisé' }, { status: 400 });
  }
  const ext = (file.name.split('.').pop() || '').toLowerCase();
  if (!ALLOWED_EXT.has(ext)) {
    return NextResponse.json({ error: 'Extension non autorisée' }, { status: 400 });
  }

  const objectName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const storagePath = `${user.id}/${objectName}`;
  const safeDisplayName = file.name.replace(/[^\w.\- ()[\]]+/g, '_').slice(0, 120) || `fichier.${ext}`;

  const buf = await file.arrayBuffer();
  if (!fileMatchesDeclaredType(ext, buf)) {
    return NextResponse.json({ error: 'Contenu du fichier non autorisé' }, { status: 400 });
  }

  let admin;
  try {
    admin = createAdminClient();
  } catch {
    return NextResponse.json({ error: 'Pièce jointe indisponible' }, { status: 503 });
  }

  const { error } = await admin.storage
    .from(MESSAGE_ATTACHMENTS_BUCKET)
    .upload(storagePath, buf, { contentType: mime, upsert: false });

  if (error) {
    console.error('[messages/upload]', error.message);
    const missingBucket = /bucket|not found|does not exist/i.test(error.message);
    return NextResponse.json(
      { error: missingBucket ? 'Pièce jointe indisponible' : 'Échec upload' },
      { status: missingBucket ? 503 : 500 }
    );
  }

  return NextResponse.json({
    url: buildMessageAttachmentRef(user.id, objectName),
    fileName: safeDisplayName,
  });
}
