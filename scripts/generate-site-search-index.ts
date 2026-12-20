/**
 * Génère public/site-search-index.json à partir des sources publiques.
 * Usage : npx tsx scripts/generate-site-search-index.ts
 */
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { buildSiteSearchIndexPayload } from '../lib/site-search/build-index';

const outFile = path.join(process.cwd(), 'public/site-search-index.json');
const payload = buildSiteSearchIndexPayload();
writeFileSync(outFile, `${JSON.stringify(payload)}\n`, 'utf8');
console.log(
  `Index recherche : ${payload.documentCount} documents, version ${payload.version} → ${outFile}`,
);
