import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { userHasLessonAccess } from '@/lib/lms-access';
import { fileMatchesDeclaredType } from '@/lib/upload-magic';
import { checkRateLimit, clientIpFromRequest } from '@/lib/rate-limit';
import { isAccountActive } from '@/lib/auth';
import { publishedBlocksForLearner } from '@/lib/lms/lesson-document';

const MAX_FILE_SIZE = 20 * 1024 * 1024;
const ALLOWED_EXT = new Set(['pdf', 'docx', 'xlsx', 'pptx', 'csv', 'txt', 'zip', 'png', 'jpg', 'jpeg', 'webp']);

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Non authentifié' }, { status: 401 });

  const { data: profile } = await supabase
    .from('profiles')
    .select('account_status')
    .eq('id', user.id)
    .maybeSingle();
  if (!isAccountActive(profile?.account_status)) {
    return NextResponse.json({ error: 'Compte inactif' }, { status: 403 });
  }

  const ip = clientIpFromRequest(request);
  const rl = checkRateLimit(`lms-assignment:${user.id}:${ip}`, 20, 60_000);
  if (!rl.ok) {
    return NextResponse.json({ error: 'Trop de dépôts. Réessayez plus tard.' }, { status: 429 });
  }

  const form = await request.formData();
  const file = form.get('file');
  const lessonId = typeof form.get('lessonId') === 'string' ? String(form.get('lessonId')) : '';
  const blockId = typeof form.get('blockId') === 'string' ? String(form.get('blockId')) : '';
  if (!(file instanceof File) || !lessonId || !blockId) {
    return NextResponse.json({ error: 'Fichier, leçon et bloc requis' }, { status: 400 });
  }
  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json({ error: 'Fichier trop volumineux (max 20 Mo)' }, { status: 400 });
  }

  const allowed = await userHasLessonAccess(supabase, user.id, lessonId);
  if (!allowed) return NextResponse.json({ error: 'Accès refusé' }, { status: 403 });

  const admin = createAdminClient();
  const { data: lesson } = await admin
    .from('lessons')
    .select('id, type, content_text, content_url, title')
    .eq('id', lessonId)
    .maybeSingle();
  const published = lesson ? publishedBlocksForLearner(lesson) : null;
  const assignment = published?.find((b) => b.id === blockId && b.type === 'assignment' && !b.hidden);
  if (!assignment) {
    return NextResponse.json({ error: 'Dépôt introuvable ou non publié' }, { status: 403 });
  }

  const ext = (file.name.split('.').pop() || '').toLowerCase();
  if (!ALLOWED_EXT.has(ext)) {
    return NextResponse.json({ error: 'Extension non autorisée' }, { status: 400 });
  }
  const buf = await file.arrayBuffer();
  const magicExt = ext === 'jpg' ? 'jpeg' : ext;
  if (!fileMatchesDeclaredType(magicExt, buf)) {
    return NextResponse.json({ error: 'Contenu du fichier non autorisé' }, { status: 400 });
  }

  const path = `travaux/${user.id}/${lessonId}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const { error: uploadError } = await admin.storage.from('formations').upload(path, buf, {
    contentType: file.type || 'application/octet-stream',
    upsert: false,
  });
  if (uploadError) {
    return NextResponse.json({ error: 'Échec du dépôt' }, { status: 500 });
  }

  const storedPath = path
    .split('/')
    .map((part) => encodeURIComponent(part))
    .join('/');
  const payload = {
    user_id: user.id,
    lesson_id: lessonId,
    block_id: blockId,
    file_url: `/api/course-storage/${storedPath}`,
    file_name: file.name.slice(0, 180),
    created_at: new Date().toISOString(),
  };

  const { error: insertError } = await admin.from('lms_assignment_submissions').insert(payload);
  if (insertError) {
    // Table absente tant que la migration 091 n’est pas appliquée : on conserve le fichier et on journalise.
    console.error('[lms/assignment]', insertError.message);
  }

  return NextResponse.json({ ok: true, stored: !insertError });
}
