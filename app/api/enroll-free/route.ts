import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { getProfileForAccessCheck } from '@/lib/admin-access';
import { isAccountActive } from '@/lib/auth';
import { decideEnrollFreeAccess } from '@/lib/enroll-free-access';

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/**
 * Ancien lien d’auto-inscription. N’inscrit plus personne :
 * redirige seulement si l’inscription existe déjà.
 */
async function enrollFree(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { searchParams } = new URL(request.url);
  const courseId = searchParams.get('courseId')?.trim() ?? '';
  if (!courseId || !UUID_RE.test(courseId)) {
    return NextResponse.redirect(new URL('/formations', request.url));
  }

  const profile = user ? await getProfileForAccessCheck(user.id) : null;
  const admin = createAdminClient();
  const { data: existing } = user
    ? await admin
        .from('enrollments')
        .select('id')
        .eq('user_id', user.id)
        .eq('course_id', courseId)
        .maybeSingle()
    : { data: null };

  const decision = decideEnrollFreeAccess({
    authenticated: Boolean(user),
    accountActive: isAccountActive(profile?.account_status),
    alreadyEnrolled: Boolean(existing?.id),
  });

  if (decision.action === 'login') {
    return NextResponse.redirect(new URL('/auth/connexion', request.url));
  }
  if (decision.action === 'deny') {
    return NextResponse.redirect(new URL('/espace-apprenant', request.url));
  }

  const { data: course } = await admin
    .from('courses')
    .select('id, slug, published')
    .eq('id', courseId)
    .maybeSingle();

  const slug = typeof course?.slug === 'string' ? course.slug : '';
  const dest = slug
    ? `/espace-apprenant/cours/${encodeURIComponent(slug)}`
    : '/espace-apprenant';
  return NextResponse.redirect(new URL(dest, request.url));
}

export async function GET(request: Request) {
  return enrollFree(request);
}

export async function POST(request: Request) {
  return enrollFree(request);
}
