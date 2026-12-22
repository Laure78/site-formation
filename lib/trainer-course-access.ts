import 'server-only';

import { createAdminClient } from '@/lib/supabase/admin';
import {
  courseSlugsForProgram,
  isEntrustedMissionStatus,
} from '@/lib/trainer-course-match';

type ProgramRef = { slug: string | null; catalogue_code: string | null };

async function entrustedProgramsForUser(userId: string): Promise<ProgramRef[]> {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) return [];

  const admin = createAdminClient();
  const { data: trainer } = await admin
    .from('extranet_trainers')
    .select('id, status')
    .eq('user_id', userId)
    .maybeSingle();

  if (!trainer || trainer.status === 'suspended' || trainer.status === 'archived') {
    return [];
  }

  const { data: missions } = await admin
    .from('extranet_missions')
    .select('program_version_id, status')
    .eq('trainer_id', trainer.id);

  const versionIds = [
    ...new Set(
      (missions ?? [])
        .filter((mission) => isEntrustedMissionStatus(mission.status))
        .map((mission) => mission.program_version_id)
        .filter((id): id is string => Boolean(id))
    ),
  ];
  if (versionIds.length === 0) return [];

  const { data: versions } = await admin
    .from('extranet_program_versions')
    .select('id, program_id')
    .in('id', versionIds);

  const programIds = [...new Set((versions ?? []).map((row) => row.program_id).filter(Boolean))];
  if (programIds.length === 0) return [];

  const { data: programs } = await admin
    .from('extranet_programs')
    .select('slug, catalogue_code')
    .in('id', programIds);

  return (programs ?? []) as ProgramRef[];
}

export async function trainerHasEntrustedMission(userId: string): Promise<boolean> {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) return false;

  const admin = createAdminClient();
  const { data: trainer } = await admin
    .from('extranet_trainers')
    .select('id, status')
    .eq('user_id', userId)
    .maybeSingle();

  if (!trainer || trainer.status === 'suspended' || trainer.status === 'archived') {
    return false;
  }

  const { data: missions } = await admin
    .from('extranet_missions')
    .select('status')
    .eq('trainer_id', trainer.id);

  return (missions ?? []).some((mission) => isEntrustedMissionStatus(mission.status));
}

export async function listTrainerAssignedCourseSlugs(userId: string): Promise<string[]> {
  const programs = await entrustedProgramsForUser(userId);
  const slugs = new Set<string>();
  for (const program of programs) {
    for (const slug of courseSlugsForProgram(program)) slugs.add(slug);
  }
  return [...slugs];
}

export async function trainerCanAccessCourseId(userId: string, courseId: string): Promise<boolean> {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) return false;
  const assigned = await listTrainerAssignedCourseSlugs(userId);
  if (assigned.length === 0) return false;

  const admin = createAdminClient();
  const { data: course } = await admin.from('courses').select('slug').eq('id', courseId).maybeSingle();
  const slug = course?.slug?.trim();
  return Boolean(slug && assigned.includes(slug));
}
