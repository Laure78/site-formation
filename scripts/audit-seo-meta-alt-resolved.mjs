#!/usr/bin/env node
/**
 * Audit SEO meta descriptions + ALT — résolution des sources lib/ (pas seulement les page.tsx).
 *
 * Usage :
 *   node --import tsx scripts/audit-seo-meta-alt-resolved.mjs
 *   node --import tsx scripts/audit-seo-meta-alt-resolved.mjs --json tmp/audit-seo-meta-alt-resolved.json
 *
 * Distingue alt="" volontaire (décoratif) d'un alt manquant.
 * Une longueur hors 140–160 n'est pas bloquante (signal informatif).
 */
import { mkdirSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { pathToFileURL } from 'url';

const ROOT = join(import.meta.dirname, '..');
const jsonOut = process.argv.includes('--json')
  ? process.argv[process.argv.indexOf('--json') + 1] || 'tmp/audit-seo-meta-alt-resolved.json'
  : null;

const META_SOFT_MIN = 140;
const META_SOFT_MAX = 160;
const ALT_MAX = 125;

async function load(rel) {
  return import(pathToFileURL(join(ROOT, rel)).href);
}

function normalize(text) {
  return String(text || '')
    .replace(/\s+/g, ' ')
    .trim();
}

function flagMeta(url, description, source) {
  const d = normalize(description);
  const flags = [];
  if (!d) flags.push('absente');
  if (d && d.length < META_SOFT_MIN) flags.push(`courte_indicative:${d.length}`);
  if (d && d.length > META_SOFT_MAX) flags.push(`longue_indicative:${d.length}`);
  if (/^découvrez/i.test(d)) flags.push('amorce_generique');
  if (/100\s*%\s*finanç|financement garanti|meilleure formation|résultats garantis/i.test(d)) {
    flags.push('promesse_interdite');
  }
  if (/\bGuyancourt\b|\b00010\b|\bGERESO\b|\b1\s*592\b/i.test(d)) flags.push('interdit_contenu');
  return { url, source, description: d, length: d.length, flags };
}

async function main() {
  const [{ CAS_CLIENTS, CAS_CLIENTS_HUB }, { FORMATION_CATALOGUE_SEO }, { PHOTOS }, formateurs, retours] =
    await Promise.all([
      load('lib/cas-clients.ts'),
      load('lib/formation-catalogue-seo.ts'),
      load('lib/photos.ts'),
      load('lib/formateurs/formateur-profile-seo-metadata.ts'),
      load('lib/retours-formations.ts'),
    ]);

  const metas = [];
  metas.push(flagMeta('/cas-clients', CAS_CLIENTS_HUB.metaDescription, 'CAS_CLIENTS_HUB'));
  for (const c of CAS_CLIENTS) {
    metas.push(flagMeta(`/cas-clients/${c.slug}`, c.metaDescription, `CAS_CLIENTS:${c.slug}`));
  }
  for (const [code, seo] of Object.entries(FORMATION_CATALOGUE_SEO)) {
    metas.push(flagMeta(`catalogue:${code}`, seo.metaDescription, `FORMATION_CATALOGUE_SEO.${code}`));
  }
  for (const [id, seo] of Object.entries(formateurs.FORMATEUR_PROFILE_SEO_BY_ID)) {
    metas.push(flagMeta(`/formateurs/${id}`, seo.description, `FORMATEUR_PROFILE_SEO:${id}`));
  }
  metas.push(
    flagMeta(
      '/retours-formations',
      retours.RETOURS_FORMATIONS_HUB_SEO.description,
      'RETOURS_FORMATIONS_HUB_SEO',
    ),
  );

  const byText = new Map();
  for (const m of metas) {
    if (!m.description) continue;
    const key = m.description.toLowerCase();
    if (!byText.has(key)) byText.set(key, []);
    byText.get(key).push(m.url);
  }
  const exactDuplicates = [...byText.entries()]
    .filter(([, urls]) => new Set(urls).size > 1)
    .map(([preview, urls]) => ({ preview: preview.slice(0, 120), urls: [...new Set(urls)] }));

  const altByText = new Map();
  const altIssues = [];
  for (const [key, photo] of Object.entries(PHOTOS)) {
    if (!photo || typeof photo !== 'object' || !('alt' in photo)) continue;
    const alt = photo.alt;
    if (alt === undefined || alt === null) {
      altIssues.push({ key, type: 'alt_manquant', alt: null });
      continue;
    }
    if (typeof alt !== 'string') {
      altIssues.push({ key, type: 'alt_type_invalide', alt });
      continue;
    }
    // alt="" volontaire = décoratif OK (non listé comme erreur)
    if (alt === '') continue;
    if (alt.length > ALT_MAX) {
      altIssues.push({ key, type: 'alt_trop_long', length: alt.length, alt: alt.slice(0, 100) });
    }
    if (/^(image|photo|illustration) de\s+/i.test(alt)) {
      altIssues.push({ key, type: 'prefixe_interdit', alt: alt.slice(0, 100) });
    }
    if (!altByText.has(alt)) altByText.set(alt, []);
    altByText.get(alt).push(key);
  }
  const duplicateAlts = [...altByText.entries()]
    .filter(([, keys]) => keys.length > 1)
    .map(([alt, keys]) => ({ alt: alt.slice(0, 100), keys }));

  const flaggedMetas = metas.filter((m) => m.flags.length > 0);
  const report = {
    generatedAt: new Date().toISOString(),
    softRange: { min: META_SOFT_MIN, max: META_SOFT_MAX },
    totals: {
      metasAnalyzed: metas.length,
      metasFlagged: flaggedMetas.length,
      exactDuplicateGroups: exactDuplicates.length,
      photosWithAlt: [...altByText.values()].flat().length,
      altIssues: altIssues.length,
      duplicateAltGroups: duplicateAlts.length,
    },
    flaggedMetas,
    exactDuplicates,
    altIssues,
    duplicateAlts,
  };

  console.log('Meta analysées:', report.totals.metasAnalyzed);
  console.log('Meta signalées (indicatif):', report.totals.metasFlagged);
  console.log('Groupes de doublons exacts:', report.totals.exactDuplicateGroups);
  console.log('Problèmes ALT:', report.totals.altIssues);
  console.log('Doublons ALT PHOTOS:', report.totals.duplicateAltGroups);

  if (flaggedMetas.length) {
    console.log('\n--- Meta signalées ---');
    for (const m of flaggedMetas.slice(0, 40)) {
      console.log(`${m.url}\t${m.flags.join(',')}\t${m.description.slice(0, 90)}`);
    }
  }
  if (exactDuplicates.length) {
    console.log('\n--- Doublons meta ---');
    for (const d of exactDuplicates.slice(0, 20)) {
      console.log(d.urls.join(' + '), '|', d.preview);
    }
  }
  if (altIssues.length) {
    console.log('\n--- ALT problèmes ---');
    for (const a of altIssues.slice(0, 30)) console.log(JSON.stringify(a));
  }
  if (duplicateAlts.length) {
    console.log('\n--- ALT doublons ---');
    for (const d of duplicateAlts) console.log(d.keys.join(', '), '|', d.alt);
  }

  if (jsonOut) {
    const outPath = join(ROOT, jsonOut);
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, JSON.stringify(report, null, 2), 'utf8');
    console.log('\nJSON:', jsonOut);
  }

  // Exit 0 : audit informatif (longueur hors plage = non bloquant)
  if (flaggedMetas.some((m) => m.flags.some((f) => /promesse_interdite|interdit_contenu|absente|amorce_generique/.test(f)))) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
