/**
 * Liste les occurrences de termes interdits ou à contrôler (charte éditoriale).
 * Usage : npx tsx scripts/check-interdits.ts
 *         npx tsx scripts/check-interdits.ts --modalite  (E1 : distanciel / à distance / en ligne / e-learning uniquement)
 *
 * Ne modifie aucun fichier — sortie tableau Markdown sur stdout.
 * E1 : classer manuellement (a) négation OK, (b) visio découverte, (c) à corriger — voir `docs/suivi-seo.md`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const SCAN_ROOTS = ['app', 'components', 'content', 'contenu', 'lib', 'data', 'public'] as const;

const SKIP_DIR_NAMES = new Set([
  'node_modules',
  '.next',
  '.git',
  'dist',
  'build',
  '.turbo',
  'coverage',
  '__pycache__',
]);

const SCAN_EXTENSIONS = new Set([
  '.ts',
  '.tsx',
  '.js',
  '.jsx',
  '.json',
  '.md',
  '.mdx',
  '.html',
  '.txt',
]);

/** Termes à signaler — motif + libellé affiché. */
const FORBIDDEN: ReadonlyArray<{ term: string; pattern: RegExp }> = [
  { term: 'GERESO', pattern: /GERESO/i },
  { term: 'ARFBABOF', pattern: /ARFBABOF/i },
  { term: 'Lefebvre', pattern: /Lefebvre/i },
  { term: 'UMB', pattern: /\bUMB\b/i },
  /** Produit Microsoft Copilot — pas « copilote » métier ni referrer analytics. */
  { term: 'Copilot', pattern: /\bCopilot\b/i },
  { term: 'CPF', pattern: /\bCPF\b/i },
  { term: 'Mon Compte Formation', pattern: /Mon Compte Formation/i },
  { term: 'distanciel', pattern: /distanciel/i },
  { term: 'à distance', pattern: /à distance/i },
  { term: 'en ligne', pattern: /en ligne/i },
  { term: 'e-learning', pattern: /e-learning|elearning/i },
  { term: 'conductrice', pattern: /conductrice/i },
  { term: '10 ans', pattern: /10\s*ans/i },
  { term: '4,85', pattern: /4[,.]85/ },
  { term: '100 %', pattern: /100\s*%/ },
  { term: 'garanti', pattern: /garanti/i },
  { term: 'artisans', pattern: /artisans/i },
  { term: 'Guyancourt', pattern: /Guyancourt/i },
  { term: '00010', pattern: /00010/ },
  { term: '520911-1', pattern: /520911-1/ },
];

type Hit = {
  file: string;
  line: number;
  term: string;
  sentence: string;
};

function walkFiles(dir: string, acc: string[] = []): string[] {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIR_NAMES.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, acc);
    } else if (SCAN_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
      acc.push(full);
    }
  }
  return acc;
}

function sentenceAroundLine(line: string): string {
  const trimmed = line.trim().replace(/\s+/g, ' ');
  if (trimmed.length <= 220) return trimmed;
  return `${trimmed.slice(0, 217)}…`;
}

function isCopilotFalsePositive(line: string): boolean {
  return /copilote/i.test(line) || /copilot\.microsoft/i.test(line);
}

function isSiret00010FalsePositive(line: string): boolean {
  return /20001066|skills-in-chatgpt/i.test(line);
}

function scanFile(filePath: string): Hit[] {
  const rel = path.relative(ROOT, filePath).replace(/\\/g, '/');
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  const hits: Hit[] = [];
  const seen = new Set<string>();

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!;
    for (const { term, pattern } of FORBIDDEN) {
      if (!pattern.test(line)) continue;
      if (term === 'Copilot' && isCopilotFalsePositive(line)) continue;
      if (term === '00010' && isSiret00010FalsePositive(line)) continue;
      const key = `${rel}:${i + 1}:${term}`;
      if (seen.has(key)) continue;
      seen.add(key);
      hits.push({
        file: rel,
        line: i + 1,
        term,
        sentence: sentenceAroundLine(line),
      });
    }
  }
  return hits;
}

const files: string[] = [];
for (const root of SCAN_ROOTS) {
  walkFiles(path.join(ROOT, root), files);
}

const MODALITE_ONLY = process.argv.includes('--modalite');
const MODALITE_TERMS = new Set(['distanciel', 'à distance', 'en ligne', 'e-learning']);

let allHits = files.flatMap(scanFile).sort((a, b) => {
  const fc = a.file.localeCompare(b.file, 'fr');
  if (fc !== 0) return fc;
  if (a.line !== b.line) return a.line - b.line;
  return a.term.localeCompare(b.term, 'fr');
});

if (MODALITE_ONLY) {
  allHits = allHits.filter((h) => MODALITE_TERMS.has(h.term));
}

if (allHits.length === 0) {
  console.log('Aucune occurrence des termes contrôlés.');
  process.exit(0);
}

console.log(`| Fichier | Ligne | Terme | Phrase |`);
console.log(`| --- | ---: | --- | --- |`);
for (const h of allHits) {
  const safe = h.sentence.replace(/\|/g, '\\|');
  console.log(`| \`${h.file}\` | ${h.line} | ${h.term} | ${safe} |`);
}
console.log(`\nTotal : ${allHits.length} occurrence(s) sur ${new Set(allHits.map((h) => h.file)).size} fichier(s).`);
process.exitCode = 1;