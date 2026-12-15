/**
 * Smoke Playwright lecture seule — hub AO prod ou local.
 * Usage :
 *   node scripts/playwright-ao-smoke.mjs
 *   AO_BASE_URL=http://127.0.0.1:3000 node scripts/playwright-ao-smoke.mjs
 */
import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const BASE = process.env.AO_BASE_URL || 'https://www.laureolivie.fr';
const OUT = path.resolve('tmp/audit-ao/playwright');

async function main() {
  await mkdir(OUT, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  const results = [];

  async function check(name, fn) {
    try {
      await fn();
      results.push({ name, status: 'réussi', detail: 'ok' });
      console.log(`PASS ${name}`);
    } catch (err) {
      results.push({
        name,
        status: 'échoué',
        detail: err instanceof Error ? err.message : String(err),
      });
      console.error(`FAIL ${name}`, err);
    }
  }

  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });

  await check('T01 chargement hub', async () => {
    const res = await page.goto(`${BASE}/appels-offres`, {
      waitUntil: 'domcontentloaded',
      timeout: 60_000,
    });
    if (!res || res.status() >= 500) throw new Error(`HTTP ${res?.status()}`);
    const h1 = await page.locator('h1').first().textContent();
    if (!h1 || !/appels d['’]offres/i.test(h1)) throw new Error(`H1 inattendu: ${h1}`);
    await page.screenshot({ path: path.join(OUT, 't01-hub.png'), fullPage: false });
  });

  await check('T19 largeurs sans overflow critique', async () => {
    for (const w of [320, 375, 768, 1024, 1440]) {
      await page.setViewportSize({ width: w, height: 800 });
      await page.goto(`${BASE}/appels-offres`, { waitUntil: 'domcontentloaded', timeout: 60_000 });
      const overflow = await page.evaluate(() => {
        const doc = document.documentElement;
        return doc.scrollWidth - doc.clientWidth;
      });
      if (overflow > 24) throw new Error(`overflow ${overflow}px @ ${w}`);
    }
  });

  await check('T17 état vide / formulaire présent', async () => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(`${BASE}/appels-offres?q=zzzznontrouvexyz123&zone=idf`, {
      waitUntil: 'domcontentloaded',
      timeout: 60_000,
    });
    const body = await page.locator('body').innerText();
    if (!/aucun|réinitialiser|résultat/i.test(body)) {
      throw new Error('Message vide / reset non trouvé');
    }
  });

  await browser.close();
  await writeFile(path.join(OUT, 'results.json'), JSON.stringify(results, null, 2));
  const failed = results.filter((r) => r.status !== 'réussi');
  if (failed.length) {
    console.error(`${failed.length} test(s) échoué(s)`);
    process.exit(1);
  }
  console.log('Smoke AO OK');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
