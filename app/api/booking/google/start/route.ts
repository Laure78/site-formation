import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { randomBytes } from 'node:crypto';
import { requireAdminAccess } from '@/lib/admin-access';
import { createOAuthClient, GOOGLE_BOOKING_SCOPES } from '@/lib/booking/google-client';

export const dynamic = 'force-dynamic';

export async function GET() {
  const access = await requireAdminAccess();
  if (!access.ok) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
  }
  const client = createOAuthClient();
  if (!client) {
    return NextResponse.json(
      { error: 'GOOGLE_OAUTH_CLIENT_ID / GOOGLE_OAUTH_CLIENT_SECRET manquants.' },
      { status: 500 },
    );
  }
  const state = randomBytes(24).toString('hex');
  const jar = await cookies();
  jar.set('google_oauth_state', state, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 600,
  });
  const url = client.generateAuthUrl({
    access_type: 'offline',
    prompt: 'consent',
    scope: [...GOOGLE_BOOKING_SCOPES],
    state,
    include_granted_scopes: false,
  });
  return NextResponse.redirect(url);
}
