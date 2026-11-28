/**
 * Audit metadata App Router — title, description, og:title, canonical, H1.
 * Usage : npx tsx scripts/check-meta.ts
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const APP = path.join(ROOT, 'app');

type PageIssue = {
  route: string;
  issues: string[];
};

function walkPageFiles(dir: string, acc: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'api' || entry.name === 'auth' || entry.name === 'espace-apprenant') continue;
      walkPageFiles(full, acc);
    } else if (entry.name === 'page.tsx' || entry.name === 'page.ts') {
      acc.push(full);
    }
  }
  return acc;
}

function routeFromPageFile(file: string): string {
  const rel = path.relative(APP, path.dirname(file)).replace(/\\/g, '/');
  if (!rel) return '/';
  if (rel.startsWith('(') && rel.includes(')')) {
    const after = rel.split(')').pop()!.replace(/^\//, '');
    return after ? `/${after}` : '/';
  }
  return `/${rel}`;
}

function extractBetween(content: string, patterns: RegExp[]): string | null {
  for (const re of patterns) {
    const m = content.match(re);
    if (m?.[1]) return m[1].replace(/\s+/g, ' ').trim();
  }
  return null;
}

function countH1(content: string): number {
  return [...content.matchAll(/<h1[\s>]/gi)].length;
}

function auditFile(file: string): PageIssue | null {
  const content = fs.readFileSync(file, 'utf8');
  const route = routeFromPageFile(file);
  const issues: string[] = [];

  const title =
    extractBetween(content, [
      /title:\s*['"`]([^'"`]+)['"`]/,
      /titleAbsolute:\s*['"`]([^'"`]+)['"`]/,
      /createPageMetadata\(\{[^}]*title:\s*['"`]([^'"`]+)['"`]/s,
    ]) ?? null;

  const description =
    extractBetween(content, [
      /description:\s*['"`]([^'"`]+)['"`]/,
      /descriptionFinal:\s*true[\s\S]*?description:\s*['"`]([^'"`]+)['"`]/,
    ]) ?? null;

  const ogTitle =
    extractBetween(content, [/openGraphTitle:\s*['"`]([^'"`]+)['"`]/, /og:title['"]\s*:\s*['"`]([^'"`]+)['"`]/]) ??
    null;

  const hasCanonical =
    /alternates:\s*\{[^}]*canonical/i.test(content) ||
    /createPageMetadata|buildMetadata|createMetierBtpPageMetadata/.test(content);

  if (title && title.length > 60) issues.push(`title ${title.length} car. (> 60) : « ${title} »`);
  if (description) {
    const len = description.length;
    if (len < 140 || len > 160) issues.push(`description ${len} car. (hors 140–160)`);
  }
  if (title && ogTitle && ogTitle !== title) {
    issues.push(`og:title ≠ title (« ${ogTitle} » vs « ${title} »)`);
  }
  if (!hasCanonical) issues.push('canonical non détecté (metadata helper)');
  const h1 = countH1(content);
  if (h1 > 1) issues.push(`${h1} balises <h1> dans le fichier`);

  if (issues.length === 0) return null;
  return { route, issues };
}

const files = walkPageFiles(APP);
const errors = files.map(auditFile).filter((x): x is PageIssue => x !== null);

if (errors.length === 0) {
  console.log('Aucune erreur meta détectée (heuristique statique).');
} else {
  console.log('| Route | Problèmes |');
  console.log('| --- | --- |');
  for (const e of errors.sort((a, b) => a.route.localeCompare(b.route))) {
    console.log(`| ${e.route} | ${e.issues.join(' · ')} |`);
  }
  console.log(`\nTotal : ${errors.length} page(s).`);
  process.exitCode = 1;
}