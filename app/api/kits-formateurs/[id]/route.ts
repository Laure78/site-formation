import { NextRequest, NextResponse } from 'next/server';
import {
  getKitFormateurItemById,
  readKitFormateurFile,
  requireKitsFormateursAccess,
} from '@/lib/kits-formateurs';

export const runtime = 'nodejs';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const access = await requireKitsFormateursAccess();
  if (!access.ok) {
    return NextResponse.json(
      { error: access.status === 401 ? 'Non authentifié' : 'Accès refusé' },
      { status: access.status }
    );
  }

  const { id } = await params;
  const item = getKitFormateurItemById(id);
  if (!item) {
    return NextResponse.json({ error: 'Fichier introuvable' }, { status: 404 });
  }

  try {
    const buffer = await readKitFormateurFile(item);
    const download = request.nextUrl.searchParams.get('download') === '1';
    const disposition = download ? 'attachment' : 'inline';
    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        'Content-Type': item.mime,
        'Content-Length': String(buffer.byteLength),
        'Content-Disposition': `${disposition}; filename*=UTF-8''${encodeURIComponent(item.downloadName)}`,
        'Cache-Control': 'private, no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Fichier indisponible' }, { status: 404 });
  }
}
