import { NextResponse } from 'next/server';
import { requireAdminAccess } from '@/lib/admin-access';
import { createAdminClient } from '@/lib/supabase/admin';
import { getTrainingSession } from '@/lib/training-ops/sessions';
import { listSessionParticipants } from '@/lib/training-ops/participants';

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const access = await requireAdminAccess();
  if (!access.ok) {
    return NextResponse.json({ error: 'Accès refusé' }, { status: 403 });
  }
  const { id } = await context.params;
  const session = await getTrainingSession(id);
  if (!session) return NextResponse.json({ error: 'Session introuvable' }, { status: 404 });

  const admin = createAdminClient();
  const [participants, documents, sheets, report, evaluations] = await Promise.all([
    listSessionParticipants(id).catch(() => []),
    admin.from('training_session_documents').select('id, title, category, status, version_label, created_at').eq('session_id', id),
    admin.from('training_attendance_sheets').select('id, label, sheet_date, rows:training_attendance_rows(participant_id, status)').eq('session_id', id),
    admin.from('training_trainer_reports').select('*').eq('session_id', id).maybeSingle(),
    admin.from('training_session_evaluations').select('id, eval_type, status, score, received_at').eq('session_id', id),
  ]);

  const payload = {
    exportedAt: new Date().toISOString(),
    notice:
      'Export organisationnel. Une présence n’est pas une signature. Aucune preuve n’est générée automatiquement.',
    session,
    participants,
    documents: documents.data ?? [],
    attendance: sheets.data ?? [],
    report: report.data ?? null,
    evaluations: evaluations.data ?? [],
  };

  return new NextResponse(JSON.stringify(payload, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Disposition': `attachment; filename="dossier-session-${id}.json"`,
    },
  });
}
