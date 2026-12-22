import assert from 'node:assert/strict';
import {
  pickLearnerHighlightedSession,
  type LearnerOperationalSession,
} from '../lib/espace-apprenant-session-highlight';

function session(
  partial: Partial<LearnerOperationalSession> & Pick<LearnerOperationalSession, 'sessionId' | 'name' | 'status'>
): LearnerOperationalSession {
  return {
    startsOn: null,
    endsOn: null,
    scheduleText: null,
    location: null,
    trainerName: null,
    ...partial,
  };
}

const today = '2026-12-22';

const alpha = pickLearnerHighlightedSession(
  [
    session({
      sessionId: '1',
      name: 'Intra Alpha — en cours',
      status: 'en_cours',
      startsOn: '2026-12-21',
      endsOn: '2026-12-22',
    }),
    session({
      sessionId: '2',
      name: 'Session collective Paris 12e',
      status: 'confirmee',
      startsOn: '2027-01-20',
      endsOn: '2027-01-20',
    }),
  ],
  today
);
assert.equal(alpha?.name, 'Intra Alpha — en cours');

const beta = pickLearnerHighlightedSession(
  [
    session({
      sessionId: '3',
      name: 'Session terminée recette',
      status: 'terminee',
      startsOn: '2026-10-05',
      endsOn: '2026-10-05',
    }),
    session({
      sessionId: '4',
      name: 'Intra Beta — planifiée',
      status: 'planifiee',
      startsOn: '2027-01-12',
      endsOn: '2027-01-12',
    }),
  ],
  today
);
assert.equal(beta?.name, 'Intra Beta — planifiée');

const none = pickLearnerHighlightedSession(
  [
    session({
      sessionId: '5',
      name: 'Session terminée recette',
      status: 'terminee',
      startsOn: '2026-10-05',
      endsOn: '2026-10-05',
    }),
  ],
  today
);
assert.equal(none, null);

console.log('assert-learner-session-highlight : OK');
