import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { markQuestionnaireComplete } from '@/lib/training-ops/satisfaction/service';
import { checkRateLimit, clientIpFromRequest } from '@/lib/rate-limit';
import { findSatisfactionByAccessToken } from '@/lib/training-ops/satisfaction/token';

export async function POST(
  req: NextRequest,
  ctx: { params: Promise<{ token: string }> },
) {
  const ip = clientIpFromRequest(req);
  const rl = checkRateLimit(`satisfaction-complete:${ip}`, 10, 15 * 60_000);
  if (!rl.ok) {
    return NextResponse.json(
      { error: 'Trop de tentatives. Réessayez plus tard.' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSec) } }
    );
  }

  const { token } = await ctx.params;
  if (!token || token.length > 80) {
    return NextResponse.json({ error: 'Lien invalide' }, { status: 404 });
  }
  const supabase = createAdminClient();
  const row = await findSatisfactionByAccessToken(
    supabase,
    token,
    'id, questionnaire_status, questionnaire_first_sent_at, access_token_expires_at'
  );

  if (!row) {
    return NextResponse.json({ error: 'Lien invalide' }, { status: 404 });
  }
  if (row.questionnaire_status === 'complete') {
    return NextResponse.json({ ok: true, already: true });
  }

  await markQuestionnaireComplete(row.id, { origin: 'system' });
  return NextResponse.json({ ok: true });
}
