/**
 * Contrôles unitaires éditeur LMS : YouTube, document de leçon, prompts, CSV.
 *   npx tsx scripts/assert-lms-blocks.ts
 */
import assert from 'node:assert/strict';
import { extractYouTubeVideoId } from '../lib/lms/youtube';
import {
  documentFromLesson,
  parseLessonDocument,
  serializeLessonDocument,
  publishedBlocksForLearner,
} from '../lib/lms/lesson-document';
import { stripBlocksForLearner, createEmptyBlock } from '../lib/lms/blocks';
import { applyPromptVariables, extractPromptVariables } from '../lib/lms/prompt-template';
import { csvSafeCell } from '../lib/csv-safe';

assert.equal(extractYouTubeVideoId('https://www.youtube.com/watch?v=dQw4w9wgGcQ'), 'dQw4w9wgGcQ');
assert.equal(extractYouTubeVideoId('https://youtu.be/dQw4w9wgGcQ'), 'dQw4w9wgGcQ');
assert.equal(extractYouTubeVideoId('https://www.youtube.com/shorts/dQw4w9wgGcQ'), 'dQw4w9wgGcQ');
assert.equal(extractYouTubeVideoId('https://www.youtube.com/embed/dQw4w9wgGcQ'), 'dQw4w9wgGcQ');
assert.equal(extractYouTubeVideoId('pas-une-url'), null);

const legacy = documentFromLesson({
  type: 'video',
  content_url: 'https://youtu.be/dQw4w9wgGcQ',
  title: 'Intro',
});
assert.equal(legacy.draftBlocks[0]?.type, 'youtube');

const quiz = createEmptyBlock('quiz');
const stripped = stripBlocksForLearner([quiz]);
const q0 = (stripped[0].data.questions as Record<string, unknown>[])[0];
assert.equal('correctIndex' in q0, false);

const exercise = createEmptyBlock('exercise');
exercise.data.correction = 'Corrigé secret';
exercise.data.expected = 'Livrable attendu';
const strippedExercise = stripBlocksForLearner([exercise])[0];
assert.equal('correction' in strippedExercise.data, false);
assert.equal('expected' in strippedExercise.data, false);

const serialized = serializeLessonDocument({
  ...legacy,
  publishedBlocks: legacy.publishedBlocks,
  draftBlocks: [{ ...legacy.draftBlocks[0], data: { url: 'https://youtu.be/aaaaaaaaaaa', title: 'Brouillon' } }],
});
const parsed = parseLessonDocument(serialized);
assert.ok(parsed);
assert.equal(publishedBlocksForLearner({ content_text: serialized })?.[0]?.data.url, 'https://youtu.be/dQw4w9wgGcQ');

assert.deepEqual(extractPromptVariables('Chantier [Nom du chantier] lot [Lot concerné]'), [
  'Nom du chantier',
  'Lot concerné',
]);
assert.equal(
  applyPromptVariables('Bonjour [Entreprise]', { Entreprise: 'OFC' }),
  'Bonjour OFC'
);

assert.equal(csvSafeCell('=1+1'), "'=1+1");
assert.ok(csvSafeCell('a;b').startsWith('"'));

console.log('assert-lms-blocks: OK');
