/**
 * Enregistre des sessions collectives dans la source existante
 * (`training_sessions` si la table est disponible, sinon `courses.session_ends_on`).
 * Refuse toute date à moins d’un mois calendaire.
 */
import { FORMATIONS, getFormationByCode, getFormationBySlug } from '@/data/formations';
import { getPublishedFormations } from '@/lib/formation-catalogue-visibility';
import { createAdminClient } from '@/lib/supabase/admin';
import { SESSIONS_COLLECTIVES_ADRESSE } from '@/lib/service-areas';
import {
  isSessionDatePublishable,
  minPublishableSessionDateIso,
  parseSessionsAPublier,
  type SessionAPublierLigne,
} from '@/lib/dates-lieux/session-calendar';

export type SessionRefusee = {
  ligne: string;
  raison: string;
};

export type EnregistrementSessionsResult = {
  enregistrees: SessionAPublierLigne[];
  refusees: SessionRefusee[];
  source: 'training_sessions' | 'courses' | 'aucune';
};

function resolvePublishedFormation(label: string) {
  const needle = label.trim().toLowerCase();
  if (!needle) return undefined;
  const published = getPublishedFormations();
  return published.find(
    (f) =>
      f.slug.toLowerCase() === needle ||
      f.code.toLowerCase() === needle ||
      f.titre.toLowerCase() === needle,
  );
}

function matchFormationLoose(label: string) {
  const exact = resolvePublishedFormation(label);
  if (exact) return exact;
  const needle = label.trim().toLowerCase();
  return FORMATIONS.find(
    (f) => f.titre.toLowerCase().includes(needle) || needle.includes(f.titre.toLowerCase()),
  );
}

async function trainingSessionsAvailable(): Promise<boolean> {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY || !process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return false;
  }
  try {
    const supabase = createAdminClient();
    const { error } = await supabase.from('training_sessions').select('id').limit(1);
    return !error;
  } catch {
    return false;
  }
}

async function upsertCourseSessionDate(
  slug: string,
  date: string,
): Promise<{ ok: true } | { ok: false; raison: string }> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('courses')
    .select('id, session_ends_on')
    .eq('slug', slug)
    .maybeSingle();
  if (error) return { ok: false, raison: error.message };
  if (!data?.id) return { ok: false, raison: `Aucun cours LMS pour le slug ${slug}.` };

  const current = data.session_ends_on as string | null;
  const nextDate = !current || date < current ? date : current;
  const { error: updateError } = await supabase
    .from('courses')
    .update({ session_ends_on: nextDate, session_cancelled: false })
    .eq('id', data.id);
  if (updateError) return { ok: false, raison: updateError.message };
  return { ok: true };
}

async function insertTrainingSession(input: {
  catalogueCode: string;
  startsOn: string;
  scheduleText: string;
  maxParticipants: number | null;
}): Promise<{ ok: true } | { ok: false; raison: string }> {
  const supabase = createAdminClient();
  const { data: program, error: programError } = await supabase
    .from('training_programs')
    .select('id, title, reference_prefix, default_duration_hours')
    .eq('catalogue_code', input.catalogueCode)
    .maybeSingle();
  if (programError) return { ok: false, raison: programError.message };
  if (!program?.id) {
    return { ok: false, raison: `Programme training_ops introuvable pour ${input.catalogueCode}.` };
  }

  const year = Number(input.startsOn.slice(0, 4));
  const { data: reference, error: refError } = await supabase.rpc(
    'allocate_training_session_reference',
    { p_prefix: program.reference_prefix || 'IA-BTP', p_year: year },
  );
  if (refError || !reference) {
    return { ok: false, raison: refError?.message ?? 'Référence session impossible.' };
  }

  const { error } = await supabase.from('training_sessions').insert({
    reference: String(reference),
    program_id: program.id,
    company_id: null,
    name: `${program.title} — ${input.startsOn}`,
    status: 'confirmee',
    modality: 'presentiel',
    starts_on: input.startsOn,
    ends_on: input.startsOn,
    schedule_text: input.scheduleText || null,
    duration_hours: program.default_duration_hours,
    location_address: SESSIONS_COLLECTIVES_ADRESSE,
    location_city: 'Paris',
    department_code: '75',
    max_participants: input.maxParticipants,
    listed_on_catalogue: true,
  });
  if (error) return { ok: false, raison: error.message };
  return { ok: true };
}

export async function enregistrerSessionsAPublier(
  texte: string,
  at: Date = new Date(),
): Promise<EnregistrementSessionsResult> {
  const lignes = parseSessionsAPublier(texte);
  const refusees: SessionRefusee[] = [];
  const acceptees: SessionAPublierLigne[] = [];
  const minDate = minPublishableSessionDateIso(at);

  for (const ligne of lignes) {
    const formation = matchFormationLoose(ligne.formation);
    if (!formation || !getPublishedFormations().some((f) => f.slug === formation.slug)) {
      refusees.push({
        ligne: ligne.raw,
        raison: `Formation introuvable dans le catalogue publié : « ${ligne.formation} ».`,
      });
      continue;
    }
    if (!isSessionDatePublishable(ligne.date, at)) {
      refusees.push({
        ligne: ligne.raw,
        raison: `Date ${ligne.date} refusée : publication au plus tôt le ${minDate} (moins d’un mois).`,
      });
      continue;
    }
    acceptees.push(ligne);
  }

  if (!acceptees.length) {
    return { enregistrees: [], refusees, source: 'aucune' };
  }

  const useOps = await trainingSessionsAvailable();
  const enregistrees: SessionAPublierLigne[] = [];

  for (const ligne of acceptees) {
    const formation = matchFormationLoose(ligne.formation)!;
    const catalogue = getFormationByCode(formation.code) ?? getFormationBySlug(formation.slug);
    const horaires = ligne.horaires || catalogue?.horaires || '';
    const places = ligne.places ?? catalogue?.effectifMax ?? null;

    if (useOps) {
      const result = await insertTrainingSession({
        catalogueCode: formation.code,
        startsOn: ligne.date,
        scheduleText: horaires,
        maxParticipants: places,
      });
      if (!result.ok) {
        refusees.push({ ligne: ligne.raw, raison: result.raison });
        continue;
      }
    } else {
      const result = await upsertCourseSessionDate(formation.slug, ligne.date);
      if (!result.ok) {
        refusees.push({ ligne: ligne.raw, raison: result.raison });
        continue;
      }
    }
    enregistrees.push(ligne);
  }

  return {
    enregistrees,
    refusees,
    source: useOps ? 'training_sessions' : 'courses',
  };
}
