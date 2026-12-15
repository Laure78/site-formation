#!/usr/bin/env node
/**
 * Probe performance (Navigation Timing + ressources) — alternative si Lighthouse
 * ne peut pas lancer Chrome (chrome-launcher / debugging port).
 *
 * Usage:
 *   node scripts/perf-playwright-probe.mjs [--mobile] [--out dir] [url...]
 *
 * Ne remplace pas Lighthouse (pas de score Perf / TBT lab). Mesure TTFB, FCP
 * (paint timing), poids transféré, nombre de requêtes.
 */
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

const args = process.argv.slice(2);
const mobile = args.includes('--mobile');
const outIdx = args.indexOf('--out');
const outDir =
  outIdx >= 0
    ? path.resolve(root, args[outIdx + 1])
    : path.join(root, 'tmp/perf-audit/probe-latest');
const urls = args.filter((a) => !a.startsWith('--') && a !== args[outIdx + 1]);

const DEFAULT_URLS = [
  'http://127.0.0.1:3010/',
  'http://127.0.0.1:3010/formations',
];

const targets = urls.length > 0 ? urls : DEFAULT_URLS;
fs.mkdirSync(outDir, { recursive: true });

const chromeCandidates = [
  process.env.CHROME_PATH,
  path.join(
    process.env.HOME || '',
    'Library/Caches/ms-playwright/chromium-1208/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing',
  ),
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);

function slugify(url) {
  try {
    const u = new URL(url);
    return u.pathname === '/' ? 'home' : u.pathname.replace(/\//g, '_').replace(/^_/, '');
  } catch {
    return 'page';
  }
}

const executablePath = chromeCandidates.find((p) => {
  try {
    return fs.existsSync(p);
  } catch {
    return false;
  }
});

const browser = await chromium.launch({
  headless: true,
  executablePath,
  args: ['--disable-dev-shm-usage', '--no-sandbox'],
});

const results = [];

for (const url of targets) {
  const context = await browser.newContext(
    mobile
      ? {
          viewport: { width: 390, height: 844 },
          deviceScaleFactor: 2,
          isMobile: true,
          hasTouch: true,
          userAgent:
            'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
        }
      : { viewport: { width: 1440, height: 900 } },
  );
  const page = await context.newPage();
  const started = Date.now();
  const response = await page.goto(url, { waitUntil: 'networkidle', timeout: 90000 });
  await page.waitForTimeout(1200);

  const metrics = await page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0];
    const paints = performance.getEntriesByType('paint');
    const resources = performance.getEntriesByType('resource');
    const fcp = paints.find((p) => p.name === 'first-contentful-paint')?.startTime ?? null;
    const lcpEntries = performance.getEntriesByType('largest-contentful-paint');
    const lcp = lcpEntries.length ? lcpEntries[lcpEntries.length - 1].startTime : null;
    const transfer = resources.reduce((sum, r) => sum + (r.transferSize || 0), 0);
    const jsTransfer = resources
      .filter((r) => r.initiatorType === 'script' || String(r.name).includes('.js'))
      .reduce((sum, r) => sum + (r.transferSize || 0), 0);
    const imgTransfer = resources
      .filter((r) => r.initiatorType === 'img' || /\.(webp|avif|png|jpe?g)(\?|$)/i.test(r.name))
      .reduce((sum, r) => sum + (r.transferSize || 0), 0);
    return {
      ttfbMs: nav ? nav.responseStart : null,
      domContentLoadedMs: nav ? nav.domContentLoadedEventEnd : null,
      loadEventMs: nav ? nav.loadEventEnd : null,
      fcpMs: fcp,
      lcpMs: lcp,
      resourceCount: resources.length,
      transferBytes: transfer + (nav?.transferSize || 0),
      jsTransferBytes: jsTransfer,
      imgTransferBytes: imgTransfer,
    };
  });

  const row = {
    url,
    profile: mobile ? 'mobile' : 'desktop',
    httpStatus: response?.status() ?? null,
    wallMs: Date.now() - started,
    ...metrics,
    measuredAt: new Date().toISOString(),
    note: 'Probe Playwright — pas un score Lighthouse ; LCP via PerformanceObserver buffer (peut être incomplet sans polyfill).',
  };
  results.push(row);
  console.log(
    `${row.profile} ${url} → TTFB ${Math.round(row.ttfbMs ?? 0)} ms | FCP ${Math.round(row.fcpMs ?? 0)} ms | LCP ${row.lcpMs != null ? Math.round(row.lcpMs) + ' ms' : 'n/d'} | transfer ${Math.round((row.transferBytes || 0) / 1024)} KiB | req ${row.resourceCount}`,
  );
  await context.close();
}

await browser.close();

const outFile = path.join(outDir, `probe-${mobile ? 'mobile' : 'desktop'}-${Date.now()}.json`);
fs.writeFileSync(outFile, JSON.stringify({ results }, null, 2));
console.log(`Écrit : ${outFile}`);
