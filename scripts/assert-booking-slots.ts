/**
 * Contrôles fuseau / créneaux agenda v2.
 * Usage : npx tsx scripts/assert-booking-slots.ts
 */
import assert from 'node:assert/strict';
import { parisWallTimeToUtc, parisWeekday, rangesOverlap } from '../lib/booking/paris-time';
import { topicFromSrc, isBookingTopic } from '../lib/booking/topics';
import { hmFromMinutes, minutesFromHm } from '../lib/booking/paris-time';
import { parisDateKey } from '../lib/rdv-datetime';

const winter = parisWallTimeToUtc('2026-01-15', '10:00');
assert.equal(parisDateKey(winter), '2026-01-15');
assert.equal(
  winter.toLocaleTimeString('fr-FR', { timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit' }),
  '10:00',
);

const summer = parisWallTimeToUtc('2026-07-15', '10:00');
assert.equal(
  summer.toLocaleTimeString('fr-FR', { timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit' }),
  '10:00',
);

assert.equal(parisWeekday('2026-12-21'), 1); // lundi
assert.equal(topicFromSrc('formation-cdt-conduite-travaux'), 'former-equipes');
assert.equal(topicFromSrc('fiche-ao-appels'), 'former-equipes');
assert.equal(topicFromSrc('agents-ia-hero'), 'agents-ia');
assert.equal(topicFromSrc('assistants-ia-btp'), 'assistants-metier');
assert.ok(isBookingTopic('autre'));
assert.equal(isBookingTopic('amo'), false);

const slots: string[] = [];
for (let m = minutesFromHm('10:00'); m + 15 <= minutesFromHm('12:30'); m += 15) {
  slots.push(parisWallTimeToUtc('2026-12-21', hmFromMinutes(m)).toISOString());
}
assert.equal(slots.length, 10);

assert.equal(
  rangesOverlap(new Date('2026-12-21T09:00:00Z'), new Date('2026-12-21T09:30:00Z'), new Date('2026-12-21T09:30:00Z'), new Date('2026-12-21T10:00:00Z')),
  false,
);
assert.equal(
  rangesOverlap(new Date('2026-12-21T09:00:00Z'), new Date('2026-12-21T09:31:00Z'), new Date('2026-12-21T09:30:00Z'), new Date('2026-12-21T10:00:00Z')),
  true,
);

console.log('OK assert-booking-slots');
