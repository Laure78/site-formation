/**
 * Contrôles lot 1 — identités fictives, sans base réelle.
 * Usage : npx tsx scripts/assert-lot1-permissions.ts
 */
import assert from 'node:assert/strict';
import { canAccessAdmin, resolvePostAuthPath } from '../lib/admin-access';
import { isAccountActive, isAdmin, isStaffRole } from '../lib/auth';
import {
  canLearnerSeeOtherLearner,
  canTrainerSeeMission,
  canTrainerSeeTrainerDossier,
} from '../lib/access-scope';
import {
  filterCatalogByPackIds,
  itemAllowedForPacks,
  packIdsForCourseSlugs,
} from '../lib/lms-supports-authorization';
import type { LmsSupportsCatalog } from '../lib/lms-supports-display';

const ADMIN_EMAIL = 'contact@laureolivie.fr';

const identities = {
  admin: { role: 'admin' as const, account_status: 'active' as const, email: ADMIN_EMAIL },
  trainerA: { role: 'formateur' as const, account_status: 'active' as const, email: 'formateur-a@example.test' },
  trainerB: { role: 'formateur' as const, account_status: 'active' as const, email: 'formateur-b@example.test' },
  learnerA: { role: 'apprenant' as const, account_status: 'active' as const, email: 'apprenant-a@example.test' },
  learnerB: { role: 'apprenant' as const, account_status: 'active' as const, email: 'apprenant-b@example.test' },
  suspendedAdmin: { role: 'admin' as const, account_status: 'disabled' as const, email: ADMIN_EMAIL },
  suspendedTrainer: { role: 'formateur' as const, account_status: 'disabled' as const, email: 'formateur-a@example.test' },
  invitedLearner: { role: 'apprenant' as const, account_status: 'invited' as const, email: 'invite@example.test' },
};

// 01 — l’administratrice garde son accès
assert.equal(canAccessAdmin(identities.admin, identities.admin.email), true, '01 admin allowlist');
assert.equal(isAdmin('admin'), true);
assert.equal(resolvePostAuthPath(null, identities.admin, identities.admin.email), '/admin');

// 07 — le formateur n’a aucun droit administratif général
assert.equal(canAccessAdmin(identities.trainerA, identities.trainerA.email), false, '07 formateur A');
assert.equal(canAccessAdmin(identities.trainerB, identities.trainerB.email), false, '07 formateur B');
assert.equal(isAdmin('formateur'), false);
assert.equal(isStaffRole('formateur'), true, 'formateur reste staff pédagogique');
assert.equal(
  resolvePostAuthPath(null, identities.trainerA, identities.trainerA.email),
  '/espace-formateurs',
  '07 formateur → espace formateurs'
);
assert.equal(
  resolvePostAuthPath('/admin', identities.trainerA, identities.trainerA.email),
  '/espace-formateurs',
  '07 next=/admin refusé'
);
assert.equal(
  resolvePostAuthPath('/admin', identities.trainerA, identities.trainerA.email, {
    hasExtranetTrainer: true,
    portal: 'admin',
  }),
  '/espace-formateurs',
  '07 formateur via portail admin → espace formateurs'
);

// 21 — suspension effective
assert.equal(isAccountActive('disabled'), false);
assert.equal(isAccountActive('invited'), false);
assert.equal(canAccessAdmin(identities.suspendedAdmin, identities.suspendedAdmin.email), false, '21 admin suspendu');
assert.equal(canAccessAdmin(identities.suspendedTrainer, identities.suspendedTrainer.email), false);
assert.equal(isAccountActive(identities.invitedLearner.account_status), false);

// 22 — exports réservés à l’admin habilité
assert.equal(canAccessAdmin(identities.admin, identities.admin.email), true, '22 admin peut exporter');
assert.equal(canAccessAdmin(identities.trainerA, identities.trainerA.email), false, '22 formateur n’exporte pas');
assert.equal(canAccessAdmin(identities.learnerA, identities.learnerA.email), false, '22 apprenant n’exporte pas');

// 06 — le formateur ne voit que ses missions
assert.equal(canTrainerSeeMission('trainer-a', 'trainer-a'), true);
assert.equal(canTrainerSeeMission('trainer-a', 'trainer-b'), false, '06 mission autre formateur');

// 08 — pas le dossier d’un autre formateur
assert.equal(canTrainerSeeTrainerDossier('trainer-a', 'trainer-a', false), true);
assert.equal(canTrainerSeeTrainerDossier('trainer-a', 'trainer-b', false), false, '08 dossier B');
assert.equal(canTrainerSeeTrainerDossier('trainer-a', 'trainer-b', true), true, '08 admin voit les dossiers');

// Apprenant : rien sur les autres
assert.equal(canLearnerSeeOtherLearner('learner-a', 'learner-a'), true);
assert.equal(canLearnerSeeOtherLearner('learner-a', 'learner-b'), false);

// 20 — ressources conformes aux habilitations
const packsCdt = packIdsForCourseSlugs(['ia-conduite-travaux-suivi-chantier']);
assert.equal(packsCdt.has('conduite-travaux'), true);
assert.equal(packsCdt.has('skills-claude'), false);
assert.equal(packIdsForCourseSlugs(['slug-inconnu']).size, 0);

const catalog: LmsSupportsCatalog = {
  packs: [
    { id: 'conduite-travaux', label: 'CDT', order: 1 },
    { id: 'skills-claude', label: 'Claude', order: 2 },
  ],
  items: [
    {
      id: 'aaaaaaaaaaaaaaaa',
      title: 'A',
      ext: 'pdf',
      fileName: 'a.pdf',
      downloadName: 'a.pdf',
      size: 1,
      sha256: 'x',
      packs: ['conduite-travaux'],
      mime: 'application/pdf',
    },
    {
      id: 'bbbbbbbbbbbbbbbb',
      title: 'B',
      ext: 'pdf',
      fileName: 'b.pdf',
      downloadName: 'b.pdf',
      size: 1,
      sha256: 'y',
      packs: ['skills-claude'],
      mime: 'application/pdf',
    },
  ],
};
const filtered = filterCatalogByPackIds(catalog, packsCdt);
assert.equal(filtered.items.length, 1);
assert.equal(filtered.items[0]?.id, 'aaaaaaaaaaaaaaaa');
assert.equal(itemAllowedForPacks(catalog.items[0]!, packsCdt), true);
assert.equal(itemAllowedForPacks(catalog.items[1]!, packsCdt), false, '20 support hors pack');

console.log('assert-lot1-permissions : OK');
