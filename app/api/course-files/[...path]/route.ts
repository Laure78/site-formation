import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { NextRequest, NextResponse } from 'next/server';
import {
  canReadPrivateCourseSiteFile,
  mimeForCourseFile,
  requireCourseFileSession,
} from '@/lib/course-file-access';

export const runtime = 'nodejs';

const ROOT = path.join(process.cwd(), 'content', 'course-files');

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
  const relative = segments.map((part) => decodeURIComponent(part)).join('/');
  if (!relative || relative.includes('..') || relative.includes('\\')) {
    return NextResponse.json({ error: 'Chemin invalide' }, { status: 400 });
  }

  const allowed = await canReadPrivateCourseSiteFile(access, relative);
  if (!allowed) {
    return NextResponse.json({ error: 'Accès refusé' }, { status: 403 });
  }

  const filePath = path.resolve(ROOT, relative);
  if (!filePath.startsWith(path.resolve(ROOT) + path.sep)) {
    return NextResponse.json({ error: 'Chemin invalide' }, { status: 400 });
  }

  try {
    const buffer = await readFile(filePath);
    const download = request.nextUrl.searchParams.get('download') === '1';
    const fileName = path.basename(filePath);
    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        'Content-Type': mimeForCourseFile(filePath),
        'Content-Length': String(buffer.byteLength),
        'Content-Disposition': `${download ? 'attachment' : 'inline'}; filename*=UTF-8''${encodeURIComponent(fileName)}`,
        'Cache-Control': 'private, no-store',
        'X-Content-Type-Options': 'nosniff',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Fichier indisponible' }, { status: 404 });
  }
}
