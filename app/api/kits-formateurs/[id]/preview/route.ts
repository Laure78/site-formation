import { NextResponse } from 'next/server';
import { buildSupportPreview } from '@/lib/lms-support-preview';
import {
  getKitFormateurItemById,
  readKitFormateurFile,
  requireKitsFormateursAccess,
} from '@/lib/kits-formateurs';
import type { LmsSupportItem } from '@/lib/lms-supports-display';

export const runtime = 'nodejs';

export async function GET(
  _request: Request,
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
    const previewItem: LmsSupportItem = {
      id: item.id,
      title: item.title,
      ext: item.ext,
      fileName: item.fileName,
      downloadName: item.downloadName,
      size: item.size,
      sha256: item.id,
      packs: [item.kitId],
      mime: item.mime,
    };
    const preview = await buildSupportPreview(previewItem, buffer);
    if (preview.kind === 'archive') {
      preview.files = preview.files.map((file) => ({
        ...file,
        name: file.name.replace(/\b(etdn|edn|capron|ascco|g[ée]cape|promotech|balas)\b/gi, 'metier'),
      }));
    }
    return NextResponse.json(
      { ok: true, preview },
      { headers: { 'Cache-Control': 'private, no-store' } }
    );
  } catch {
    return NextResponse.json({ error: 'Aperçu indisponible' }, { status: 404 });
  }
}
