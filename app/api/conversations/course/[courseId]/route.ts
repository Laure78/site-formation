import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { requireActiveAccount } from '@/lib/require-active-account';
import { userHasCourseAccess } from '@/lib/lms-access';

/**
 * GET /api/conversations/course/[courseId]
 * Récupère ou crée la conversation de groupe pour un cours
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ courseId: string }> }
) {
  const { courseId } = await params;
  const account = await requireActiveAccount();
  if (!account.ok) {
    return NextResponse.json(
      { error: account.status === 401 ? 'Non authentifié' : 'Accès refusé' },
      { status: account.status }
    );
  }
  const supabase = await createClient();

  const hasAccess = await userHasCourseAccess(supabase, account.userId, courseId);
  if (!hasAccess) {
    return NextResponse.json({ error: 'Accès refusé : non inscrit à ce cours' }, { status: 403 });
  }

  let { data: conv, error } = await supabase
    .from('conversations')
    .select(`
      id,
      type,
      course_id,
      title,
      created_by,
      created_at,
      updated_at,
      course:courses(id, title, slug)
    `)
    .eq('type', 'course')
    .eq('course_id', courseId)
    .single();

  if (error && error.code !== 'PGRST116') {
    return NextResponse.json({ error: 'Impossible de charger la conversation' }, { status: 500 });
  }

  if (!conv) {
    const { data: courseInfo } = await supabase
      .from('courses')
      .select('title')
      .eq('id', courseId)
      .single();

    const { data: newConv, error: createErr } = await supabase
      .from('conversations')
      .insert({
        type: 'course',
        course_id: courseId,
        title: `Discussion — ${courseInfo?.title ?? 'Cours'}`,
        created_by: account.userId,
      })
      .select(`
        id,
        type,
        course_id,
        title,
        created_by,
        created_at,
        updated_at,
        course:courses(id, title, slug)
      `)
      .single();

    if (createErr) {
      return NextResponse.json({ error: 'Impossible de créer la conversation' }, { status: 500 });
    }
    conv = newConv;
  }

  if (!conv) {
    return NextResponse.json({ error: 'Conversation non trouvée' }, { status: 404 });
  }

  return NextResponse.json(conv);
}
