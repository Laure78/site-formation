'use server';

import { revalidatePath } from 'next/cache';
import { requireAdminAccess } from '@/lib/admin-access';
import { createAdminClient } from '@/lib/supabase/admin';
import { newBlockId, parseBlocks, type LessonBlock } from '@/lib/lms/blocks';
import {
  documentFromLesson,
  parseLessonDocument,
  serializeLessonDocument,
  type OfcLessonDocument,
} from '@/lib/lms/lesson-document';
import { sanitizePreviewHtml } from '@/lib/html-preview-sanitize';

function sanitizeBlocks(blocks: LessonBlock[]): LessonBlock[] {
  return blocks.map((block) => {
    if (block.type === 'richtext' || block.type === 'html') {
      const html = typeof block.data.html === 'string' ? block.data.html : '';
      return { ...block, data: { ...block.data, html: sanitizePreviewHtml(html) } };
    }
    if (block.type === 'callout' || block.type === 'accordion') {
      const next = { ...block.data };
      if (typeof next.body === 'string') next.body = sanitizePreviewHtml(next.body);
      if (Array.isArray(next.items)) {
        next.items = next.items.map((item) => {
          if (!item || typeof item !== 'object') return item;
          const rec = { ...(item as Record<string, unknown>) };
          if (typeof rec.body === 'string') rec.body = sanitizePreviewHtml(rec.body);
          return rec;
        });
      }
      return { ...block, data: next };
    }
    return block;
  });
}

async function loadLesson(lessonId: string) {
  const admin = createAdminClient();
  const { data, error } = await admin
    .from('lessons')
    .select('id, module_id, title, type, content_text, content_url, duration_minutes')
    .eq('id', lessonId)
    .maybeSingle();
  if (error || !data) return null;
  return data;
}

async function courseIdForModule(moduleId: string): Promise<string | null> {
  const admin = createAdminClient();
  const { data } = await admin.from('modules').select('course_id').eq('id', moduleId).maybeSingle();
  return data?.course_id ?? null;
}

function revalidateLesson(courseId: string | null, moduleId: string, lessonId: string) {
  if (courseId) {
    revalidatePath(`/admin/formations/${courseId}`);
    revalidatePath(`/admin/formations/${courseId}/modules/${moduleId}`);
    revalidatePath(`/admin/formations/${courseId}/modules/${moduleId}/lecons/${lessonId}`);
    revalidatePath(`/admin/formations/${courseId}/editeur`);
  }
}

export async function saveLessonDraftAction(input: {
  lessonId: string;
  title?: string;
  durationMinutes?: number | null;
  blocks: unknown;
  expectedUpdatedAt?: string | null;
}): Promise<
  | { ok: true; updatedAt: string }
  | { ok: false; error: string; conflict?: boolean }
> {
  const access = await requireAdminAccess();
  if (!access.ok) return { ok: false, error: 'Accès refusé' };

  const lesson = await loadLesson(input.lessonId);
  if (!lesson) return { ok: false, error: 'Leçon introuvable' };

  const current = documentFromLesson(lesson);
  if (input.expectedUpdatedAt && current.updatedAt && input.expectedUpdatedAt !== current.updatedAt) {
    const stored = parseLessonDocument(lesson.content_text);
    if (stored && stored.updatedAt !== input.expectedUpdatedAt) {
      return {
        ok: false,
        error: 'Cette leçon a été modifiée ailleurs. Rechargez avant d’enregistrer.',
        conflict: true,
      };
    }
  }

  const blocks = sanitizeBlocks(parseBlocks(input.blocks));
  const updatedAt = new Date().toISOString();
  const next: OfcLessonDocument = {
    ...current,
    draftBlocks: blocks,
    // Première conversion : les apprenants voient encore l’état publié actuel.
    publishedBlocks: current.publishedBlocks,
    updatedAt,
  };

  const admin = createAdminClient();
  const patch: Record<string, unknown> = {
    content_text: serializeLessonDocument(next),
    type: 'texte',
  };
  if (typeof input.title === 'string' && input.title.trim().length >= 1) {
    patch.title = input.title.trim();
  }
  if (input.durationMinutes !== undefined) {
    patch.duration_minutes = input.durationMinutes;
  }

  const { error } = await admin.from('lessons').update(patch).eq('id', input.lessonId);
  if (error) return { ok: false, error: error.message };

  const courseId = await courseIdForModule(lesson.module_id);
  revalidateLesson(courseId, lesson.module_id, lesson.id);
  return { ok: true, updatedAt };
}

export async function publishLessonAction(input: {
  lessonId: string;
  blocks?: unknown;
  expectedUpdatedAt?: string | null;
  scheduledPublishAt?: string | null;
}): Promise<{ ok: true; updatedAt: string } | { ok: false; error: string; conflict?: boolean }> {
  const access = await requireAdminAccess();
  if (!access.ok) return { ok: false, error: 'Accès refusé' };

  const lesson = await loadLesson(input.lessonId);
  if (!lesson) return { ok: false, error: 'Leçon introuvable' };

  const current = documentFromLesson(lesson);
  if (input.expectedUpdatedAt && parseLessonDocument(lesson.content_text)) {
    if (current.updatedAt !== input.expectedUpdatedAt) {
      return { ok: false, error: 'Conflit de modification. Rechargez la leçon.', conflict: true };
    }
  }

  const draft = input.blocks ? sanitizeBlocks(parseBlocks(input.blocks)) : current.draftBlocks;
  const updatedAt = new Date().toISOString();
  const version = {
    id: `v_${Date.now()}`,
    at: updatedAt,
    label: `Publication ${new Date().toLocaleString('fr-FR', { timeZone: 'Europe/Paris' })}`,
    blocks: current.publishedBlocks,
  };

  const scheduled =
    input.scheduledPublishAt && Date.parse(input.scheduledPublishAt) > Date.now()
      ? input.scheduledPublishAt
      : null;
  const next: OfcLessonDocument = {
    __ofcLesson: 1,
    publishedBlocks: scheduled ? current.publishedBlocks : draft,
    draftBlocks: draft,
    versions: [...current.versions, version].slice(-30),
    updatedAt,
    scheduledPublishAt: scheduled,
    pendingPublishedBlocks: scheduled ? draft : undefined,
  };

  const admin = createAdminClient();
  const { error } = await admin
    .from('lessons')
    .update({ content_text: serializeLessonDocument(next), type: 'texte' })
    .eq('id', input.lessonId);
  if (error) return { ok: false, error: error.message };

  const courseId = await courseIdForModule(lesson.module_id);
  revalidateLesson(courseId, lesson.module_id, lesson.id);
  return { ok: true, updatedAt };
}

export async function copyBlockToLessonAction(input: {
  sourceLessonId: string;
  targetLessonId: string;
  blockId: string;
}): Promise<{ ok: true } | { ok: false; error: string }> {
  const access = await requireAdminAccess();
  if (!access.ok) return { ok: false, error: 'Accès refusé' };
  if (input.sourceLessonId === input.targetLessonId) {
    return { ok: false, error: 'Choisissez une autre leçon.' };
  }

  const source = await loadLesson(input.sourceLessonId);
  const target = await loadLesson(input.targetLessonId);
  if (!source || !target) return { ok: false, error: 'Leçon introuvable' };

  const sourceDoc = documentFromLesson(source);
  const block = sourceDoc.draftBlocks.find((b) => b.id === input.blockId);
  if (!block) return { ok: false, error: 'Bloc introuvable' };

  const targetDoc = documentFromLesson(target);
  const copy: LessonBlock = {
    ...block,
    id: newBlockId(),
    data: { ...block.data },
  };
  const updatedAt = new Date().toISOString();
  const next = {
    ...targetDoc,
    draftBlocks: [...targetDoc.draftBlocks, copy],
    publishedBlocks: targetDoc.publishedBlocks,
    updatedAt,
  };

  const admin = createAdminClient();
  const { error } = await admin
    .from('lessons')
    .update({ content_text: serializeLessonDocument(next), type: 'texte' })
    .eq('id', target.id);
  if (error) return { ok: false, error: error.message };

  const courseId = await courseIdForModule(target.module_id);
  revalidateLesson(courseId, target.module_id, target.id);
  return { ok: true };
}

export async function restoreLessonVersionAction(input: {
  lessonId: string;
  versionId: string;
}): Promise<{ ok: true; updatedAt: string } | { ok: false; error: string }> {
  const access = await requireAdminAccess();
  if (!access.ok) return { ok: false, error: 'Accès refusé' };

  const lesson = await loadLesson(input.lessonId);
  if (!lesson) return { ok: false, error: 'Leçon introuvable' };
  const current = documentFromLesson(lesson);
  const version = current.versions.find((v) => v.id === input.versionId);
  if (!version) return { ok: false, error: 'Version introuvable' };

  const updatedAt = new Date().toISOString();
  const snapshot = {
    id: `v_${Date.now()}`,
    at: updatedAt,
    label: `Avant restauration ${new Date().toLocaleString('fr-FR', { timeZone: 'Europe/Paris' })}`,
    blocks: current.publishedBlocks,
  };
  const next: OfcLessonDocument = {
    __ofcLesson: 1,
    publishedBlocks: current.publishedBlocks,
    draftBlocks: version.blocks,
    versions: [...current.versions, snapshot].slice(-30),
    updatedAt,
  };

  const admin = createAdminClient();
  const { error } = await admin
    .from('lessons')
    .update({ content_text: serializeLessonDocument(next), type: 'texte' })
    .eq('id', input.lessonId);
  if (error) return { ok: false, error: error.message };

  const courseId = await courseIdForModule(lesson.module_id);
  revalidateLesson(courseId, lesson.module_id, lesson.id);
  return { ok: true, updatedAt };
}

export async function duplicateCourseAction(
  courseId: string
): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  const access = await requireAdminAccess();
  if (!access.ok) return { ok: false, error: 'Accès refusé' };

  const admin = createAdminClient();
  const { data: course } = await admin.from('courses').select('*').eq('id', courseId).maybeSingle();
  if (!course) return { ok: false, error: 'Formation introuvable' };

  const baseSlug = `${course.slug}-copie`;
  let slug = baseSlug;
  for (let i = 2; i < 30; i++) {
    const { data: existing } = await admin.from('courses').select('id').eq('slug', slug).maybeSingle();
    if (!existing) break;
    slug = `${baseSlug}-${i}`;
  }

  const { data: created, error: insertError } = await admin
    .from('courses')
    .insert({
      title: `${course.title} (copie)`,
      slug,
      description: course.description,
      image_url: course.image_url,
      price: course.price,
      published: false,
      creator_id: access.userId,
      objectifs: course.objectifs ?? null,
      prerequis: course.prerequis ?? null,
      programme: course.programme ?? null,
      duration_hours: course.duration_hours ?? null,
      level: course.level ?? null,
      category: course.category ?? null,
    })
    .select('id')
    .single();

  if (insertError || !created) {
    return { ok: false, error: insertError?.message ?? 'Duplication impossible' };
  }

  const { data: modules } = await admin
    .from('modules')
    .select('id, title, order_index')
    .eq('course_id', courseId)
    .order('order_index');

  for (const mod of modules ?? []) {
    const { data: newMod, error: modErr } = await admin
      .from('modules')
      .insert({ course_id: created.id, title: mod.title, order_index: mod.order_index })
      .select('id')
      .single();
    if (modErr || !newMod) continue;

    const { data: lessons } = await admin
      .from('lessons')
      .select('id, title, type, content_url, content_text, order_index, duration_minutes')
      .eq('module_id', mod.id)
      .order('order_index');

    for (const lesson of lessons ?? []) {
      const { data: newLesson } = await admin
        .from('lessons')
        .insert({
          module_id: newMod.id,
          title: lesson.title,
          type: lesson.type,
          content_url: lesson.content_url,
          content_text: lesson.content_text,
          order_index: lesson.order_index,
          duration_minutes: lesson.duration_minutes,
        })
        .select('id')
        .single();
      if (!newLesson) continue;

      const { data: resources } = await admin
        .from('lesson_resources')
        .select('title, file_url, file_type, file_size, order_index')
        .eq('lesson_id', lesson.id);
      if (resources?.length) {
        await admin.from('lesson_resources').insert(
          resources.map((r) => ({
            lesson_id: newLesson.id,
            title: r.title,
            file_url: r.file_url,
            file_type: r.file_type,
            file_size: r.file_size,
            order_index: r.order_index,
          }))
        );
      }

      const { data: questions } = await admin
        .from('quiz_questions')
        .select('question, options, correct_index, order_index')
        .eq('lesson_id', lesson.id);
      if (questions?.length) {
        await admin.from('quiz_questions').insert(
          questions.map((q) => ({
            lesson_id: newLesson.id,
            question: q.question,
            options: q.options,
            correct_index: q.correct_index,
            order_index: q.order_index,
          }))
        );
      }
    }
  }

  revalidatePath('/admin/formations');
  return { ok: true, id: created.id };
}
