import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/**
 * Inscription à un cours gratuit.
 * Écriture via service role (la RLS n’autorise plus l’auto-enrollment client).
 * Ne réinitialise pas la progression si l’inscription existe déjà.
 */
async function enrollFree(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.redirect(new URL('/auth/connexion', request.url));
  }

  const { searchParams } = new URL(request.url);
  const courseId = searchParams.get('courseId')?.trim() ?? '';
  if (!courseId || !UUID_RE.test(courseId)) {
    return NextResponse.redirect(new URL('/formations', request.url));
  }

  const admin = createAdminClient();
  const { data: course } = await admin
    .from('courses')
    .select('id, price, slug, published')
    .eq('id', courseId)
    .maybeSingle();

  if (!course?.id) {
    return NextResponse.redirect(new URL('/formations', request.url));
  }

  const price = Number(course.price ?? 0);
  if (!Number.isFinite(price) || price > 0) {
    return NextResponse.redirect(new URL('/formations', request.url));
  }

  const { data: existing } = await admin
    .from('enrollments')
    .select('id')
    .eq('user_id', user.id)
    .eq('course_id', courseId)
    .maybeSingle();

  if (!existing) {
    const { error } = await admin.from('enrollments').insert({
      user_id: user.id,
      course_id: courseId,
      progress_percent: 0,
      status: 'active',
    });
    if (error) {
      console.error('[enroll-free]', error.message);
      return NextResponse.redirect(new URL('/formations', request.url));
    }
  }

  const slug = typeof course.slug === 'string' ? course.slug : '';
  const dest = slug
    ? `/espace-apprenant/cours/${encodeURIComponent(slug)}`
    : '/espace-apprenant';
  return NextResponse.redirect(new URL(dest, request.url));
}

/** Conservé pour les liens existants ; préférer POST quand possible. */
export async function GET(request: Request) {
  return enrollFree(request);
}

export async function POST(request: Request) {
  return enrollFree(request);
}
