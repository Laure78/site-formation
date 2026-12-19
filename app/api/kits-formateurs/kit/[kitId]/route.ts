import { NextResponse } from 'next/server';
import { zipSync } from 'fflate';
import {
  getKitFormateurById,
  getKitFormateurItems,
  readKitFormateurFile,
  requireKitsFormateursAccess,
} from '@/lib/kits-formateurs';

export const runtime = 'nodejs';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ kitId: string }> }
) {
  const access = await requireKitsFormateursAccess();
  if (!access.ok) {
    return NextResponse.json(
      { error: access.status === 401 ? 'Non authentifié' : 'Accès refusé' },
      { status: access.status }
    );
  }

  const { kitId } = await params;
  const kit = getKitFormateurById(kitId);
  if (!kit) {
    return NextResponse.json({ error: 'Kit introuvable' }, { status: 404 });
  }

  try {
    const files: Record<string, Uint8Array> = {};
    for (const item of getKitFormateurItems(kit.id)) {
      const buffer = await readKitFormateurFile(item);
      files[item.downloadName] = new Uint8Array(buffer);
    }
    const zipped = zipSync(files, { level: 6 });
    const filename = `kit-formateur-${kit.id}.zip`;
    return new NextResponse(zipped, {
      status: 200,
      headers: {
        'Content-Type': 'application/zip',
        'Content-Length': String(zipped.byteLength),
        'Content-Disposition': `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`,
        'Cache-Control': 'private, no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Kit indisponible' }, { status: 404 });
  }
}
