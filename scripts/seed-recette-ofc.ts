/**
 * Jeu de recette fictif — base locale uniquement.
 * Refuse toute URL qui n’est pas 127.0.0.1 / localhost.
 *
 * Usage :
 *   RECETTE_SUPABASE_URL=http://127.0.0.1:54321 \
 *   RECETTE_SERVICE_ROLE_KEY=... \
 *   npx tsx scripts/seed-recette-ofc.ts
 */
import { createHash, randomBytes } from 'node:crypto';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = process.env.RECETTE_SUPABASE_URL ?? '';
const key = process.env.RECETTE_SERVICE_ROLE_KEY ?? '';

if (!url.includes('127.0.0.1') && !url.includes('localhost')) {
  console.error('Refus : RECETTE_SUPABASE_URL doit cibler la base locale.');
  process.exit(1);
}
if (!key) {
  console.error('RECETTE_SERVICE_ROLE_KEY manquante.');
  process.exit(1);
}

const admin = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
const PASSWORD = 'RecetteOfc-2026!';

type SeedUser = {
  email: string;
  role: 'admin' | 'formateur' | 'apprenant';
  name: string;
  status?: string;
};

const USERS: SeedUser[] = [
  { email: 'admin.recette@example.test', role: 'admin', name: 'Admin Recette' },
  { email: 'formateur.a@example.test', role: 'formateur', name: 'Formateur A' },
  { email: 'formateur.b@example.test', role: 'formateur', name: 'Formateur B' },
  { email: 'alpha01@example.test', role: 'apprenant', name: 'Alpha 01' },
  { email: 'alpha02@example.test', role: 'apprenant', name: 'Alpha 02' },
  { email: 'alpha03@example.test', role: 'apprenant', name: 'Alpha 03' },
  { email: 'beta01@example.test', role: 'apprenant', name: 'Beta 01' },
  { email: 'beta02@example.test', role: 'apprenant', name: 'Beta 02' },
  { email: 'beta03@example.test', role: 'apprenant', name: 'Beta 03' },
  { email: 'suspendu@example.test', role: 'apprenant', name: 'Compte Suspendu', status: 'disabled' },
  { email: 'invite@example.test', role: 'apprenant', name: 'Compte Invite', status: 'invited' },
];

function hashToken(token: string) {
  return createHash('sha256').update(token).digest('hex');
}

async function must<T>(label: string, result: { data: T; error: { message: string } | null }): Promise<T> {
  if (result.error) throw new Error(`${label}: ${result.error.message}`);
  return result.data;
}

async function ensureUser(user: SeedUser) {
  const listed = await admin.auth.admin.listUsers({ page: 1, perPage: 200 });
  const existing = listed.data.users.find((u) => u.email === user.email);
  const id =
    existing?.id ??
    (
      await admin.auth.admin.createUser({
        email: user.email,
        password: PASSWORD,
        email_confirm: true,
        user_metadata: { full_name: user.name },
      })
    ).data.user?.id;
  if (!id) throw new Error(`Utilisateur impossible : ${user.email}`);
  await admin.from('profiles').upsert({
    id,
    email: user.email,
    full_name: user.name,
    role: user.role,
    account_status: user.status ?? 'active',
  });
  return id;
}

async function ensureCompany(name: string) {
  const existing = await admin.from('training_companies').select('id').ilike('name', name).maybeSingle();
  if (existing.data?.id) return existing.data.id as string;
  const created = await admin.from('training_companies').insert({ name }).select('id').single();
  if (created.error) throw new Error(created.error.message);
  return created.data.id as string;
}

async function ensureProgram(client: SupabaseClient, courseId: string) {
  const existing = await client
    .from('training_programs')
    .select('id')
    .eq('catalogue_code', 'RECETTE-NIV')
    .maybeSingle();
  if (existing.data?.id) return existing.data.id as string;
  const created = await client
    .from('training_programs')
    .insert({
      catalogue_code: 'RECETTE-NIV',
      course_id: courseId,
      title: 'Formation IA BTP — recette locale',
      slug: 'recette-ia-btp',
      default_duration_hours: 7,
      default_modality: 'presentiel',
    })
    .select('id')
    .single();
  if (created.error) throw new Error(created.error.message);
  return created.data.id as string;
}

async function ensureCourse() {
  const existing = await admin.from('courses').select('id').eq('slug', 'recette-ia-btp').maybeSingle();
  if (existing.data?.id) return existing.data.id as string;
  const created = await admin
    .from('courses')
    .insert({
      slug: 'recette-ia-btp',
      title: 'Parcours recette IA BTP',
      description: 'Cours fictif de recette locale. Aucune donnée réelle.',
      published: true,
    })
    .select('id')
    .single();
  if (created.error) throw new Error(created.error.message);
  return created.data.id as string;
}

async function ensureModuleLesson(courseId: string) {
  const existingModule = await admin.from('modules').select('id').eq('course_id', courseId).maybeSingle();
  let moduleId = existingModule.data?.id as string | undefined;
  if (!moduleId) {
    const created = await admin
      .from('modules')
      .insert({ course_id: courseId, title: 'Module recette', order_index: 0 })
      .select('id')
      .single();
    if (created.error) throw new Error(created.error.message);
    moduleId = created.data.id as string;
  }
  const existingLesson = await admin.from('lessons').select('id').eq('module_id', moduleId).maybeSingle();
  if (existingLesson.data?.id) return { moduleId, lessonId: existingLesson.data.id as string };

  const published = {
    __ofcLesson: 1,
    publishedBlocks: [
      {
        id: 'recette_intro',
        type: 'richtext',
        data: { html: '<p>Leçon publiée de recette. Relire avant usage.</p>' },
      },
    ],
    draftBlocks: [
      {
        id: 'recette_brouillon',
        type: 'richtext',
        data: { html: '<p>Brouillon non visible des apprenants.</p>' },
      },
    ],
    versions: [],
    updatedAt: new Date().toISOString(),
    scheduledPublishAt: null,
  };

  const createdLesson = await admin
    .from('lessons')
    .insert({
      module_id: moduleId,
      title: 'Leçon recette',
      type: 'texte',
      content_text: JSON.stringify(published),
      order_index: 0,
      duration_minutes: 20,
    })
    .select('id')
    .single();
  if (createdLesson.error) throw new Error(createdLesson.error.message);
  return { moduleId, lessonId: createdLesson.data.id as string };
}

async function ensurePerson(params: {
  email: string;
  first: string;
  last: string;
  companyId: string | null;
  profileId: string | null;
}) {
  const existing = await admin.from('training_people').select('id').ilike('email', params.email).maybeSingle();
  if (existing.data?.id) {
    await admin
      .from('training_people')
      .update({
        first_name: params.first,
        last_name: params.last,
        company_id: params.companyId,
        profile_id: params.profileId,
      })
      .eq('id', existing.data.id);
    return existing.data.id as string;
  }
  const created = await admin
    .from('training_people')
    .insert({
      first_name: params.first,
      last_name: params.last,
      email: params.email,
      company_id: params.companyId,
      profile_id: params.profileId,
    })
    .select('id')
    .single();
  if (created.error) throw new Error(created.error.message);
  return created.data.id as string;
}

async function ensureSession(params: {
  reference: string;
  name: string;
  status: string;
  programId: string;
  companyId: string | null;
  trainerId: string | null;
  startsOn: string;
  endsOn: string;
}) {
  const existing = await admin.from('training_sessions').select('id').eq('reference', params.reference).maybeSingle();
  if (existing.data?.id) return existing.data.id as string;
  const created = await admin
    .from('training_sessions')
    .insert({
      reference: params.reference,
      name: params.name,
      status: params.status,
      program_id: params.programId,
      company_id: params.companyId,
      primary_trainer_id: params.trainerId,
      starts_on: params.startsOn,
      ends_on: params.endsOn,
      duration_hours: 7,
      modality: 'presentiel',
      location_address: '61 rue de Lyon',
      location_city: 'Paris',
      max_participants: 8,
    })
    .select('id')
    .single();
  if (created.error) throw new Error(`${params.reference}: ${created.error.message}`);
  return created.data.id as string;
}

async function ensureParticipant(sessionId: string, personId: string) {
  const existing = await admin
    .from('training_session_participants')
    .select('id')
    .eq('session_id', sessionId)
    .eq('person_id', personId)
    .maybeSingle();
  if (existing.data?.id) return existing.data.id as string;
  const created = await admin
    .from('training_session_participants')
    .insert({ session_id: sessionId, person_id: personId, status: 'confirme' })
    .select('id')
    .single();
  if (created.error) throw new Error(created.error.message);
  return created.data.id as string;
}

async function ensureInvitation(params: {
  email: string;
  formationId: string;
  status: 'pending' | 'expired' | 'revoked';
  expiresAt: string;
  firstName: string;
  lastName: string;
}) {
  const existing = await admin
    .from('invitations')
    .select('id')
    .eq('email', params.email)
    .eq('status', params.status)
    .maybeSingle();
  if (existing.data?.id) return;
  const token = randomBytes(24).toString('hex');
  const { error } = await admin.from('invitations').insert({
    email: params.email,
    formation_id: params.formationId,
    token_hash: hashToken(token),
    status: params.status,
    expires_at: params.expiresAt,
    first_name: params.firstName,
    last_name: params.lastName,
    sent_count: 1,
  });
  if (error) throw new Error(`invitation ${params.email}: ${error.message}`);
}

async function main() {
  const ids: Record<string, string> = {};
  for (const user of USERS) {
    ids[user.email] = await ensureUser(user);
  }

  for (const [email, first, last] of [
    ['formateur.a@example.test', 'Formateur', 'A'],
    ['formateur.b@example.test', 'Formateur', 'B'],
  ] as const) {
    const upsert = await admin.from('extranet_trainers').upsert(
      {
        user_id: ids[email],
        email,
        first_name: first,
        last_name: last,
        status: 'active',
      },
      { onConflict: 'email' }
    );
    if (upsert.error) throw new Error(upsert.error.message);
  }

  const companyA = await ensureCompany('Entreprise Alpha BTP');
  const companyB = await ensureCompany('Entreprise Beta Construction');
  const courseId = await ensureCourse();
  await ensureModuleLesson(courseId);
  const programId = await ensureProgram(admin, courseId);

  const people: Record<string, string> = {};
  const learners: Array<[string, string, string, string]> = [
    ['alpha01@example.test', 'Alpha', '01', companyA],
    ['alpha02@example.test', 'Alpha', '02', companyA],
    ['alpha03@example.test', 'Alpha', '03', companyA],
    ['beta01@example.test', 'Beta', '01', companyB],
    ['beta02@example.test', 'Beta', '02', companyB],
    ['beta03@example.test', 'Beta', '03', companyB],
  ];
  for (const [email, first, last, companyId] of learners) {
    people[email] = await ensurePerson({
      email,
      first,
      last,
      companyId,
      profileId: ids[email],
    });
    const enroll = await admin.from('enrollments').upsert(
      { user_id: ids[email], course_id: courseId, progress_percent: email.startsWith('alpha01') ? 40 : 0 },
      { onConflict: 'user_id,course_id' }
    );
    if (enroll.error) {
      const retry = await admin.from('enrollments').insert({
        user_id: ids[email],
        course_id: courseId,
        progress_percent: 0,
      });
      if (retry.error && !retry.error.message.toLowerCase().includes('duplicate')) {
        throw new Error(retry.error.message);
      }
    }
  }

  const sessionAlpha = await ensureSession({
    reference: 'RECETTE-ALPHA-2026',
    name: 'Intra Alpha — en cours',
    status: 'en_cours',
    programId,
    companyId: companyA,
    trainerId: ids['formateur.a@example.test'],
    startsOn: '2026-12-21',
    endsOn: '2026-12-22',
  });
  const sessionBeta = await ensureSession({
    reference: 'RECETTE-BETA-2026',
    name: 'Intra Beta — planifiée',
    status: 'planifiee',
    programId,
    companyId: companyB,
    trainerId: ids['formateur.b@example.test'],
    startsOn: '2027-01-12',
    endsOn: '2027-01-12',
  });
  const sessionCollective = await ensureSession({
    reference: 'RECETTE-COLLECTIVE-2026',
    name: 'Session collective Paris 12e',
    status: 'confirmee',
    programId,
    companyId: null,
    trainerId: ids['formateur.a@example.test'],
    startsOn: '2027-01-20',
    endsOn: '2027-01-20',
  });
  const sessionCancelled = await ensureSession({
    reference: 'RECETTE-ANNULEE-2026',
    name: 'Session annulée recette',
    status: 'annulee',
    programId,
    companyId: companyA,
    trainerId: ids['formateur.a@example.test'],
    startsOn: '2026-11-10',
    endsOn: '2026-11-10',
  });
  const sessionDone = await ensureSession({
    reference: 'RECETTE-TERMINEE-2026',
    name: 'Session terminée recette',
    status: 'terminee',
    programId,
    companyId: companyB,
    trainerId: ids['formateur.b@example.test'],
    startsOn: '2026-10-05',
    endsOn: '2026-10-05',
  });

  for (const email of ['alpha01@example.test', 'alpha02@example.test', 'alpha03@example.test']) {
    await ensureParticipant(sessionAlpha, people[email]);
    await ensureParticipant(sessionCollective, people[email]);
  }
  for (const email of ['beta01@example.test', 'beta02@example.test', 'beta03@example.test']) {
    await ensureParticipant(sessionBeta, people[email]);
    await ensureParticipant(sessionDone, people[email]);
  }

  const resourceDraft = await admin
    .from('training_session_resources')
    .select('id')
    .eq('session_id', sessionAlpha)
    .eq('title', 'Support brouillon recette')
    .maybeSingle();
  if (!resourceDraft.data?.id) {
    await must(
      'ressource brouillon',
      await admin.from('training_session_resources').insert({
        session_id: sessionAlpha,
        title: 'Support brouillon recette',
        resource_type: 'pdf',
        is_published: false,
        is_hidden: false,
      })
    );
  }
  const resourcePublished = await admin
    .from('training_session_resources')
    .select('id')
    .eq('session_id', sessionAlpha)
    .eq('title', 'Support publié recette')
    .maybeSingle();
  if (!resourcePublished.data?.id) {
    await must(
      'ressource publiée',
      await admin.from('training_session_resources').insert({
        session_id: sessionAlpha,
        title: 'Support publié recette',
        resource_type: 'presentation',
        is_published: true,
      })
    );
  }

  const now = Date.now();
  await ensureInvitation({
    email: 'invite@example.test',
    formationId: courseId,
    status: 'pending',
    expiresAt: new Date(now + 7 * 86400000).toISOString(),
    firstName: 'Compte',
    lastName: 'Invite',
  });
  await ensureInvitation({
    email: 'expiree@example.test',
    formationId: courseId,
    status: 'expired',
    expiresAt: new Date(now - 86400000).toISOString(),
    firstName: 'Invitation',
    lastName: 'Expiree',
  });
  await ensureInvitation({
    email: 'revoquee@example.test',
    formationId: courseId,
    status: 'revoked',
    expiresAt: new Date(now + 86400000).toISOString(),
    firstName: 'Invitation',
    lastName: 'Revoquee',
  });

  const trainerA = await admin
    .from('extranet_trainers')
    .select('id')
    .eq('email', 'formateur.a@example.test')
    .maybeSingle();
  const trainerB = await admin
    .from('extranet_trainers')
    .select('id')
    .eq('email', 'formateur.b@example.test')
    .maybeSingle();

  let extranetProgramId: string | null = null;
  const existingXp = await admin.from('extranet_programs').select('id').eq('slug', 'recette-ia-btp').maybeSingle();
  if (existingXp.data?.id) {
    extranetProgramId = existingXp.data.id as string;
  } else {
    const createdXp = await admin
      .from('extranet_programs')
      .insert({
        title: 'Programme recette IA BTP',
        slug: 'recette-ia-btp',
        catalogue_code: 'RECETTE-NIV',
        training_program_id: programId,
      })
      .select('id')
      .single();
    if (createdXp.error) throw new Error(createdXp.error.message);
    extranetProgramId = createdXp.data.id as string;
  }

  let versionId: string | null = null;
  const existingVersion = await admin
    .from('extranet_program_versions')
    .select('id')
    .eq('program_id', extranetProgramId)
    .eq('version_label', '1')
    .maybeSingle();
  if (existingVersion.data?.id) {
    versionId = existingVersion.data.id as string;
  } else {
    const createdVersion = await admin
      .from('extranet_program_versions')
      .insert({
        program_id: extranetProgramId,
        version_label: '1',
        objectives_md: 'Objectifs fictifs de recette.',
        duration_hours: 7,
        is_current: true,
      })
      .select('id')
      .single();
    if (createdVersion.error) throw new Error(createdVersion.error.message);
    versionId = createdVersion.data.id as string;
  }

  async function ensureMission(
    sessionId: string,
    trainerRowId: string,
    title: string,
    startsOn: string,
    endsOn: string,
    status: string
  ) {
    const existing = await admin
      .from('extranet_missions')
      .select('id')
      .eq('training_session_id', sessionId)
      .eq('trainer_id', trainerRowId)
      .maybeSingle();
    if (existing.data?.id) {
      await admin.from('extranet_missions').update({ ends_on: endsOn, starts_on: startsOn }).eq('id', existing.data.id);
      return;
    }
    const created = await admin.from('extranet_missions').insert({
      trainer_id: trainerRowId,
      program_version_id: versionId,
      training_session_id: sessionId,
      title,
      status,
      modality: 'presentiel',
      starts_on: startsOn,
      ends_on: endsOn,
      location_city: 'Paris',
      location_address: '61 rue de Lyon',
    });
    if (created.error) throw new Error(created.error.message);
  }

  if (trainerA.data?.id && trainerB.data?.id && versionId) {
    await ensureMission(sessionAlpha, trainerA.data.id, 'Intra Alpha — en cours', '2026-12-21', '2026-12-22', 'in_progress');
    await ensureMission(sessionCollective, trainerA.data.id, 'Session collective Paris 12e', '2027-01-20', '2027-01-20', 'confirmed');
    await ensureMission(sessionBeta, trainerB.data.id, 'Intra Beta — planifiée', '2027-01-12', '2027-01-12', 'confirmed');
    await ensureMission(sessionDone, trainerB.data.id, 'Session terminée recette', '2026-10-05', '2026-10-05', 'completed');
    await ensureMission(sessionCancelled, trainerA.data.id, 'Session annulée recette', '2026-11-10', '2026-11-10', 'cancelled');
  }

  console.log('Seed recette locale OK.');
  console.log('Entreprises :', companyA, companyB);
  console.log('Sessions : Alpha, Beta, collective, annulée, terminée.');
  console.log('Comptes @example.test uniquement. Mot de passe : local, voir le script.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
