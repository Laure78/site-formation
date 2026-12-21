import { NextResponse } from 'next/server';
import { buildSupportPreview } from '@/lib/lms-support-preview';
import {
  getLmsSupportById,
  readLmsSupportFile,
  requireLmsSupportsAccess,
  supportItemAllowed,
} from '@/lib/lms-supports';

export const runtime = 'nodejs';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const access = await requireLmsSupportsAccess();
  if (!access.ok) {
    return NextResponse.json(
      { error: access.status === 401 ? 'Non authentifié' : 'Accès refusé' },
      { status: access.status }
    );
  }

  const { id } = await params;
  const item = getLmsSupportById(id);
  if (!item) {
    return NextResponse.json({ error: 'Support introuvable' }, { status: 404 });
  }
  if (!supportItemAllowed(item, access)) {
    return NextResponse.json({ error: 'Accès refusé' }, { status: 403 });
  }

  try {
    const buffer = await readLmsSupportFile(item);
    const preview = await buildSupportPreview(item, buffer);
    return NextResponse.json(
      { ok: true, preview },
      { headers: { 'Cache-Control': 'private, no-store' } }
    );
  } catch {
    return NextResponse.json({ error: 'Aperçu indisponible' }, { status: 404 });
  }
}
