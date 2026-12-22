'use server';

import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import { requireAdminAccess } from '@/lib/admin-access';
import { inviteApprenantSchema, inviteOrResendApprenant } from '@/lib/invitation';
import { csvSafeCell } from '@/lib/csv-safe';
import { createAdminClient } from '@/lib/supabase/admin';
import { parseApprenantsCsv } from '@/lib/parse-apprenants-csv';
import { namesFromEmail, parseApprenantEmails } from '@/lib/parse-apprenant-emails';
import { checkRateLimit } from '@/lib/rate-limit';
import { revalidatePath } from 'next/cache';
import { saveLmsAutomationSettings } from '@/lib/lms-automation-settings';

export type InviteBatchLink = {
  email: string;
  inviteUrl: string | null;
  status: 'cree' | 'deja_invite' | 'renvoye';
  emailSent: boolean;
};

export type InviteBatchResult = {
  treated: number;
  sent: number;
  alreadyInvited: number;
  invalid: string[];
  duplicatesInInput: string[];
  errors: string[];
  links: InviteBatchLink[];
};

/**
 * Invitation en lot : emails (lignes / virgules / ;) + formation.
 * Ne bloque pas tout le lot si une adresse échoue.
 */
export async function saveLmsAutomationSettingsAction(formData: FormData): Promise<void> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return;
  const admin = await requireAdminAccess();
  if (!admin.ok) return;

  await saveLmsAutomationSettings({
    invitationAutoEnabled: formData.get('invitation_auto_enabled') === 'on',
    satisfactionJ1Enabled: formData.get('satisfaction_j1_enabled') === 'on',
    updatedBy: admin.userId,
  });
  revalidatePath('/admin/apprenants');
}

export async function inviteApprenantsBatchAction(
  emailsRaw: string,
  courseId: string
): Promise<InviteBatchResult | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const admin = await requireAdminAccess();
  if (!admin.ok) return null;

  const rl = checkRateLimit(`admin-invite-batch:${user.id}`, 10, 10 * 60_000);
  if (!rl.ok) {
    return {
      treated: 0,
      sent: 0,
      alreadyInvited: 0,
      invalid: [],
      duplicatesInInput: [],
      errors: ['Trop d’envois récents. Réessayez dans quelques minutes.'],
      links: [],
    };
  }

  const courseParsed = z.string().uuid().safeParse(courseId);
  if (!courseParsed.success) {
    return {
      treated: 0,
      sent: 0,
      alreadyInvited: 0,
      invalid: [],
      duplicatesInInput: [],
      errors: ['Identifiant de formation invalide'],
      links: [],
    };
  }

  const { data: course } = await supabase
    .from('courses')
    .select('id')
    .eq('id', courseParsed.data)
    .eq('published', true)
    .maybeSingle();
  if (!course) {
    return {
      treated: 0,
      sent: 0,
      alreadyInvited: 0,
      invalid: [],
      duplicatesInInput: [],
      errors: ['Formation introuvable ou non publiée'],
      links: [],
    };
  }

  if (emailsRaw.length > 50_000) {
    return {
      treated: 0,
      sent: 0,
      alreadyInvited: 0,
      invalid: [],
      duplicatesInInput: [],
      errors: ['Liste d’emails trop volumineuse'],
      links: [],
    };
  }

  const parsed = parseApprenantEmails(emailsRaw);
  const errors: string[] = [];
  let sent = 0;
  let alreadyInvited = 0;

  if (parsed.valid.length > 80) {
    return {
      treated: 0,
      sent: 0,
      alreadyInvited: 0,
      invalid: parsed.invalid,
      duplicatesInInput: parsed.duplicatesInInput,
      errors: ['Maximum 80 emails par envoi. Découpez la liste.'],
      links: [],
    };
  }

  const links: InviteBatchLink[] = [];

  for (const email of parsed.valid) {
    const names = namesFromEmail(email);
    const input = inviteApprenantSchema.safeParse({
      email,
      firstName: names.firstName,
      lastName: names.lastName,
      formationId: courseParsed.data,
      action: 'create',
    });
    if (!input.success) {
      errors.push(`${email} : ${input.error.issues[0]?.message ?? 'données invalides'}`);
      continue;
    }

    const result = await inviteOrResendApprenant(input.data, admin.userId, {
      renewIfPending: true,
    });
    if (!result.ok) {
      errors.push(`${email} : ${result.error}`);
    } else if (result.status === 'cree' || result.status === 'renvoye') {
      sent++;
      links.push({
        email,
        inviteUrl: result.inviteUrl ?? null,
        status: result.status,
        emailSent: result.emailSent !== false,
      });
    } else if (result.status === 'deja_invite') {
      alreadyInvited++;
      links.push({
        email,
        inviteUrl: result.inviteUrl ?? null,
        status: 'deja_invite',
        emailSent: true,
      });
    }
  }

  return {
    treated: parsed.valid.length + parsed.invalid.length,
    sent,
    alreadyInvited,
    invalid: parsed.invalid,
    duplicatesInInput: parsed.duplicatesInInput,
    errors,
    links,
  };
}

export type ImportPreviewRow = {
  line: number;
  email: string;
  firstName: string;
  lastName: string;
  status: 'ok' | 'error' | 'duplicate';
  message?: string;
};

export async function previewApprenantsImportAction(
  csvText: string,
  courseId: string
): Promise<{ rows: ImportPreviewRow[]; errors: string[] } | null> {
  const admin = await requireAdminAccess();
  if (!admin.ok) return null;

  const courseParsed = z.string().uuid().safeParse(courseId);
  if (!courseParsed.success) {
    return { rows: [], errors: ['Identifiant de formation invalide'] };
  }

  let parsedRows: Record<string, string>[];
  try {
    if (csvText.length > 200_000) {
      return { rows: [], errors: ['Fichier CSV trop volumineux (max 200 Ko)'] };
    }
    parsedRows = parseApprenantsCsv(csvText);
  } catch (e) {
    return { rows: [], errors: [e instanceof Error ? e.message : 'CSV invalide'] };
  }

  if (parsedRows.length === 0) {
    return {
      rows: [],
      errors: ['Aucune ligne de données. Le fichier doit contenir une ligne d’en-tête + au moins 1 apprenant.'],
    };
  }

  const seen = new Set<string>();
  const rows: ImportPreviewRow[] = [];
  for (let i = 0; i < parsedRows.length; i++) {
    const line = i + 2;
    const email = (parsedRows[i].email ?? parsedRows[i].mail ?? '').trim().toLowerCase();
    const firstName = (parsedRows[i].prenom ?? parsedRows[i].first_name ?? parsedRows[i].firstname ?? '').trim();
    const lastName = (parsedRows[i].nom ?? parsedRows[i].last_name ?? parsedRows[i].lastname ?? '').trim();
    if (!email) {
      rows.push({ line, email, firstName, lastName, status: 'error', message: 'E-mail manquant' });
      continue;
    }
    if (seen.has(email)) {
      rows.push({ line, email, firstName, lastName, status: 'duplicate', message: 'Doublon dans le fichier' });
      continue;
    }
    seen.add(email);
    const parsed = inviteApprenantSchema.safeParse({
      email,
      firstName: firstName || 'Apprenant',
      lastName: lastName || '—',
      formationId: courseParsed.data,
      action: 'create',
    });
    if (!parsed.success) {
      rows.push({
        line,
        email,
        firstName,
        lastName,
        status: 'error',
        message: parsed.error.issues[0]?.message ?? 'Données invalides',
      });
      continue;
    }
    rows.push({ line, email, firstName, lastName, status: 'ok' });
  }

  return { rows, errors: [] };
}

export async function importApprenantsAction(
  csvText: string,
  courseId: string
): Promise<{ invited: number; skipped: number; errors: string[] } | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const admin = await requireAdminAccess();
  if (!admin.ok) return null;

  const rl = checkRateLimit(`admin-import-csv:${user.id}`, 5, 10 * 60_000);
  if (!rl.ok) {
    return {
      invited: 0,
      skipped: 0,
      errors: ['Trop d’imports récents. Réessayez dans quelques minutes.'],
    };
  }

  const courseParsed = z.string().uuid().safeParse(courseId);
  if (!courseParsed.success) {
    return { invited: 0, skipped: 0, errors: ['Identifiant de formation invalide'] };
  }

  const { data: course } = await supabase
    .from('courses')
    .select('id')
    .eq('id', courseParsed.data)
    .eq('published', true)
    .maybeSingle();
  if (!course) {
    return { invited: 0, skipped: 0, errors: ['Formation introuvable ou non publiée'] };
  }

  let rows: Record<string, string>[];
  try {
    if (csvText.length > 200_000) {
      return { invited: 0, skipped: 0, errors: ['Fichier CSV trop volumineux (max 200 Ko)'] };
    }
    rows = parseApprenantsCsv(csvText);
  } catch (e) {
    return { invited: 0, skipped: 0, errors: [e instanceof Error ? e.message : 'CSV invalide'] };
  }

  if (rows.length === 0) {
    return {
      invited: 0,
      skipped: 0,
      errors: [
        'Aucune ligne de données. Le fichier doit contenir une ligne d’en-tête + au moins 1 apprenant.',
      ],
    };
  }

  const errors: string[] = [];
  let invited = 0;
  let skipped = 0;
  const seenEmails = new Set<string>();

  for (let i = 0; i < rows.length; i++) {
    const lineNo = i + 2;
    const email = (rows[i].email ?? rows[i].mail ?? '').trim().toLowerCase();
    const firstName = (
      rows[i].prenom ??
      rows[i].first_name ??
      rows[i].firstname ??
      'Apprenant'
    ).trim();
    const lastName = (
      rows[i].nom ??
      rows[i].last_name ??
      rows[i].lastname ??
      '—'
    ).trim();

    if (!email) {
      errors.push(`Ligne ${lineNo} : email manquant`);
      continue;
    }
    if (seenEmails.has(email)) {
      errors.push(`Ligne ${lineNo} : email en doublon dans le fichier (${email})`);
      continue;
    }
    seenEmails.add(email);

    const parsed = inviteApprenantSchema.safeParse({
      email,
      firstName: firstName || 'Apprenant',
      lastName: lastName || '—',
      formationId: courseParsed.data,
      action: 'create',
    });
    if (!parsed.success) {
      errors.push(`Ligne ${lineNo} : ${parsed.error.issues[0]?.message ?? 'données invalides'}`);
      continue;
    }

    const result = await inviteOrResendApprenant(parsed.data, admin.userId);

    if (!result.ok) {
      errors.push(`Ligne ${lineNo} (${email}) : ${result.error}`);
    } else if (result.status === 'cree') {
      invited++;
    } else if (result.status === 'deja_invite') {
      skipped++;
      errors.push(`Ligne ${lineNo} : déjà invité (${email}) — invitation en attente`);
    }
  }

  return { invited, skipped, errors };
}

/** Confirmation après aperçu : envoi uniquement à cette étape. */
export async function confirmApprenantsImportAction(
  csvText: string,
  courseId: string
): Promise<{ invited: number; skipped: number; errors: string[] } | null> {
  return importApprenantsAction(csvText, courseId);
}

/** Server action — renvoi d’invitation (équivalent API action=resend). */
export async function resendInvitationAction(input: {
  email: string;
  firstName: string;
  lastName: string;
  formationId: string;
  invitationId: string;
}): Promise<
  | { ok: true; status: string; inviteUrl?: string; emailSent?: boolean }
  | { ok: false; error: string }
> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: 'Non authentifié' };
  const admin = await requireAdminAccess();
  if (!admin.ok) return { ok: false, error: 'Non autorisé' };

  const parsed = inviteApprenantSchema.safeParse({
    email: input.email,
    firstName: input.firstName,
    lastName: input.lastName,
    formationId: input.formationId,
    action: 'resend',
    invitationId: input.invitationId,
  });
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? 'Données invalides' };
  }

  const result = await inviteOrResendApprenant(parsed.data, admin.userId);
  if (!result.ok) return { ok: false, error: result.error };
  return {
    ok: true,
    status: result.status,
    inviteUrl: result.inviteUrl,
    emailSent: result.emailSent,
  };
}

export async function getApprenantsCsv(): Promise<string | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const admin = await requireAdminAccess();
  if (!admin.ok) return null;

  function csvEscape(val: string | number | null | undefined): string {
    return csvSafeCell(val);
  }

  const [{ data: profiles }, { data: enrollments }, { data: lastSessions }] = await Promise.all([
    supabase
      .from('profiles')
      .select('id, first_name, last_name, full_name, email, created_at')
      .eq('role', 'apprenant')
      .order('created_at', { ascending: false }),
    supabase.from('enrollments').select('user_id, course_id, progress_percent, created_at, courses(title)'),
    supabase.from('session_logs').select('user_id, started_at').order('started_at', { ascending: false }),
  ]);

  const lastByUser: Record<string, string> = {};
  for (const s of lastSessions ?? []) {
    if (!lastByUser[s.user_id]) lastByUser[s.user_id] = s.started_at;
  }
  const maxProgress: Record<string, number> = {};
  for (const e of enrollments ?? []) {
    maxProgress[e.user_id] = Math.max(maxProgress[e.user_id] ?? 0, e.progress_percent ?? 0);
  }
  const getStatut = (uid: string) =>
    (maxProgress[uid] ?? 0) >= 100 ? 'Terminé' : lastByUser[uid] ? 'Actif' : 'Inactif';

  const enrollmentsList = enrollments ?? [];
  const rows = [
    ['Nom', 'Email', 'Formation', 'Progression %', 'Dernière connexion', 'Statut', 'Date inscription'],
    ...enrollmentsList.map(
      (e: {
        user_id: string;
        progress_percent: number;
        created_at: string;
        courses?: { title?: string } | { title?: string }[];
      }) => {
        const p = (profiles ?? []).find((x) => x.id === e.user_id);
        const name =
          [p?.first_name, p?.last_name].filter(Boolean).join(' ') || p?.full_name || p?.email || '—';
        const c = Array.isArray(e.courses) ? e.courses[0] : e.courses;
        const last = lastByUser[e.user_id]
          ? new Date(lastByUser[e.user_id]).toLocaleDateString('fr-FR')
          : '—';
        return [
          name,
          p?.email ?? '',
          c?.title ?? 'Formation',
          String(e.progress_percent),
          last,
          getStatut(e.user_id),
          new Date(e.created_at).toLocaleDateString('fr-FR'),
        ];
      }
    ),
  ];
  if (enrollmentsList.length === 0 && (profiles ?? []).length > 0) {
    for (const p of profiles ?? []) {
      const name =
        [p.first_name, p.last_name].filter(Boolean).join(' ') || p.full_name || p.email || '—';
      rows.push([
        name,
        p.email ?? '',
        '—',
        '0',
        '—',
        getStatut(p.id),
        new Date(p.created_at).toLocaleDateString('fr-FR'),
      ]);
    }
  }
  return rows.map((r) => r.map(csvEscape).join(';')).join('\n');
}

export async function resetProgressionAction(userId: string, courseId: string): Promise<boolean> {
  const ids = z.object({ userId: z.string().uuid(), courseId: z.string().uuid() }).safeParse({
    userId,
    courseId,
  });
  if (!ids.success) return false;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return false;
  const admin = await requireAdminAccess();
  if (!admin.ok) return false;

  const { data: modules } = await supabase.from('modules').select('id').eq('course_id', ids.data.courseId);
  const moduleIds = (modules ?? []).map((m) => m.id);
  const { data: lessons } =
    moduleIds.length > 0
      ? await supabase.from('lessons').select('id').in('module_id', moduleIds)
      : { data: [] };

  const lessonIds = (lessons ?? []).map((l) => l.id);
  if (lessonIds.length > 0) {
    await supabase.from('lesson_progress').delete().eq('user_id', ids.data.userId).in('lesson_id', lessonIds);
  }
  await supabase
    .from('enrollments')
    .update({ progress_percent: 0 })
    .eq('user_id', ids.data.userId)
    .eq('course_id', ids.data.courseId);
  return true;
}

export async function supprimerInscriptionAction(userId: string, courseId: string): Promise<boolean> {
  const ids = z.object({ userId: z.string().uuid(), courseId: z.string().uuid() }).safeParse({
    userId,
    courseId,
  });
  if (!ids.success) return false;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return false;
  const admin = await requireAdminAccess();
  if (!admin.ok) return false;

  const { data: modules } = await supabase.from('modules').select('id').eq('course_id', ids.data.courseId);
  const moduleIds = (modules ?? []).map((m) => m.id);
  const { data: lessons } =
    moduleIds.length > 0
      ? await supabase.from('lessons').select('id').in('module_id', moduleIds)
      : { data: [] };
  const lessonIds = (lessons ?? []).map((l) => l.id);

  if (lessonIds.length > 0) {
    await supabase.from('lesson_progress').delete().eq('user_id', ids.data.userId).in('lesson_id', lessonIds);
  }
  await supabase.from('enrollments').delete().eq('user_id', ids.data.userId).eq('course_id', ids.data.courseId);
  return true;
}

export async function bulkSetLearnerAccountStatusAction(
  userIds: string[],
  status: 'active' | 'disabled'
): Promise<{ ok: true; updated: number } | { ok: false; error: string }> {
  const adminAccess = await requireAdminAccess();
  if (!adminAccess.ok) return { ok: false, error: 'Non autorisé.' };
  const ids = [...new Set(userIds)].filter((id) => z.string().uuid().safeParse(id).success).slice(0, 100);
  if (ids.length === 0) return { ok: false, error: 'Aucun compte sélectionné.' };

  const admin = createAdminClient();
  const { data: profiles, error: loadError } = await admin
    .from('profiles')
    .select('id, role')
    .in('id', ids);
  if (loadError) return { ok: false, error: loadError.message };
  const learnerIds = (profiles ?? []).filter((p) => p.role === 'apprenant').map((p) => p.id);
  if (learnerIds.length === 0) return { ok: false, error: 'Aucun compte apprenant dans la sélection.' };

  const { error } = await admin.from('profiles').update({ account_status: status }).in('id', learnerIds);
  if (error) return { ok: false, error: error.message };
  revalidatePath('/admin/apprenants');
  return { ok: true, updated: learnerIds.length };
}

export async function setLearnerAccountStatusAction(
  userId: string,
  status: 'active' | 'disabled'
): Promise<{ ok: true } | { ok: false; error: string }> {
  const adminAccess = await requireAdminAccess();
  if (!adminAccess.ok) return { ok: false, error: 'Non autorisé.' };
  const parsed = z.string().uuid().safeParse(userId);
  if (!parsed.success) return { ok: false, error: 'Compte introuvable.' };

  const admin = createAdminClient();
  const { data: profile } = await admin
    .from('profiles')
    .select('id, role')
    .eq('id', parsed.data)
    .maybeSingle();
  if (!profile || profile.role !== 'apprenant') {
    return { ok: false, error: 'Seuls les comptes apprenants peuvent être suspendus ici.' };
  }

  const { error } = await admin.from('profiles').update({ account_status: status }).eq('id', parsed.data);
  if (error) return { ok: false, error: error.message };
  revalidatePath('/admin/apprenants');
  revalidatePath(`/admin/apprenants/${parsed.data}`);
  return { ok: true };
}

export async function setEnrollmentStatusAction(
  userId: string,
  courseId: string,
  status: 'active' | 'cancelled'
): Promise<{ ok: true } | { ok: false; error: string }> {
  const adminAccess = await requireAdminAccess();
  if (!adminAccess.ok) return { ok: false, error: 'Non autorisé.' };
  const ids = z.object({ userId: z.string().uuid(), courseId: z.string().uuid() }).safeParse({
    userId,
    courseId,
  });
  if (!ids.success) return { ok: false, error: 'Inscription introuvable.' };

  const admin = createAdminClient();
  const { error } = await admin
    .from('enrollments')
    .update({ status })
    .eq('user_id', ids.data.userId)
    .eq('course_id', ids.data.courseId);
  if (error) return { ok: false, error: error.message };
  revalidatePath(`/admin/apprenants/${ids.data.userId}`);
  revalidatePath('/admin/apprenants');
  return { ok: true };
}

export async function revokeLearnerInvitationAction(
  invitationId: string
): Promise<{ ok: boolean; error?: string }> {
  const adminAccess = await requireAdminAccess();
  if (!adminAccess.ok) return { ok: false, error: 'Non autorisé.' };

  const parsed = z.string().uuid().safeParse(invitationId);
  if (!parsed.success) return { ok: false, error: 'Invitation introuvable.' };

  const admin = createAdminClient();
  const { data, error } = await admin
    .from('invitations')
    .update({ status: 'revoked' })
    .eq('id', parsed.data)
    .in('status', ['pending', 'expired'])
    .select('id')
    .maybeSingle();

  if (error || !data) return { ok: false, error: 'Révocation impossible.' };
  revalidatePath('/admin/invitations');
  revalidatePath('/admin/apprenants');
  return { ok: true };
}
