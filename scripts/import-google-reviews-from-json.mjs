#!/usr/bin/env node
/**
 * Importe des avis depuis un JSON privé vers data/googleReviews.ts
 * Usage : node scripts/import-google-reviews-from-json.mjs [.private/avis-clients-work/reviews-export.json]
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const ROOT = resolve(process.cwd());
const TARGET = resolve(ROOT, 'data/googleReviews.ts');
const DEFAULT_INPUT = resolve(ROOT, '.private/avis-clients-work/reviews-export.json');
const MAX_ENTRIES = 12;

const THEMES = new Set([
  'formation-ia-btp',
  'chatgpt-claude',
  'conduite-travaux',
  'dirigeant-pme',
  'charge-affaires',
  'bureau-etudes',
  'maitrise-oeuvre-amo',
  'gain-de-temps',
  'pedagogie',
  'autre',
]);

const STATUSES = new Set(['authorized', 'pending_rights', 'internal_only']);

function slugify(s) {
  return s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40);
}

function initialsFromAuthor(author) {
  const parts = String(author).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase();
}

function makeId(entry, index) {
  if (entry.id?.trim()) return entry.id.trim();
  const base = slugify(`${entry.author}-${entry.date}`);
  return `google-import-${base || index}-${index}`;
}

function assertEntry(entry, index) {
  const label = `reviews[${index}]`;
  if (!entry.author?.trim()) throw new Error(`${label} : author requis`);
  const rating = Number(entry.rating);
  if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
    throw new Error(`${label} : rating 1–5 requis`);
  }
  if (!entry.date?.trim()) throw new Error(`${label} : date requise`);
  const text = entry.text?.trim() ?? '';
  const shot = entry.screenshotSrc?.trim() ?? '';
  if (!text && !shot) throw new Error(`${label} : text ou screenshotSrc requis`);
  if (entry.theme && !THEMES.has(entry.theme)) {
    throw new Error(`${label} : theme invalide (${entry.theme})`);
  }
  if (entry.publicationStatus && !STATUSES.has(entry.publicationStatus)) {
    throw new Error(`${label} : publicationStatus invalide`);
  }
}

function toTsObject(entry, index) {
  assertEntry(entry, index);
  const id = makeId(entry, index);
  const lines = [
    '  {',
    `    id: ${JSON.stringify(id)},`,
    `    author: ${JSON.stringify(entry.author.trim())},`,
    `    initials: ${JSON.stringify(entry.initials?.trim() || initialsFromAuthor(entry.author))},`,
    `    rating: ${Number(entry.rating)},`,
    `    date: ${JSON.stringify(entry.date.trim())},`,
    `    text: ${JSON.stringify(entry.text?.trim() ?? '')},`,
    `    source: 'google',`,
  ];
  const optional = [
    ['optionalCompany', entry.optionalCompany],
    ['optionalRole', entry.optionalRole],
    ['profilePhotoUrl', entry.profilePhotoUrl],
    ['authorUrl', entry.authorUrl],
    ['relativeTime', entry.relativeTime],
    ['theme', entry.theme],
    ['publicationStatus', entry.publicationStatus],
    ['sourceReviewUrl', entry.sourceReviewUrl],
    ['screenshotSrc', entry.screenshotSrc],
    ['screenshotAlt', entry.screenshotAlt],
    ['collectedAtIso', entry.collectedAtIso],
  ];
  for (const [key, val] of optional) {
    if (val != null && String(val).trim() !== '') {
      lines.push(`    ${key}: ${JSON.stringify(String(val).trim())},`);
    }
  }
  lines.push('  },');
  return lines.join('\n');
}

const inputPath = resolve(ROOT, process.argv[2] ?? DEFAULT_INPUT);
if (!existsSync(inputPath)) {
  console.error(`❌ Fichier introuvable : ${inputPath}`);
  console.error('   Créez-le depuis data/googleReviews.import.example.json');
  process.exit(1);
}

const payload = JSON.parse(readFileSync(inputPath, 'utf8'));
const reviews = payload.reviews;
if (!Array.isArray(reviews) || reviews.length === 0) {
  console.error('❌ Le JSON doit contenir un tableau "reviews" non vide.');
  process.exit(1);
}
if (reviews.length > MAX_ENTRIES) {
  console.error(`❌ Maximum ${MAX_ENTRIES} avis par import.`);
  process.exit(1);
}

const blocks = reviews.map((r, i) => toTsObject(r, i)).join('\n');
const tsContent = readFileSync(TARGET, 'utf8');
const begin = '// BEGIN_GOOGLE_REVIEWS_CATALOG';
const end = '// END_GOOGLE_REVIEWS_CATALOG';
const bi = tsContent.indexOf(begin);
const ei = tsContent.indexOf(end);
if (bi === -1 || ei === -1 || ei <= bi) {
  console.error(`❌ Marqueurs ${begin} / ${end} absents dans data/googleReviews.ts`);
  process.exit(1);
}

const next =
  tsContent.slice(0, bi + begin.length) +
  '\n' +
  blocks +
  '\n  ' +
  end +
  tsContent.slice(ei + end.length);

writeFileSync(TARGET, next, 'utf8');
const authorized = reviews.filter((r) => !r.publicationStatus || r.publicationStatus === 'authorized').length;
console.log(`✅ ${reviews.length} avis importés dans data/googleReviews.ts (${authorized} authorized).`);
console.log('   Puis : npm run validate:google-reviews-catalog && npm run dev');