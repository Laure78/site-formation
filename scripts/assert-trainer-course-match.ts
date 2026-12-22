/**
 * Correspondance programme extranet → slug LMS.
 * Usage : npx tsx scripts/assert-trainer-course-match.ts
 */
import assert from 'node:assert/strict';
import {
  courseSlugsForProgram,
  isEntrustedMissionStatus,
  programMatchesCourseSlug,
} from '../lib/trainer-course-match';

assert.equal(isEntrustedMissionStatus('assigned'), true);
assert.equal(isEntrustedMissionStatus('draft'), false);
assert.equal(isEntrustedMissionStatus('cancelled'), false);

assert.equal(
  programMatchesCourseSlug({ slug: 'ia-maitrise-oeuvre', catalogue_code: null }, 'ia-maitrise-oeuvre'),
  true
);
assert.equal(
  programMatchesCourseSlug({ slug: 'autre', catalogue_code: 'NIV-05' }, 'ia-maitrise-oeuvre'),
  true
);
assert.equal(
  programMatchesCourseSlug({ slug: 'autre', catalogue_code: 'NIV-05' }, 'ia-au-service-du-btp'),
  false
);
assert.equal(courseSlugsForProgram({ slug: null, catalogue_code: null }).length, 0);

console.log('assert-trainer-course-match: OK');
