/**
 * Contrôles lot 2 — invitations et e-mails, sans envoi réel ni base.
 * Usage : npx tsx scripts/assert-lot2-invitations.ts
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolveEmailMode } from '../lib/email/mode';
import { sendOrgEmail } from '../lib/email/send-org-email';
import { resolveCampaignRecipient } from '../lib/email/campaign-redirect';
import { listOrgEmailHistory, resetOrgEmailHistoryForTests } from '../lib/email/send-history';
import { findUnreplacedEmailVars, assertEmailReadyToSend } from '../lib/email/unreplaced-vars';
import { csvSafeCell } from '../lib/csv-safe';
import { invitationDisplayStatus, invitationPageRange, INVITATION_PAGE_SIZE } from '../lib/invitation-status';
import { invitationEmailSubject, invitationEmailText, invitationEmailLegalFooter } from '../emails/InvitationApprenantEmail';
import {
  invitationFormateurEmailText,
  invitationFormateurSubject,
} from '../emails/InvitationFormateurEmail';
import { orgEmailIdentity } from '../lib/email/org-identity';
import { hashInvitationToken } from '../lib/invitation-token';

assert.equal(resolveEmailMode({ EMAIL_MODE: 'simulate', NODE_ENV: 'production' }), 'simulate');
assert.equal(resolveEmailMode({ EMAIL_MODE: 'live', NODE_ENV: 'development' }), 'live');
assert.equal(resolveEmailMode({ NODE_ENV: 'development' }), 'simulate');
assert.equal(resolveEmailMode({ NODE_ENV: 'production' }), 'simulate');
assert.equal(resolveEmailMode({}), 'simulate');

assert.equal(resolveCampaignRecipient('a@example.com'), 'a@example.com');
process.env.INVITATION_CAMPAIGN_REDIRECT_TO = 'contact@example.test';
process.env.INVITATION_CAMPAIGN_SOURCE_EMAILS = 'isole.apprenant@example.test';
assert.equal(
  resolveCampaignRecipient('isole.apprenant@example.test'),
  'contact@example.test'
);
assert.equal(resolveCampaignRecipient('autre@example.test'), 'autre@example.test');
delete process.env.INVITATION_CAMPAIGN_REDIRECT_TO;
delete process.env.INVITATION_CAMPAIGN_SOURCE_EMAILS;
assert.equal(resolveCampaignRecipient('isole.apprenant@example.test'), 'isole.apprenant@example.test');

assert.ok(findUnreplacedEmailVars('Bonjour [Prénom]').length > 0);
assert.ok(findUnreplacedEmailVars('Hello {{name}}').length > 0);
assert.equal(findUnreplacedEmailVars('Bonjour Marie,').length, 0);
assert.throws(() =>
  assertEmailReadyToSend({
    subject: 'Test',
    html: '<p>Bonjour [Prénom]</p>',
    text: 'Bonjour [Prénom]',
  })
);

assert.equal(csvSafeCell('=1+1'), "'=1+1");
assert.equal(csvSafeCell('+cmd'), "'+cmd");
assert.equal(csvSafeCell('-2'), "'-2");
assert.equal(csvSafeCell('@x'), "'@x");
assert.equal(csvSafeCell('Martin'), 'Martin');

const expired = invitationDisplayStatus({
  status: 'pending',
  expiresAt: '2020-01-01T00:00:00.000Z',
  now: new Date('2026-12-21T00:00:00.000Z'),
});
assert.equal(expired, 'expired');
assert.equal(
  invitationDisplayStatus({
    status: 'pending',
    expiresAt: '2027-01-01T00:00:00.000Z',
    now: new Date('2026-12-21T00:00:00.000Z'),
  }),
  'pending'
);
assert.equal(
  invitationDisplayStatus({
    status: 'revoked',
    expiresAt: '2027-01-01T00:00:00.000Z',
  }),
  'revoked'
);

const page = invitationPageRange('3');
assert.equal(page.page, 3);
assert.equal(page.from, 2 * INVITATION_PAGE_SIZE);

assert.equal(invitationEmailSubject('Analyse DCE'), 'Votre accès à la formation Analyse DCE');
const learnerText = invitationEmailText({
  formationTitle: 'Analyse DCE',
  inviteUrl: 'https://www.laureolivie.fr/invitation/tokentest',
  loginUrl: 'https://www.laureolivie.fr/auth/connexion',
  email: 'marie@example.test',
  firstName: 'Marie',
});
assert.match(learnerText, /Activer mon espace apprenant|espace apprenant|mot de passe/i);
assert.match(learnerText, /Votre formation/);
assert.doesNotMatch(learnerText, /mot de passe temporaire/i);
assert.doesNotMatch(learnerText, /localhost|127\.0\.0\.1/);
assert.match(invitationEmailLegalFooter(), new RegExp(orgEmailIdentity().siret));
assert.match(invitationEmailLegalFooter(), /61 rue de Lyon/);
assert.doesNotMatch(invitationEmailLegalFooter(), /Guyancourt/);

assert.equal(invitationFormateurSubject(), 'Votre accès à l’espace formateur Laure Olivié');
const trainerText = invitationFormateurEmailText({
  firstName: 'Alex',
  inviteUrl: 'https://www.laureolivie.fr/invitation-formateur/tokentest',
  loginUrl: 'https://www.laureolivie.fr/auth/connexion',
  expiresAtLabel: '28 décembre 2026 à 10:00',
});
assert.match(trainerText, /Activer mon espace formateur|invitation-formateur\/tokentest/);
assert.match(trainerText, /Bienvenue dans votre espace formateur/);
assert.match(trainerText, /Alex/);
assert.doesNotMatch(trainerText, /localhost|127\.0\.0\.1/);
assert.doesNotMatch(trainerText, /mot de passe temporaire/i);
assert.doesNotMatch(trainerText, /\[Prénom\]/);

const hash = hashInvitationToken('tokentest-0123456789abcdef');
assert.equal(hash.length, 64);
assert.notEqual(hash, 'tokentest-0123456789abcdef');

const inviteForm = readFileSync('components/admin/formateurs/InviteTrainerForm.tsx', 'utf8');
assert.doesNotMatch(inviteForm, /\balert\s*\(/);
assert.match(inviteForm, /const form = e\.currentTarget/);
assert.doesNotMatch(inviteForm, /e\.currentTarget\.reset\(\)/);

const invitationPage = readFileSync('app/invitation/[token]/page.tsx', 'utf8');
assert.doesNotMatch(invitationPage, /opened_at/);

const trainerAction = readFileSync('app/admin/formateurs/actions.ts', 'utf8');
assert.match(trainerAction, /inviteOrResendTrainer/);

const apprenantsPage = readFileSync('app/admin/apprenants/page.tsx', 'utf8');
assert.doesNotMatch(apprenantsPage, /\.limit\(100\)/);
assert.doesNotMatch(apprenantsPage, /pendingInviteByEmail/);

const importForm = readFileSync('app/admin/apprenants/ImportApprenantsForm.tsx', 'utf8');
assert.match(importForm, /Prévisualiser l’import/);
assert.match(importForm, /Confirmer et inviter/);
assert.doesNotMatch(importForm, /Importer et inviter/);

async function assertSimulateDoesNotCallProvider() {
  resetOrgEmailHistoryForTests();
  const previous = process.env.EMAIL_MODE;
  process.env.EMAIL_MODE = 'simulate';
  const result = await sendOrgEmail({
    to: 'formateur-a@example.com',
    subject: 'Votre accès à l’espace formateur Laure Olivié',
    html: '<p>Bonjour Alex,</p>',
    text: 'Bonjour Alex,',
  });
  assert.equal(result.ok, true);
  if (result.ok) assert.equal(result.mode, 'simulate');
  const history = listOrgEmailHistory();
  assert.equal(history.length, 1);
  assert.equal(history[0]?.toMasked.includes('formateur-a@example.com'), false);
  assert.match(history[0]?.toMasked ?? '', /@example\.com/);
  if (previous === undefined) delete process.env.EMAIL_MODE;
  else process.env.EMAIL_MODE = previous;
}

assertSimulateDoesNotCallProvider()
  .then(() => {
    console.log('assert-lot2-invitations : OK');
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
