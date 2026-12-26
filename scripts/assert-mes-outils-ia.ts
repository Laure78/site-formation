/**
 * Contrôles bloquants — page partageable /mes-outils-ia-btp
 * Usage : npx tsx scripts/assert-mes-outils-ia.ts
 */
import assert from 'node:assert/strict';
import { resolvePostAuthPath } from '../lib/admin-access';
import { MES_OUTILS_IA_DEFAULTS } from '../lib/mes-outils-ia/catalog';
import {
  isMesOutilsIaDiagnosticTool,
  isMesOutilsIaPath,
  MES_OUTILS_IA_DIAGNOSTIC_PATH,
  MES_OUTILS_IA_PUBLIC_URL,
} from '../lib/mes-outils-ia/paths';
import { isSafeOutilUrl, validateOutilInput } from '../lib/mes-outils-ia/validate';
import { PRIVATE_DISALLOW, buildRobotsTxt } from '../lib/robots-txt';
import { canonicalizePublicHref } from '../lib/site-search/href';
import { shouldShowPublicSiteChrome } from '../lib/public-site-chrome';
import { needsSupabaseSession } from '../lib/middleware/public-marketing-paths';

assert.equal(isMesOutilsIaPath('/mes-outils-ia-btp'), true);
assert.equal(isMesOutilsIaPath('/mes-outils-ia-btp/'), true);
assert.equal(isMesOutilsIaPath('/mes-outils-ia-btp/diagnostic'), true);
assert.equal(isMesOutilsIaPath('/mes-outils-ia'), true);
assert.equal(isMesOutilsIaPath('/outils-ia-btp'), false);
assert.equal(MES_OUTILS_IA_PUBLIC_URL, 'https://www.laureolivie.fr/mes-outils-ia-btp');
assert.equal(MES_OUTILS_IA_DIAGNOSTIC_PATH, '/mes-outils-ia-btp/diagnostic');
assert.equal(shouldShowPublicSiteChrome('/mes-outils-ia-btp'), false);
assert.equal(shouldShowPublicSiteChrome('/mes-outils-ia-btp/diagnostic'), false);
assert.equal(needsSupabaseSession('/mes-outils-ia-btp'), false);
assert.equal(needsSupabaseSession('/mes-outils-ia-btp/diagnostic'), false);

assert.equal(
  resolvePostAuthPath('/mes-outils-ia-btp', { role: 'apprenant' }, 'stagiaire@example.com'),
  '/mes-outils-ia-btp',
  'apprenant next=/mes-outils-ia-btp → page partageable'
);
assert.equal(
  resolvePostAuthPath('/mes-outils-ia-btp', { role: 'formateur' }, 'formateur@example.com'),
  '/mes-outils-ia-btp',
  'formateur next=/mes-outils-ia-btp → page partageable'
);

const robots = buildRobotsTxt();
assert.doesNotMatch(robots, /Disallow: \/mes-outils-ia/, 'ne pas bloquer uniquement via robots.txt');
assert.equal((PRIVATE_DISALLOW as readonly string[]).includes('/mes-outils-ia-btp'), false);
assert.equal((PRIVATE_DISALLOW as readonly string[]).includes('/mes-outils-ia'), false);

assert.equal(canonicalizePublicHref('/mes-outils-ia-btp'), null);
assert.equal(canonicalizePublicHref('/mes-outils-ia-btp/diagnostic'), null);
assert.equal(canonicalizePublicHref('/mes-outils-ia'), null);
assert.equal(MES_OUTILS_IA_DEFAULTS.length, 4);
assert.equal(
  MES_OUTILS_IA_DEFAULTS.some(
    (outil) => outil.id === 'diagnostic-ia-btp' && outil.url === 'https://www.laureolivie.fr/diagnostic-ia-btp',
  ),
  true,
);
assert.equal(
  isMesOutilsIaDiagnosticTool({
    id: 'diagnostic-ia-btp',
    url: 'https://www.laureolivie.fr/diagnostic-ia-btp',
  }),
  true,
);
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
