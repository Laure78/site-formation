/**
 * Contrôles ciblés — exercice interactif compte rendu de chantier (accueil).
 * Usage : npx tsx scripts/assert-accueil-exercice-cr.ts
 */
import assert from 'node:assert/strict';
import {
  EXERCICE_CR_ACTIONS,
  EXERCICE_CR_LOTS,
  EXERCICE_CR_PLACEHOLDER_NOTES,
  EXERCICE_CR_QUESTIONS,
  buildPromptAvecNotes,
  buildPromptSeul,
  messageScoreQuiz,
  scoreQuiz,
  type QuizChoice,
} from '../lib/accueil-exercice-cr-chantier';

assert.equal(EXERCICE_CR_LOTS.length, 5);
assert.equal(EXERCICE_CR_ACTIONS.length, 7);
assert.equal(EXERCICE_CR_ACTIONS.filter((row) => row.lot === 'Coordination').length, 1);
assert.equal(
  EXERCICE_CR_ACTIONS.filter((row) => (EXERCICE_CR_LOTS as readonly string[]).includes(row.lot)).length,
  6,
);

const promptSeul = buildPromptSeul();
assert.ok(promptSeul.includes(EXERCICE_CR_PLACEHOLDER_NOTES));
assert.ok(!promptSeul.includes('Résidence Les Jardins'));

const promptAvecNotes = buildPromptAvecNotes();
assert.ok(!promptAvecNotes.includes(EXERCICE_CR_PLACEHOLDER_NOTES));
assert.ok(promptAvecNotes.includes('Résidence Les Jardins'));
assert.ok(promptAvecNotes.includes('lundi 8 mars 2027'));
assert.ok(promptAvecNotes.includes('Plaquiste en retard de 5 jours'));

const bonnes = EXERCICE_CR_QUESTIONS.map((question) => question.bonneReponse);
assert.equal(scoreQuiz(bonnes), 6);
assert.equal(scoreQuiz(EXERCICE_CR_QUESTIONS.map(() => null)), 0);

const quatreBonnes: (QuizChoice | null)[] = [...bonnes];
quatreBonnes[0] = 'contredit';
quatreBonnes[1] = 'confirme';
assert.equal(scoreQuiz(quatreBonnes), 4);

assert.match(messageScoreQuiz(6), /faits établis/);
assert.match(messageScoreQuiz(5), /majorité/);
assert.match(messageScoreQuiz(3), /nouvelle lecture/);

console.log('assert-accueil-exercice-cr: ok');
