import {
  canTransitionSessionStatus,
  allowedSessionStatusTargets,
} from '../lib/training-ops/status-transitions';

function assert(cond: unknown, msg: string) {
  if (!cond) throw new Error(msg);
}

assert(canTransitionSessionStatus('brouillon', 'a_preparer'), 'brouillon → a_preparer');
assert(!canTransitionSessionStatus('brouillon', 'cloturee'), 'brouillon ↛ cloturee');
assert(!canTransitionSessionStatus('cloturee', 'en_cours'), 'cloturee terminale');
assert(canTransitionSessionStatus('terminee', 'cloturee'), 'terminee → cloturee');
assert(canTransitionSessionStatus('annulee', 'brouillon'), 'réouverture brouillon');
assert(allowedSessionStatusTargets('en_cours').includes('en_cours'), 'statut courant listé');
assert(!allowedSessionStatusTargets('en_cours').includes('brouillon'), 'pas de retour brouillon depuis en_cours');

console.log('assert-session-status-transitions: OK');
