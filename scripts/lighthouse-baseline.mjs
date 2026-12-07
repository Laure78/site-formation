#!/usr/bin/env node
/**
 * Mesures Lighthouse reproductibles — sortie JSON dans docs/perf/.
 * Usage : node scripts/lighthouse-baseline.mjs [--mobile] [--out dir] [url...]
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

const args = process.argv.slice(2);
const mobile = args.includes('--mobile');
const outIdx = args.indexOf('--out');
const outDir =
  outIdx >= 0 ? path.resolve(root, args[outIdx + 1]) : path.join(root, 'docs/perf/baseline-latest');
const urls = args.filter((a) => !a.startsWith('--') && a !== args[outIdx + 1]);

const DEFAULT_URLS = [
  'https://www.laureolivie.fr/',
  'https://www.laureolivie.fr/formation-ia-btp',
  'https://www.laureolivie.fr/formations',
  'https://www.laureolivie.fr/prendre-rdv',
  'https://www.laureolivie.fr/contact',
];

const targets = urls.length > 0 ? urls : DEFAULT_URLS;
fs.mkdirSync(outDir, { recursive: true });

function slugify(url) {
  try {
    const u = new URL(url);
    return u.pathname === '/' ? 'home' : u.pathname.replace(/\//g, '_').replace(/^_/, '');
  } catch {
    return 'page';
  }
}

for (const url of targets) {
  const profile = mobile ? 'mobile' : 'desktop';
  const outFile = path.join(outDir, `lighthouse-${profile}-${slugify(url)}.json`);
  const lhArgs = [
    url,
    '--only-categories=performance,accessibility,seo',
    '--output=json',
    `--output-path=${outFile}`,
    '--chrome-flags=--headless --no-sandbox',
    '--quiet',
  ];
  if (mobile) {
    lhArgs.push('--screenEmulation.mobile=true', '--throttling.cpuSlowdownMultiplier=4');
  } else {
    lhArgs.push('--preset=desktop');
  }
  console.log(`Lighthouse ${profile}: ${url}`);
  execFileSync('npx', ['--yes', 'lighthouse@12.8.2', ...lhArgs], {
    cwd: root,
    stdio: 'inherit',
  });
  const report = JSON.parse(fs.readFileSync(outFile, 'utf8'));
  const perf = report.categories.performance?.score;
  const lcp = report.audits['largest-contentful-paint']?.displayValue;
  const tbt = report.audits['total-blocking-time']?.displayValue;
  console.log(`  → perf ${Math.round((perf ?? 0) * 100)} | LCP ${lcp} | TBT ${tbt}\n`);
}

console.log(`Rapports : ${outDir}`);