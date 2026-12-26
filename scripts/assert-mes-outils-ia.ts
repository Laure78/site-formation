/**
 * Contrôles bloquants — plateforme privée /mes-outils-ia
 * Usage : npx tsx scripts/assert-mes-outils-ia.ts
 */
import assert from 'node:assert/strict';
import { canAccessAdmin, canAccessOrganisation, resolvePostAuthPath } from '../lib/admin-access';
import { MES_OUTILS_IA_DEFAULTS } from '../lib/mes-outils-ia/catalog';
import { isMesOutilsIaPath, isOwnerPrivateNextPath } from '../lib/mes-outils-ia/paths';
import { isSafeOutilUrl, validateOutilInput } from '../lib/mes-outils-ia/validate';
import { PRIVATE_DISALLOW, buildRobotsTxt } from '../lib/robots-txt';
import { canonicalizePublicHref } from '../lib/site-search/href';
import { shouldShowPublicSiteChrome } from '../lib/public-site-chrome';
import { needsSupabaseSession } from '../lib/middleware/public-marketing-paths';

assert.equal(isMesOutilsIaPath('/mes-outils-ia'), true);
assert.equal(isMesOutilsIaPath('/mes-outils-ia/'), true);
assert.equal(isOwnerPrivateNextPath('/mes-outils-ia'), true);
assert.equal(shouldShowPublicSiteChrome('/mes-outils-ia'), false);
assert.equal(needsSupabaseSession('/mes-outils-ia'), true);

assert.equal(canAccessOrganisation({ role: 'apprenant' }, 'contact@laureolivie.fr'), false);
assert.equal(canAccessOrganisation({ role: 'formateur' }, 'formateur@example.com'), false);
assert.equal(canAccessAdmin({ role: 'formateur' }, 'formateur@example.com'), true);

assert.equal(
  resolvePostAuthPath('/mes-outils-ia', { role: 'apprenant' }, 'stagiaire@example.com'),
  '/espace-apprenant',
  'apprenant next=/mes-outils-ia → espace apprenant'
);
assert.equal(
  resolvePostAuthPath('/mes-outils-ia', { role: 'formateur' }, 'formateur@example.com'),
  '/admin',
  'formateur next=/mes-outils-ia → /admin (accès plateforme refusé ensuite)'
);

const robots = buildRobotsTxt();
assert.doesNotMatch(robots, /Disallow: \/mes-outils-ia/, 'ne pas bloquer uniquement via robots.txt');
assert.equal((PRIVATE_DISALLOW as readonly string[]).includes('/mes-outils-ia'), false);

assert.equal(canonicalizePublicHref('/mes-outils-ia'), null);
assert.equal(MES_OUTILS_IA_DEFAULTS.length, 3);
assert.equal(isSafeOutilUrl('https://app.laureolivie.fr/'), true);
assert.equal(isSafeOutilUrl('javascript:alert(1)'), false);

const invalid = validateOutilInput({
  name: 'X',
  category: 'Test',
  description: 'Description trop courte ? non, assez longue.',
  url: 'javascript:alert(1)',
  imageSrc: '/images/accueil/04-session-formation-btp.webp',
  imageAlt: 'Session de formation BTP',
  icon: 'search',
  features: ['A'],
  sortOrder: 1,
  isActive: true,
  ctaLabel: 'Ouvrir',
});
assert.equal(invalid.ok, false);

console.log('assert-mes-outils-ia : OK');
