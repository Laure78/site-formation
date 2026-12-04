/**
 * Vérifie titles/descriptions des fiches formateurs (modèle §9).
 * Usage : node scripts/audit-formateur-profile-seo.mjs
 */
import { spawnSync } from 'node:child_process';

const result = spawnSync(
  'npx',
  [
    'tsx',
    '-e',
    `
import { FORMATEUR_PROFILE_SEO_BY_ID } from './lib/formateurs/formateur-profile-seo-metadata.ts';

const TITLE_MAX = 60;
const DESC_MIN = 140;
const DESC_MAX = 160;

let failed = false;
for (const [id, seo] of Object.entries(FORMATEUR_PROFILE_SEO_BY_ID)) {
  const { title, description } = seo;
  if (title.length > TITLE_MAX) {
    console.error(\`[\${id}] title trop long (\${title.length} > \${TITLE_MAX}): \${title}\`);
    failed = true;
  }
  if (description.length < DESC_MIN || description.length > DESC_MAX) {
    console.error(
      \`[\${id}] description hors plage (\${description.length}, attendu \${DESC_MIN}-\${DESC_MAX}): \${description}\`,
    );
    failed = true;
  }
  if (!description.startsWith('Découvrez ')) {
    console.error(\`[\${id}] description doit commencer par « Découvrez »\`);
    failed = true;
  }
  const hasZonesPhrase =
    description.includes('Formations pour les PME du BTP en ') ||
    description.includes('Formations pour les PME du bâtiment en ') ||
    description.includes('Formations ChatGPT BTP pour les PME du bâtiment en ');
  if (!hasZonesPhrase) {
    console.error(\`[\${id}] description : phrase zones / public manquante\`);
    failed = true;
  }
}
if (failed) process.exit(1);
console.log('OK —', Object.keys(FORMATEUR_PROFILE_SEO_BY_ID).length, 'fiches formateurs');
`,
  ],
  { cwd: process.cwd(), stdio: 'inherit', shell: false },
);

process.exit(result.status ?? 1);