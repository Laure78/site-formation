/**
 * Vérifie titles/descriptions des fiches formateurs.
 * Usage : node scripts/audit-formateur-profile-seo.mjs
 *
 * Plage 140–160 : indicative (warning). Bloquant : titre trop long, promesse interdite, amorce « Découvrez ».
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
    console.warn(
      \`[\${id}] description hors plage indicative (\${description.length}, cible \${DESC_MIN}-\${DESC_MAX}): \${description}\`,
    );
  }
  if (/^Découvrez\\b/i.test(description)) {
    console.error(\`[\${id}] amorce générique « Découvrez » — préférer une description factuelle\`);
    failed = true;
  }
  if (/100\\s*%\\s*finanç|financement garanti|meilleure formation/i.test(description)) {
    console.error(\`[\${id}] promesse interdite dans la description\`);
    failed = true;
  }
  const hasZoneOrPublic =
    /Île-de-France|métropoles|PME du BTP|PME du bâtiment|présentiel/i.test(description);
  if (!hasZoneOrPublic) {
    console.error(\`[\${id}] description : zone ou public cible manquant\`);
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
