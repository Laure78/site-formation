#!/usr/bin/env node
/**
 * Valide data/googleReviews.ts (catalogue local avis clients).
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import ts from 'typescript';

const ROOT = resolve(process.cwd());
const FILE = resolve(ROOT, 'data/googleReviews.ts');

function loadGoogleReviewsArray(source) {
  const sf = ts.createSourceFile(FILE, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  let found = null;
  function visit(node) {
    if (
      found == null &&
      ts.isVariableDeclaration(node) &&
      ts.isIdentifier(node.name) &&
      node.name.text === 'GOOGLE_REVIEWS' &&
      node.initializer &&
      ts.isArrayLiteralExpression(node.initializer)
    ) {
      found = node.initializer;
      return;
    }
    ts.forEachChild(node, visit);
  }
  visit(sf);
  if (!found) throw new Error('GOOGLE_REVIEWS introuvable');
  return found;
}

function literalText(node, source) {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
    return node.text;
  }
  if (ts.isNumericLiteral(node)) return Number(node.text);
  if (ts.isLiteralExpression(node) && node.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (ts.isLiteralExpression(node) && node.kind === ts.SyntaxKind.FalseKeyword) return false;
  if (node?.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (node?.kind === ts.SyntaxKind.FalseKeyword) return false;
  if (ts.isIdentifier(node) && node.text === 'google') return 'google';
  try {
    return node.getText(source);
  } catch {
    return undefined;
  }
}

function parseEntry(obj, source) {
  /** @type {Record<string, unknown>} */
  const entry = {};
  for (const prop of obj.properties) {
    if (!ts.isPropertyAssignment(prop) || !ts.isIdentifier(prop.name)) continue;
    const key = prop.name.text;
    const init = prop.initializer;
    if (init) entry[key] = literalText(init, source);
  }
  return entry;
}

const source = readFileSync(FILE, 'utf8');
const arr = loadGoogleReviewsArray(source);
const elements = arr.elements.filter((el) => ts.isObjectLiteralExpression(el));

if (elements.length === 0) {
  console.log('ℹ️  GOOGLE_REVIEWS est vide — import ou API requis pour les cartes détaillées.');
  process.exit(0);
}

let errors = 0;
let authorized = 0;

elements.forEach((el, index) => {
  const e = parseEntry(el, source);
  const label = `#${index + 1} ${e.id ?? '?'}`;
  const required = ['id', 'author', 'initials', 'rating', 'date', 'source'];
  for (const k of required) {
    if (e[k] == null || String(e[k]).trim() === '') {
      console.error(`❌ ${label} : champ manquant "${k}"`);
      errors += 1;
    }
  }
  const rating = Number(e.rating);
  if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
    console.error(`❌ ${label} : rating invalide`);
    errors += 1;
  }
  const text = String(e.text ?? '').trim();
  const shot = String(e.screenshotSrc ?? '').trim();
  if (!text && !shot) {
    console.error(`❌ ${label} : text ou screenshotSrc requis`);
    errors += 1;
  }
  if (!e.publicationStatus || e.publicationStatus === 'authorized') authorized += 1;
});

console.log(`📋 ${elements.length} entrée(s), ${authorized} affichable(s) si "authorized".`);
if (errors > 0) {
  console.error(`\n${errors} erreur(s).`);
  process.exit(1);
}
console.log('✅ Catalogue OK.');