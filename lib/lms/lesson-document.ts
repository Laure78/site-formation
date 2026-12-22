import { parseBlocks, type LessonBlock } from '@/lib/lms/blocks';

export const OFC_LESSON_MARKER = 1;

export type LessonVersion = {
  id: string;
  at: string;
  label: string;
  blocks: LessonBlock[];
};

export type OfcLessonDocument = {
  __ofcLesson: typeof OFC_LESSON_MARKER;
  publishedBlocks: LessonBlock[];
  draftBlocks: LessonBlock[];
  versions: LessonVersion[];
  updatedAt: string;
  scheduledPublishAt?: string | null;
  pendingPublishedBlocks?: LessonBlock[];
};

export type LegacyLessonInput = {
  type?: string | null;
  content_text?: string | null;
  content_url?: string | null;
  title?: string | null;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

export function parseLessonDocument(contentText: string | null | undefined): OfcLessonDocument | null {
  if (!contentText) return null;
  const trimmed = contentText.trim();
  if (!trimmed.startsWith('{')) return null;
  try {
    const parsed = JSON.parse(trimmed) as unknown;
    if (!isRecord(parsed) || parsed.__ofcLesson !== OFC_LESSON_MARKER) return null;
    return {
      __ofcLesson: OFC_LESSON_MARKER,
      publishedBlocks: parseBlocks(parsed.publishedBlocks),
      draftBlocks: parseBlocks(parsed.draftBlocks),
      versions: Array.isArray(parsed.versions)
        ? parsed.versions
            .filter(isRecord)
            .map((v) => ({
              id: typeof v.id === 'string' ? v.id : `v_${String(v.at ?? '')}`,
              at: typeof v.at === 'string' ? v.at : new Date().toISOString(),
              label: typeof v.label === 'string' ? v.label : 'Version',
              blocks: parseBlocks(v.blocks),
            }))
            .slice(-30)
        : [],
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
      scheduledPublishAt:
        typeof parsed.scheduledPublishAt === 'string' ? parsed.scheduledPublishAt : null,
      pendingPublishedBlocks: Array.isArray(parsed.pendingPublishedBlocks)
        ? parseBlocks(parsed.pendingPublishedBlocks)
        : undefined,
    };
  } catch {
    return null;
  }
}

export function serializeLessonDocument(doc: OfcLessonDocument): string {
  return JSON.stringify({
    __ofcLesson: OFC_LESSON_MARKER,
    publishedBlocks: doc.publishedBlocks,
    draftBlocks: doc.draftBlocks,
    versions: doc.versions.slice(-30),
    updatedAt: doc.updatedAt,
    scheduledPublishAt: doc.scheduledPublishAt ?? null,
    pendingPublishedBlocks: doc.pendingPublishedBlocks,
  });
}

function block(type: LessonBlock['type'], data: Record<string, unknown>): LessonBlock {
  return {
    id: `legacy_${type}`,
    type,
    data,
  };
}

/** Convertit une leçon historique (un type unique) en blocs, sans écrire en base. */
export function legacyLessonToBlocks(lesson: LegacyLessonInput): LessonBlock[] {
  const type = lesson.type ?? 'texte';
  const text = lesson.content_text ?? '';
  const url = lesson.content_url ?? '';
  const title = lesson.title ?? '';

  if (type === 'video') {
    if (/youtu(\.be|be\.com)/i.test(url)) {
      return [block('youtube', { url, title, description: '' })];
    }
    return [block('video', { url, title })];
  }
  if (type === 'pdf') {
    return [block('pdf', { url, title: title || 'Document PDF', allowDownload: true })];
  }
  if (type === 'lien') {
    return [block('link', { url, title: title || 'Ouvrir le lien', description: text, display: 'button', buttonLabel: 'Ouvrir' })];
  }
  if (type === 'quiz') {
    return [block('quiz', { title: title || 'Quiz', passPercent: 70, questions: [], legacyLessonQuiz: true })];
  }
  const html = text
    ? text.includes('<')
      ? text
      : `<p>${text.replace(/\n/g, '<br />')}</p>`
    : '<p></p>';
  return [block('richtext', { html })];
}

export function documentFromLesson(lesson: LegacyLessonInput): OfcLessonDocument {
  const existing = parseLessonDocument(lesson.content_text);
  if (existing) return existing;
  const blocks = legacyLessonToBlocks(lesson);
  const now = new Date().toISOString();
  return {
    __ofcLesson: OFC_LESSON_MARKER,
    publishedBlocks: blocks,
    draftBlocks: blocks,
    versions: [],
    updatedAt: now,
  };
}

export function publishedBlocksForLearner(lesson: LegacyLessonInput): LessonBlock[] | null {
  const doc = parseLessonDocument(lesson.content_text);
  if (!doc) return null;
  if (
    doc.scheduledPublishAt &&
    doc.pendingPublishedBlocks &&
    Date.parse(doc.scheduledPublishAt) <= Date.now()
  ) {
    return doc.pendingPublishedBlocks;
  }
  return doc.publishedBlocks;
}

export function learnerSafeContentText(contentText: string | null | undefined): string | null {
  const doc = parseLessonDocument(contentText);
  if (!doc) return contentText ?? null;
  return serializeLessonDocument({
    ...doc,
    draftBlocks: [],
    versions: [],
  });
}
