import { chromium } from 'playwright';

const BASE = process.env.AO_BASE_URL || 'http://127.0.0.1:3017';

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();

for (const w of [320, 375, 768, 1024, 1440]) {
  await page.setViewportSize({ width: w, height: 800 });
  const res = await page.goto(`${BASE}/appels-offres`, {
    waitUntil: 'domcontentloaded',
    timeout: 90_000,
  });
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  console.log(w, 'http', res?.status(), 'overflow', overflow);
  if (overflow > 24) {
    console.error(`FAIL overflow ${overflow} @ ${w}`);
    process.exitCode = 1;
  }
}

await page.setViewportSize({ width: 1280, height: 800 });
await page.goto(`${BASE}/appels-offres?q=etancheite&zone=france&famille=travaux`, {
  waitUntil: 'domcontentloaded',
  timeout: 90_000,
});
const t1 = await page.locator('h2').first().evaluate((el) => {
  const p = el.parentElement?.querySelector('p');
  return p?.textContent || '';
});
await page.goto(
  `${BASE}/appels-offres?q=${encodeURIComponent('étanchéité')}&zone=france&famille=travaux`,
  { waitUntil: 'domcontentloaded', timeout: 90_000 }
);
const t2 = await page.locator('h2').first().evaluate((el) => {
  const p = el.parentElement?.querySelector('p');
  return p?.textContent || '';
});
console.log('accent_meta_1', t1.trim());
console.log('accent_meta_2', t2.trim());
console.log('accent_same', t1.trim() === t2.trim());

await browser.close();
