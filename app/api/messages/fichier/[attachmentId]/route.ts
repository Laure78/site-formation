import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { requireActiveAccount } from '@/lib/require-active-account';
import {
  MESSAGE_ATTACHMENTS_BUCKET,
  parseMessageAttachmentRef,
} from '@/lib/message-attachments';

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * GET /api/messages/fichier/[attachmentId]
 * Sert une pièce jointe après contrôle de session et RLS.
 * Bucket privé : URL signée 60 s. Anciennes URL publiques : redirection.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ attachmentId: string }> }
) {
  const account = await requireActiveAccount();
  if (!account.ok) {
    return NextResponse.json(
      { error: account.status === 401 ? 'Non authentifié' : 'Accès refusé' },
      { status: account.status }
    );
  }

  const { attachmentId } = await params;
  if (!UUID_RE.test(attachmentId)) {
    return NextResponse.json({ error: 'Pièce jointe introuvable' }, { status: 404 });
  }

  const supabase = await createClient();
  const { data: attachment, error } = await supabase
    .from('message_attachments')
    .select('id, file_url, file_name')
    .eq('id', attachmentId)
    .maybeSingle();

  if (error || !attachment?.file_url) {
    return NextResponse.json({ error: 'Pièce jointe introuvable' }, { status: 404 });
  }

  const parsed = parseMessageAttachmentRef(attachment.file_url);
  if (!parsed) {
    try {
      const legacy = new URL(attachment.file_url);
      if (legacy.protocol === 'https:' && legacy.hostname.endsWith('supabase.co')) {
        return NextResponse.redirect(legacy.toString(), 302);
      }
    } catch {
      // référence inconnue
    }
    return NextResponse.json({ error: 'Pièce jointe introuvable' }, { status: 404 });
  }

  let admin;
  try {
    admin = createAdminClient();
  } catch {
    return NextResponse.json({ error: 'Pièce jointe indisponible' }, { status: 503 });
  }

  const { data: signed, error: signError } = await admin.storage
    .from(MESSAGE_ATTACHMENTS_BUCKET)
    .createSignedUrl(parsed.path, 60);

  if (signError || !signed?.signedUrl) {
    console.error('[messages/fichier]', signError?.message ?? 'signed url missing');
    return NextResponse.json({ error: 'Pièce jointe indisponible' }, { status: 503 });
  }

  return NextResponse.redirect(signed.signedUrl, 302);
}
