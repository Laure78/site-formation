import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { google } from 'googleapis';
import { requireAdminAccess } from '@/lib/admin-access';
import { createOAuthClient, persistOAuthTokens } from '@/lib/booking/google-client';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const access = await requireAdminAccess();
  const dest = new URL('/admin/rendez-vous/parametres', req.url);
  if (!access.ok) {
    dest.searchParams.set('google', 'auth');
    return NextResponse.redirect(dest);
  }

  const code = req.nextUrl.searchParams.get('code');
  const state = req.nextUrl.searchParams.get('state');
  const jar = await cookies();
  const expected = jar.get('google_oauth_state')?.value;
  jar.delete('google_oauth_state');

  if (!code || !state || !expected || state !== expected) {
    dest.searchParams.set('google', 'state');
    return NextResponse.redirect(dest);
  }

  const client = createOAuthClient();
  if (!client) {
    dest.searchParams.set('google', 'config');
    return NextResponse.redirect(dest);
  }

  try {
    const { tokens } = await client.getToken(code);
    if (!tokens.refresh_token) {
      dest.searchParams.set('google', 'refresh');
      return NextResponse.redirect(dest);
    }
    client.setCredentials(tokens);
    let email: string | null = null;
    try {
      const oauth2 = google.oauth2({ version: 'v2', auth: client });
      const me = await oauth2.userinfo.get();
      email = me.data.email ?? null;
    } catch {
      email = null;
    }
    await persistOAuthTokens({
      refreshToken: tokens.refresh_token,
      accessToken: tokens.access_token,
      expiryDate: tokens.expiry_date,
      email,
      scopes: tokens.scope,
    });
    dest.searchParams.set('google', 'ok');
    return NextResponse.redirect(dest);
  } catch {
    dest.searchParams.set('google', 'error');
    return NextResponse.redirect(dest);
  }
}
