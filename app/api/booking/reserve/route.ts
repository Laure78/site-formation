import { NextRequest, NextResponse } from 'next/server';
import { reserveDiscoveryCall } from '@/lib/booking/reservations';

export const dynamic = 'force-dynamic';

function clientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first && first.length <= 64) return first;
  }
  return req.headers.get('x-real-ip')?.trim() || 'unknown';
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: 'Requête invalide.' }, { status: 400 });
  }

  const result = await reserveDiscoveryCall({
    startAt: String(body.startAt ?? ''),
    endAt: String(body.endAt ?? ''),
    prenom: String(body.prenom ?? ''),
    nom: String(body.nom ?? ''),
    email: String(body.email ?? ''),
    entreprise: String(body.entreprise ?? ''),
    fonction: body.fonction ? String(body.fonction) : undefined,
    telephone: body.telephone ? String(body.telephone) : undefined,
    ville: body.ville ? String(body.ville) : undefined,
    personnes: body.personnes ? String(body.personnes) : undefined,
    topic: String(body.topic ?? 'autre'),
    notes: body.notes ? String(body.notes) : undefined,
    sourcePage: body.sourcePage ? String(body.sourcePage) : undefined,
    website: body.website ? String(body.website) : undefined,
    idempotencyKey: body.idempotencyKey ? String(body.idempotencyKey) : undefined,
    ip: clientIp(req),
    typeRdv: body.typeRdv === 'telephone' ? 'telephone' : 'visio',
  });

  return NextResponse.json(result, { status: result.ok ? 200 : 409 });
}
