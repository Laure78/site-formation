import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { requireAdminAccess } from '@/lib/admin-access';

/**
 * DELETE /api/messages/[messageId]
 * Supprimer un message (admin uniquement)
 */
export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ messageId: string }> }
) {
  const { messageId } = await params;
  const access = await requireAdminAccess();
  if (!access.ok) {
    return NextResponse.json(
      { error: access.reason === 'unauthenticated' ? 'Non authentifié' : 'Réservé aux administrateurs' },
      { status: access.reason === 'unauthenticated' ? 401 : 403 }
    );
  }
  const supabase = await createClient();

  const { error } = await supabase
    .from('messages')
    .update({
      deleted_at: new Date().toISOString(),
      deleted_by: access.userId,
      status: 'deleted',
    })
    .eq('id', messageId);

  if (error) return NextResponse.json({ error: 'Suppression impossible' }, { status: 500 });
  return NextResponse.json({ ok: true });
}
