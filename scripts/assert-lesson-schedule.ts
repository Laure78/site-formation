import { publishedBlocksForLearner, serializeLessonDocument } from '../lib/lms/lesson-document';

function assert(cond: unknown, msg: string) {
  if (!cond) throw new Error(msg);
}

const published = [{ id: 'a', type: 'heading' as const, data: { text: 'Publié' } }];
const pending = [{ id: 'b', type: 'heading' as const, data: { text: 'Programmé' } }];

const future = serializeLessonDocument({
  __ofcLesson: 1,
  publishedBlocks: published,
  draftBlocks: pending,
  versions: [],
  updatedAt: new Date().toISOString(),
  scheduledPublishAt: new Date(Date.now() + 86_400_000).toISOString(),
  pendingPublishedBlocks: pending,
});
const futureBlocks = publishedBlocksForLearner({ content_text: future, type: 'texte' });
assert(futureBlocks?.[0]?.id === 'a', 'avant l’échéance, l’ancienne version reste visible');

const due = serializeLessonDocument({
  __ofcLesson: 1,
  publishedBlocks: published,
  draftBlocks: pending,
  versions: [],
  updatedAt: new Date().toISOString(),
  scheduledPublishAt: new Date(Date.now() - 1000).toISOString(),
  pendingPublishedBlocks: pending,
});
const dueBlocks = publishedBlocksForLearner({ content_text: due, type: 'texte' });
assert(dueBlocks?.[0]?.id === 'b', 'après l’échéance, la version programmée est visible');

console.log('assert-lesson-schedule: OK');
