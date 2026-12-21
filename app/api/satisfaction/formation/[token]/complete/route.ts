import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { markQuestionnaireComplete } from '@/lib/training-ops/satisfaction/service';
import { checkRateLimit, clientIpFromRequest } from '@/lib/rate-limit';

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
  const { data: row } = await supabase
    .from('training_participant_satisfaction')
    .select('id, questionnaire_status')
    .eq('access_token', token)
    .maybeSingle();

  if (!row) {
    return NextResponse.json({ error: 'Lien invalide' }, { status: 404 });
  }
  if (row.questionnaire_status === 'complete') {
    return NextResponse.json({ ok: true, already: true });
  }

  await markQuestionnaireComplete(row.id, { origin: 'system' });
  return NextResponse.json({ ok: true });
}
