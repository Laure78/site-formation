import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import {
  canReadCourseStoragePath,
  mimeForCourseFile,
  requireCourseFileSession,
} from '@/lib/course-file-access';

export const runtime = 'nodejs';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const access = await requireCourseFileSession();
  if (!access.ok) {
    return NextResponse.json(
      { error: access.status === 401 ? 'Non authentifié' : 'Accès refusé' },
      { status: access.status }
    );
  }

  const segments = (await params).path ?? [];
  const objectPath = segments.map((part) => decodeURIComponent(part)).join('/');
  const allowed = await canReadCourseStoragePath(access, objectPath);
  if (!allowed) {
    return NextResponse.json({ error: 'Accès refusé' }, { status: 403 });
  }

  const admin = createAdminClient();
  const { data, error } = await admin.storage.from('formations').download(objectPath);
  if (error || !data) {
    return NextResponse.json({ error: 'Fichier indisponible' }, { status: 404 });
  }

  const buffer = Buffer.from(await data.arrayBuffer());
  const download = request.nextUrl.searchParams.get('download') === '1';
  const fileName = objectPath.split('/').pop() || 'fichier';
  return new NextResponse(new Uint8Array(buffer), {
    status: 200,
    headers: {
      'Content-Type': mimeForCourseFile(objectPath),
      'Content-Length': String(buffer.byteLength),
      'Content-Disposition': `${download ? 'attachment' : 'inline'}; filename*=UTF-8''${encodeURIComponent(fileName)}`,
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}
