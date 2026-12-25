import { NextRequest, NextResponse } from 'next/server';
import { assertCronAuthorized } from '@/lib/cron-auth';
import { executerVeilleOpcoPec } from '@/lib/opco-pec/veille';

export const maxDuration = 120;

export async function GET(req: NextRequest) {
  const denied = assertCronAuthorized(req);
  if (denied) return denied;

  if (!process.env.SUPABASE_SERVICE_ROLE_KEY || !process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return NextResponse.json({ error: 'Config Supabase manquante' }, { status: 500 });
  }

  try {
    const resultat = await executerVeilleOpcoPec();
    return NextResponse.json({ ok: true, ...resultat });
  } catch (error) {
    console.error('Veille PEC OPCO:', error);
    return NextResponse.json({ error: 'Erreur veille' }, { status: 500 });
  }
}
