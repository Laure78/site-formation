import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { requireActiveAccount } from '@/lib/require-active-account';
import { isStaffRole } from '@/lib/auth';
import {
  isPrivateMessageAttachmentRef,
  messageAttachmentDownloadPath,
} from '@/lib/message-attachments';

/**
 * GET /api/messages?conversationId=...&limit=50&before=...
 * Messages d'une conversation (pagination)
 */
export async function GET(request: Request) {
  const account = await requireActiveAccount();
  if (!account.ok) {
    return NextResponse.json(
      { error: account.status === 401 ? 'Non authentifié' : 'Accès refusé' },
      { status: account.status }
    );
  }
  const supabase = await createClient();

  const { searchParams } = new URL(request.url);
  const conversationId = searchParams.get('conversationId');
  const limit = Math.min(parseInt(searchParams.get('limit') || '50', 10), 100);
  const before = searchParams.get('before'); // cursor pagination

  if (!conversationId) {
    return NextResponse.json({ error: 'conversationId requis' }, { status: 400 });
  }

  let query = supabase
    .from('messages')
    .select(`
      id,
      conversation_id,
      sender_id,
      content,
      status,
      pinned_by,
      pinned_at,
      reply_to_id,
      created_at,
      updated_at
    `)
    .eq('conversation_id', conversationId)
    .is('deleted_at', null)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (before) {
    query = query.lt('created_at', before);
  }

  const { data: messages, error } = await query;

  if (error) return NextResponse.json({ error: 'Impossible de charger les messages' }, { status: 500 });

  const msgs = (messages || []).reverse();

  const { data: attachments } = await supabase
    .from('message_attachments')
    .select('*')
    .in('message_id', msgs.map((m) => m.id));

  const attachmentsByMessage = new Map<string, typeof attachments>();
  for (const a of attachments || []) {
    const list = attachmentsByMessage.get(a.message_id) || [];
    list.push(a);
    attachmentsByMessage.set(a.message_id, list);
  }

  const senderIds = [...new Set(msgs.map((m) => m.sender_id))];
  const staff = isStaffRole(account.profile.role);
  const { data: profiles } = senderIds.length
    ? await supabase.from('profiles').select('id, full_name, email').in('id', senderIds)
    : { data: [] as { id: string; full_name: string | null; email: string | null }[] };
  const profileMap = new Map(
    (profiles || []).map((p) => [
      p.id,
      {
        id: p.id,
        full_name: p.full_name,
        email: staff ? p.email : null,
      },
    ])
  );

  const withAttachments = msgs.map((m) => ({
    ...m,
    attachments: (attachmentsByMessage.get(m.id) || []).map((a) => ({
      ...a,
      file_url:
        a.id && isPrivateMessageAttachmentRef(a.file_url)
          ? messageAttachmentDownloadPath(a.id)
          : a.file_url,
    })),
    sender: profileMap.get(m.sender_id) ?? { id: m.sender_id, full_name: null, email: null },
  }));

  return NextResponse.json({ messages: withAttachments });
}
