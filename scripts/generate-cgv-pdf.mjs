/**
 * Génère public/documents/cgv-laure-olivie.pdf depuis la page /cgv locale.
 * Usage : node scripts/generate-cgv-pdf.mjs
 */
import { chromium } from 'playwright';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'public/documents/cgv-laure-olivie.pdf');
const url = process.env.CGV_PDF_URL ?? 'http://127.0.0.1:3000/cgv';

const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
const page = await browser.newPage();
await page.goto(url, { waitUntil: 'networkidle', timeout: 60_000 });
await page.evaluate(() => {
  const article = document.querySelector('.ofc-page-article');
  if (!article) throw new Error('Bloc CGV introuvable');
  article.querySelectorAll('a[href="/documents/cgv-laure-olivie.pdf"]').forEach((el) => {
    el.closest('p')?.remove();
  });
  article.querySelectorAll('a[href="/"]').forEach((el) => {
    if ((el.textContent ?? '').includes('Retour')) el.closest('div')?.remove();
  });
  document.body.innerHTML = '';
  document.body.appendChild(article);
  document.body.style.background = '#fff';
  document.body.style.margin = '0';
});
await page.pdf({
  path: out,
  format: 'A4',
  printBackground: true,
  margin: { top: '16mm', bottom: '16mm', left: '14mm', right: '14mm' },
});
await browser.close();
console.log('CGV PDF écrit :', out);
