/**
 * Tests de permissions — identités fictives, sans base réelle ni production.
 * Usage : npx tsx scripts/assert-security-permissions.ts
 *
 * Les tentatives RLS live (JWT réels) ne sont pas exécutées ici :
 * `.env.local` pointe vers la production, interdite pour cet audit.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { canAccessAdmin, resolvePostAuthPath } from '../lib/admin-access';
import { isAccountActive, isAdmin, isStaffRole } from '../lib/auth';
import {
  canLearnerSeeOtherLearner,
  canTrainerSeeMission,
  canTrainerSeeTrainerDossier,
} from '../lib/access-scope';
import { canSelfEnrollInFreeCourse, decideEnrollFreeAccess } from '../lib/enroll-free-access';
import { fileMatchesDeclaredType } from '../lib/upload-magic';
import { sanitizePreviewHtml } from '../lib/html-preview-sanitize';
import { csvSafeCell } from '../lib/csv-safe';
import { sanitizeInternalPath } from '../lib/sanitize-internal-path';
import { resolveEmailMode } from '../lib/email/mode';
import {
  buildMessageAttachmentRef,
  parseMessageAttachmentRef,
} from '../lib/message-attachments';
import { isUuid } from '../lib/direct-message-access';

const ADMIN_EMAIL = 'contact@laureolivie.fr';

const identities = {
  admin: { id: 'admin', role: 'admin' as const, account_status: 'active' as const, email: ADMIN_EMAIL },
  trainerA: {
    id: 'trainer-a',
    role: 'formateur' as const,
    account_status: 'active' as const,
    email: 'formateur-a@example.test',
  },
  trainerB: {
    id: 'trainer-b',
    role: 'formateur' as const,
    account_status: 'active' as const,
    email: 'formateur-b@example.test',
  },
  learnerA: {
    id: 'learner-a',
    role: 'apprenant' as const,
    account_status: 'active' as const,
    email: 'apprenant-a@example.test',
    company: 'entreprise-x',
  },
  learnerB: {
    id: 'learner-b',
    role: 'apprenant' as const,
    account_status: 'active' as const,
    email: 'apprenant-b@example.test',
    company: 'entreprise-y',
  },
  suspended: {
    id: 'suspended',
    role: 'apprenant' as const,
    account_status: 'disabled' as const,
    email: 'suspendu@example.test',
  },
  visitor: null,
};

function read(rel: string): string {
  return readFileSync(resolve(process.cwd(), rel), 'utf8');
}

// --- Identités / admin ---
assert.equal(canAccessAdmin(identities.admin, identities.admin.email), true, 'admin OK');
assert.equal(canAccessAdmin(identities.trainerA, identities.trainerA.email), false, 'formateur A ≠ admin');
assert.equal(canAccessAdmin(identities.trainerB, identities.trainerB.email), false, 'formateur B ≠ admin');
assert.equal(canAccessAdmin(identities.learnerA, identities.learnerA.email), false, 'apprenant A ≠ admin');
assert.equal(canAccessAdmin(identities.learnerB, identities.learnerB.email), false, 'apprenant B ≠ admin');
assert.equal(canAccessAdmin(identities.suspended, identities.suspended.email), false, 'suspendu ≠ admin');
assert.equal(canAccessAdmin(identities.visitor, null), false, 'visiteur ≠ admin');
assert.equal(isAdmin('formateur'), false);
assert.equal(isStaffRole('formateur'), true);
assert.equal(isAccountActive('disabled'), false);
assert.equal(isAccountActive('invited'), false);

assert.equal(
  resolvePostAuthPath('/admin/apprenants', identities.learnerA, identities.learnerA.email),
  '/espace-apprenant',
  'apprenant next=/admin refusé'
);
assert.equal(
  resolvePostAuthPath('/admin', identities.trainerA, identities.trainerA.email),
  '/espace-formateurs',
  'formateur next=/admin refusé'
);

// Scénario 1 — IDOR applicatif (helpers lot 1)
assert.equal(canLearnerSeeOtherLearner(identities.learnerA.id, identities.learnerB.id), false);
assert.equal(canLearnerSeeOtherLearner(identities.learnerA.id, identities.learnerA.id), true);
assert.equal(canTrainerSeeTrainerDossier(identities.trainerA.id, identities.trainerB.id, false), false);
assert.equal(canTrainerSeeMission(identities.trainerA.id, identities.trainerB.id), false);
assert.equal(canTrainerSeeTrainerDossier(identities.trainerA.id, identities.trainerA.id, false), true);

// Scénario 4 / auto-inscription
assert.equal(canSelfEnrollInFreeCourse(), false, 'pas d’auto-inscription');
assert.deepEqual(
  decideEnrollFreeAccess({ authenticated: false, accountActive: false, alreadyEnrolled: false }),
  { action: 'login' }
);
assert.deepEqual(
  decideEnrollFreeAccess({ authenticated: true, accountActive: true, alreadyEnrolled: false }),
  { action: 'deny' },
  'compte actif sans inscription → refus'
);
assert.deepEqual(
  decideEnrollFreeAccess({ authenticated: true, accountActive: false, alreadyEnrolled: true }),
  { action: 'deny' },
  'suspendu même inscrit → refus'
);
assert.deepEqual(
  decideEnrollFreeAccess({ authenticated: true, accountActive: true, alreadyEnrolled: true }),
  { action: 'redirect-course' }
);

const enrollRoute = read('app/api/enroll-free/route.ts');
assert.equal(enrollRoute.includes(".insert("), false, 'enroll-free n’insère plus');
assert.equal(enrollRoute.includes('canSelfEnroll'), false);

// Scénario 5 — rôle jamais lu depuis user_metadata côté accès
const adminAccess = read('lib/admin-access.ts');
assert.equal(adminAccess.includes('user_metadata'), false);
assert.equal(adminAccess.includes("profile.role !== 'admin'"), true);

const privilegeSql = read('supabase/migrations/036_profiles_security.sql');
assert.equal(privilegeSql.includes('Modification du rôle interdite'), true);

// Scénario 6 — invitation consommée en POST, GET n’accepte pas
const invitationPage = read('app/invitation/[token]/page.tsx');
assert.equal(invitationPage.includes('POST'), false);
const acceptRoute = read('app/api/invitation/accept/route.ts');
assert.equal(acceptRoute.includes('Vous êtes connecté avec une autre adresse'), true);
assert.equal(acceptRoute.includes('export async function POST'), true);
assert.equal(acceptRoute.includes('export async function GET'), false);
const trainerAccept = read('app/api/invitation-formateur/accept/route.ts');
assert.equal(trainerAccept.includes('export async function POST'), true);
assert.equal(trainerAccept.includes('export async function GET'), false);

const invitationLib = read('lib/invitation-token.ts');
assert.equal(invitationLib.toLowerCase().includes('sha256') || invitationLib.includes('createHash'), true);

// Scénario 7 — HTML / script
const dirty =
  '<p>ok</p><img src=x onerror=alert(1)><script>alert(1)</script><a href="javascript:alert(1)">x</a><svg onload=alert(1)></svg>';
const clean = sanitizePreviewHtml(dirty);
assert.equal(clean.includes('<script'), false, 'script retiré');
assert.equal(clean.includes('onerror'), false, 'handler retiré');
assert.equal(clean.includes('javascript:'), false, 'javascript: retiré');
assert.equal(clean.includes('<svg'), false, 'svg retiré');
assert.equal(clean.includes('<p>ok</p>'), true, 'paragraphe conservé');

const courseViewer = read('app/espace-apprenant/cours/[slug]/CourseViewer.tsx');
assert.equal(courseViewer.includes('plainTextToSafeHtml'), true);
assert.equal(courseViewer.includes('escapeHtml'), true);

// Scénario 8 — fichiers piégés
const htmlAsPng = new TextEncoder().encode('<html><script>alert(1)</script></html>');
assert.equal(fileMatchesDeclaredType('png', htmlAsPng), false, 'HTML déguisé en PNG refusé');
const svg = new TextEncoder().encode('<svg xmlns="http://www.w3.org/2000/svg"></svg>');
assert.equal(fileMatchesDeclaredType('png', svg), false, 'SVG refusé');
const pngHeader = Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
assert.equal(fileMatchesDeclaredType('png', pngHeader), true, 'PNG réel accepté');
const pdf = new TextEncoder().encode('%PDF-1.4 fake');
assert.equal(fileMatchesDeclaredType('pdf', pdf), true);
assert.equal(fileMatchesDeclaredType('pdf', htmlAsPng), false);

const uploadRoute = read('app/api/upload/route.ts');
assert.equal(uploadRoute.includes('fileMatchesDeclaredType'), true);
const msgUpload = read('app/api/messages/upload/route.ts');
assert.equal(msgUpload.includes('requireActiveAccount'), true);
assert.equal(msgUpload.includes('fileMatchesDeclaredType'), true);
assert.equal(msgUpload.includes('getPublicUrl'), false);
assert.equal(msgUpload.includes('message-attachments'), true);
assert.equal(msgUpload.includes('buildMessageAttachmentRef'), true);

const msgSend = read('app/api/messages/send/route.ts');
assert.equal(msgSend.includes('parseMessageAttachmentRef'), true);
assert.equal(msgSend.includes("hostname.endsWith('supabase.co')"), false);

const msgFile = read('app/api/messages/fichier/[attachmentId]/route.ts');
assert.equal(msgFile.includes('createSignedUrl'), true);
assert.equal(msgFile.includes('requireActiveAccount'), true);

const mig089 = read('supabase/migrations/089_message_attachments_private.sql');
assert.equal(mig089.includes("'message-attachments'"), true);
assert.equal(mig089.includes('false'), true);

const ownRef = buildMessageAttachmentRef(
  '11111111-1111-4111-8111-111111111111',
  '1700000000-abc.pdf'
);
assert.equal(parseMessageAttachmentRef(ownRef)?.objectName, '1700000000-abc.pdf');
assert.equal(parseMessageAttachmentRef('https://evil.example/file.pdf'), null);
assert.equal(parseMessageAttachmentRef('msgatt:../secret'), null);

const mig090 = read('supabase/migrations/090_messages_least_privilege.sql');
assert.equal(mig090.includes('is_message_admin'), true);
assert.equal(mig090.includes("p.role IN ('admin', 'formateur')"), false);
assert.equal(mig090.includes("p.role = 'admin'"), true);

const mfaLib = read('lib/mfa.ts');
assert.equal(mfaLib.includes('sessionNeedsMfaChallenge'), true);
assert.equal(read('app/admin/mfa/page.tsx').includes('requireAdminAccess'), true);
assert.equal(read('app/auth/mfa/page.tsx').includes('sessionNeedsMfaChallenge'), true);
assert.equal(read('docs/refonte/MFA_RECUPERATION.md').includes('pas obligatoire'), true);
assert.equal(read('lib/middleware/admin-guard.ts').includes('sessionNeedsMfaChallenge'), true);

assert.equal(read('app/api/conversations/route.ts').includes('requireActiveAccount'), true);
assert.equal(read('app/api/conversations/direct/route.ts').includes('requireActiveAccount'), true);
assert.equal(read('app/api/conversations/course/[courseId]/route.ts').includes('userHasCourseAccess'), true);
assert.equal(read('app/api/messages/[messageId]/route.ts').includes('requireAdminAccess'), true);

const mig093 = read('supabase/migrations/093_satisfaction_token_hash.sql');
assert.equal(mig093.includes('access_token_hash'), true);
assert.equal(read('lib/training-ops/satisfaction/token.ts').includes('access_token_hash'), true);
assert.equal(read('app/api/satisfaction/formation/[token]/complete/route.ts').includes('findSatisfactionByAccessToken'), true);

const mig094 = read('supabase/migrations/094_lessons_enrollment_read.sql');
assert.equal(mig094.includes('lessons_catalogue'), true);
assert.equal(mig094.includes('enrollments'), true);
assert.equal(mig094.includes('trainer_can_read_course'), true);
assert.equal(mig094.includes('is_staff'), false);
const mig096 = read('supabase/migrations/096_lesson_resources_assigned_read.sql');
assert.equal(mig096.includes('trainer_can_read_course'), true);
assert.equal(mig090.includes('trainer_can_read_course'), true);
assert.equal(mig090.includes('is_staff'), false);
assert.equal(read('lib/lms-access.ts').includes("role === 'formateur'"), true);
assert.equal(read('lib/course-file-access.ts').includes('isAdmin(role)'), true);
assert.equal(read('app/auth/connexion/ConnexionClient.tsx').includes('method="post"'), true);
assert.equal(read('app/cours/[slug]/page.tsx').includes('lessons_catalogue'), true);

const courseUpload = read('app/api/upload/route.ts');
assert.equal(courseUpload.includes('getPublicUrl'), false);
assert.equal(courseUpload.includes('/api/course-storage/'), true);
const assignmentRoute = read('app/api/lms/assignment/route.ts');
assert.equal(assignmentRoute.includes('getPublicUrl'), false);
assert.equal(assignmentRoute.includes('/api/course-storage/'), true);
assert.equal(read('middleware.ts').includes('/api/course-files/'), true);
assert.equal(read('lib/course-file-url.ts').includes('toProtectedCourseFileHref'), true);
assert.equal(read('app/api/course-files/[...path]/route.ts').includes('requireCourseFileSession'), true);

assert.equal(isUuid('11111111-1111-4111-8111-111111111111'), true);
assert.equal(isUuid('not-a-uuid'), false);
assert.equal(read('app/api/conversations/direct/route.ts').includes('canOpenDirectConversation'), true);
assert.equal(read('lib/direct-message-access.ts').includes('enrollments'), true);

const mig095 = read('supabase/migrations/095_community_likes_least_privilege.sql');
assert.equal(mig095.includes('Likes: insert propre'), true);
assert.equal(mig095.includes('Likes: all'), true);
assert.equal(mig095.includes('FOR INSERT'), true);

// CSV formules
assert.equal(csvSafeCell('=1+1'), "'=1+1");
assert.equal(csvSafeCell('+cmd'), "'+cmd");
assert.equal(csvSafeCell('@x'), "'@x");
const qualite = read('app/admin/qualite/actions.ts');
assert.equal(qualite.includes('csvSafeCell'), true);

// Redirections
assert.equal(sanitizeInternalPath('https://evil.example'), null);
assert.equal(sanitizeInternalPath('//evil.example'), null);
assert.equal(sanitizeInternalPath('/espace-apprenant'), '/espace-apprenant');

// Quiz submit : plus de bypass staff sans contrôle de compte
const quizSubmit = read('app/api/quiz/submit/route.ts');
assert.equal(quizSubmit.includes('userHasLessonAccess'), true);
assert.equal(quizSubmit.includes("profile?.role === 'formateur'"), false);

const lmsAccess = read('lib/lms-access.ts');
assert.equal(lmsAccess.includes('isAccountActive'), true);

// server-only
const adminClient = read('lib/supabase/admin.ts');
assert.equal(adminClient.includes("import 'server-only'"), true);

// Pas de signUp applicatif
assert.equal(read('app/auth/inscription/page.tsx').includes('signUp'), false);

// 088 préparée : nouveau compte Auth = invited (SQL, non appliqué ici)
const mig088 = read('supabase/migrations/088_handle_new_user_invited.sql');
assert.equal(mig088.includes("account_status SET DEFAULT 'invited'"), true);
assert.equal(mig088.includes("'invited'"), true);
assert.equal(isAccountActive('invited'), false);
assert.equal(isAccountActive('active'), true);

// EMAIL_MODE défaut simulation
assert.equal(resolveEmailMode({}), 'simulate');
assert.equal(resolveEmailMode({ EMAIL_MODE: 'live' }), 'live');

// 085 préparée : formateur ne lit plus tous les profils (SQL, non appliqué ici)
const mig085 = read('supabase/migrations/085_org_admin_least_privilege.sql');
assert.equal(mig085.includes('is_org_admin'), true);
assert.equal(mig085.includes('Un formateur ne lit plus tous les profils') || mig085.includes('lecture staff'), true);

console.log('assert-security-permissions: OK');
console.log(
  'RLS live non exécutée : aucune base locale/test ; production interdite. Voir docs/refonte/SECURITE.md.'
);
