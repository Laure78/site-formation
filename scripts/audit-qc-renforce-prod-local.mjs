/**
 * Contrôle qualité renforcé — crawl production vs registre local (CSV meta audit).
 * Usage : node scripts/audit-qc-renforce-prod-local.mjs
 * Sortie : docs/audit-qc-renforce-seo-geo-a11y.html + tmp/prod-crawl-report.json
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITEMAP_URL = 'https://www.laureolivie.fr/sitemap.xml';
const CONCURRENCY = 10;
const FORBIDDEN = ['GERESO', 'ARFBABOF', 'FSE+', 'Mon Compte Formation', 'Lefebvre Dalloz', 'financement garanti', '100 % finançable'];

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function normPath(url) {
  try {
    const u = new URL(url);
    return u.pathname === '/' ? '/' : u.pathname.replace(/\/$/, '');
  } catch {
    return url;
  }
}

function decodeHtmlEntities(s) {
  return String(s)
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function parseMetaFromHtml(html) {
  const title = decodeHtmlEntities(html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1]?.trim() ?? '');
  const descRaw =
    html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i)?.[1] ??
    html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i)?.[1] ??
    '';
  const desc = decodeHtmlEntities(descRaw);
  const canonical =
    html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i)?.[1] ??
    html.match(/<link[^>]+href=["']([^"']*)["'][^>]+rel=["']canonical["']/i)?.[1] ??
    '';
  const robots =
    html.match(/<meta[^>]+name=["']robots["'][^>]+content=["']([^"']*)["']/i)?.[1] ??
    '';
  const h1Count = (html.match(/<h1[\s>]/gi) ?? []).length;
  const ogDesc =
    html.match(/<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']*)["']/i)?.[1] ?? '';
  return { title, description: desc.trim(), canonical, robots, h1Count, ogDescription: ogDesc };
}

async function fetchPage(url) {
  const started = Date.now();
  try {
    const res = await fetch(url, {
      redirect: 'follow',
      headers: { 'User-Agent': 'OFC-SEO-QC-Audit/1.0 (+contact@laureolivie.fr)' },
      signal: AbortSignal.timeout(45_000),
    });
    const html = await res.text();
    const meta = parseMetaFromHtml(html);
    return {
      ok: true,
      url,
      finalUrl: res.url,
      status: res.status,
      ms: Date.now() - started,
      ...meta,
    };
  } catch (e) {
    return {
      ok: false,
      url,
      finalUrl: url,
      status: 0,
      ms: Date.now() - started,
      error: String(e?.message ?? e),
      title: '',
      description: '',
      canonical: '',
      robots: '',
      h1Count: 0,
      ogDescription: '',
    };
  }
}

async function poolMap(items, limit, fn) {
  const results = new Array(items.length);
  let i = 0;
  async function worker() {
    while (i < items.length) {
      const idx = i++;
      results[idx] = await fn(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => worker()));
  return results;
}

async function loadSitemapUrls() {
  const res = await fetch(SITEMAP_URL);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

function loadLocalCsv() {
  const csvPath = path.join(ROOT, 'docs/audit-metadescriptions-seo-geo.csv');
  if (!existsSync(csvPath)) return new Map();
  const lines = readFileSync(csvPath, 'utf8').split('\n').slice(1);
  const map = new Map();
  for (const line of lines) {
    if (!line.trim()) continue;
    const cols = parseCsvLine(line);
    if (cols.length < 8) continue;
    const url = cols[1];
    map.set(normPath(url), {
      pageType: cols[2],
      keyword: cols[3],
      intent: cols[4],
      localDesc: cols[5],
      localLen: Number(cols[6]) || 0,
      anomaliesLocal: cols[9] ?? '',
      colorLocal: cols[17] ?? '',
    });
  }
  return map;
}

function parseCsvLine(line) {
  const out = [];
  let cur = '';
  let q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (q) {
      if (c === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (c === '"') q = false;
      else cur += c;
    } else if (c === '"') q = true;
    else if (c === ',') {
      out.push(cur);
      cur = '';
    } else cur += c;
  }
  out.push(cur);
  return out;
}

function classifyIntent(url, pageType) {
  const p = normPath(url);
  if (p === '/formation-ia-btp') return 'Formation IA BTP (commercial)';
  if (p === '/formation-chatgpt-btp' || p.includes('chatgpt')) return 'Formation ChatGPT BTP (outil)';
  if (p.includes('claude') || p.includes('maitriser-claude')) return 'Formation Claude BTP (outil)';
  if (p === '/formation-ia-conducteur-de-travaux' || p === '/formation-ia-conducteur-travaux')
    return 'Formation IA conducteur de travaux (métier)';
  if (p.includes('/formations/parcours/conducteur')) return 'Parcours conducteur de travaux (pédagogique)';
  if (p.includes('guide-chatgpt') || p.includes('guide-conducteur'))
    return 'Guide ChatGPT conducteur (téléchargement)';
  if (p.includes('guide-claude')) return 'Guide Claude BTP (téléchargement)';
  if (p.startsWith('/blog/')) return 'Article blog (informationnel)';
  if (p.startsWith('/formation-ia-btp-') && p.includes('paris')) return 'Local Paris (géo commercial)';
  if (p.startsWith('/formation-ia-btp-')) return 'Local département / métropole (géo)';
  if (p.startsWith('/financement')) return 'Financement OPCO';
  if (pageType === 'Formation') return 'Fiche formation catalogue';
  return pageType || 'Autre';
}

function prodStatus(row) {
  if (!row.fetched) return 'À VÉRIFIER';
  if (row.isPdf) return 'EXCLU';
  if (row.httpStatus >= 400) return 'CORRIGER';
  if (!row.prodDesc) return 'CRÉER';
  if (row.forbidden) return 'CORRIGER';
  if (row.canonicalMismatch) return 'CORRIGER';
  if (row.h1Count !== 1) return 'CORRIGER';
  if (row.duplicateMeta) return 'OPTIMISER';
  if (row.lenProd > 160 || (row.lenProd < 100 && !row.pageType?.includes('Auth'))) return 'OPTIMISER';
  return 'CONSERVER';
}

function priorityFor(status, url) {
  if (status === 'CORRIGER' || status === 'CRÉER') return 'P1';
  if (status === 'OPTIMISER' && /formation-ia-btp|formations\/ia-/.test(url)) return 'P2';
  if (status === 'À VÉRIFIER') return 'P2';
  if (status === 'OPTIMISER') return 'P3';
  return 'P4';
}

function rowColor(status, anomalyTypes) {
  if (status === 'EXCLU') return 'gris';
  if (status === 'CORRIGER' || status === 'CRÉER') return 'rouge';
  if (anomalyTypes.includes('doublon')) return 'bleu';
  if (status === 'OPTIMISER') return 'orange';
  if (status === 'À VÉRIFIER') return 'gris';
  return 'vert';
}

function loadImagesAudit() {
  const p = path.join(ROOT, 'tmp/audit-images-seo.json');
  if (!existsSync(p)) return null;
  return JSON.parse(readFileSync(p, 'utf8'));
}

function mainHtml({ rows, kpis, images, robotsNote }) {
  const types = [...new Set(rows.map((r) => r.pageType))].sort();
  const statuses = [...new Set(rows.map((r) => r.status))].sort();
  const bodyRows = rows
    .map(
      (r) => `
    <tr data-color="${r.color}" data-type="${escapeHtml(r.pageType)}" data-status="${escapeHtml(r.status)}" data-priority="${r.priority}" data-anomaly="${escapeHtml(r.anomalyTypes.join(','))}" data-url="${escapeHtml(r.url.toLowerCase())}" data-canni="${r.cannibalRisk}">
      <td>${r.num}</td>
      <td class="url"><a href="${escapeHtml(r.url)}" target="_blank" rel="noopener">${escapeHtml(r.url)}</a></td>
      <td>${escapeHtml(r.pageType)}</td>
      <td>${escapeHtml(r.intent)}</td>
      <td><span class="badge ${r.color}">${escapeHtml(r.status)}</span></td>
      <td>${r.priority}</td>
      <td>${r.httpStatus || '—'}</td>
      <td class="desc">${escapeHtml(r.prodDesc)}</td>
      <td>${r.lenProd}</td>
      <td class="desc">${escapeHtml(r.localDesc)}</td>
      <td>${r.lenLocal}</td>
      <td>${r.prodDesc === r.localDesc || !r.localDesc ? '—' : '≠'}</td>
      <td>${escapeHtml(r.anomalyTypes.join(' · '))}</td>
      <td>${r.cannibalRisk}</td>
      <td class="desc">${escapeHtml(r.justification)}</td>
    </tr>`,
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Contrôle qualité SEO / GEO / A11y — laureolivie.fr</title>
  <style>
    :root { --rouge:#fee2e2; --bleu:#dbeafe; --orange:#ffedd5; --vert:#dcfce7; --gris:#f3f4f6; --brand:#377CF3; }
    body { font-family: system-ui, sans-serif; margin: 1rem; color: #1a1a1a; line-height: 1.45; }
    h1, h2 { color: var(--brand); }
    .kpi { display: flex; flex-wrap: wrap; gap: .75rem; margin: 1rem 0; }
    .kpi div { background: #f2f2f2; padding: .65rem .9rem; border-radius: 8px; min-width: 130px; font-size: 14px; }
    .controls { display: flex; flex-wrap: wrap; gap: .65rem; margin: 1rem 0; align-items: center; font-size: 14px; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; }
    th, td { border: 1px solid #ddd; padding: 5px 7px; vertical-align: top; }
    th { background: #377CF3; color: #fff; position: sticky; top: 0; z-index: 1; }
    tr[data-color="rouge"] { background: var(--rouge); }
    tr[data-color="bleu"] { background: var(--bleu); }
    tr[data-color="orange"] { background: var(--orange); }
    tr[data-color="vert"] { background: var(--vert); }
    tr[data-color="gris"] { background: var(--gris); }
    .badge { padding: 2px 7px; border-radius: 4px; font-size: 11px; white-space: nowrap; }
    .badge.rouge { background: #b91c1c; color: #fff; }
    .badge.bleu { background: #1d4ed8; color: #fff; }
    .badge.orange { background: #c2410c; color: #fff; }
    .badge.vert { background: #15803d; color: #fff; }
    .badge.gris { background: #6b7280; color: #fff; }
    .desc, .url { max-width: 220px; word-break: break-word; }
    .note { font-size: 14px; max-width: 900px; }
  </style>
</head>
<body>
  <h1>Contrôle qualité renforcé — SEO, GEO, accessibilité</h1>
  <p class="note">État initial + comparaison <strong>HTML production</strong> (crawl ${escapeHtml(new Date().toISOString())}) vs registre local (<code>audit-metadescriptions-seo-geo.csv</code>). Les images : audit statique composants (<code>audit-images-seo.mjs</code>), pas de revue visuelle exhaustive.</p>
  <p class="note">${escapeHtml(robotsNote)}</p>
  <h2>Indicateurs pages (sitemap)</h2>
  <div class="kpi">
    <div><strong>${kpis.total}</strong><br/>Pages recensées</div>
    <div><strong>${kpis.audited}</strong><br/>Auditées (HTTP OK)</div>
    <div><strong>${kpis.missingProd}</strong><br/>Meta prod manquantes</div>
    <div><strong>${kpis.dupes}</strong><br/>Meta prod dupliquées</div>
    <div><strong>${kpis.conserver}</strong><br/>CONSERVER</div>
    <div><strong>${kpis.optimiser}</strong><br/>OPTIMISER</div>
    <div><strong>${kpis.corriger}</strong><br/>CORRIGER / CRÉER</div>
    <div><strong>${kpis.aVerifier}</strong><br/>À VÉRIFIER</div>
    <div><strong>${kpis.cannibal}</strong><br/>Risque cannibalisation</div>
  </div>
  <h2>Images (inventaire code)</h2>
  <div class="kpi">
    <div><strong>${images.publicImageCount}</strong><br/>Fichiers public/</div>
    <div><strong>${images.emptyAltComponents}</strong><br/>alt="" à contextualiser</div>
    <div><strong>${images.decorativeOk}</strong><br/>Décoratif conforme (estimé)</div>
    <div><strong>${images.aVerifier}</strong><br/>Images à vérifier visuellement</div>
  </div>
  <div class="controls">
    <label>URL <input type="search" id="q" placeholder="/formations/…" /></label>
    <label>Statut <select id="status"><option value="">Tous</option>${statuses.map((s) => `<option>${escapeHtml(s)}</option>`).join('')}</select></label>
    <label>Type <select id="type"><option value="">Tous</option>${types.map((t) => `<option>${escapeHtml(t)}</option>`).join('')}</select></label>
    <label>Couleur <select id="color"><option value="">Toutes</option><option>vert</option><option>orange</option><option>bleu</option><option>rouge</option><option>gris</option></select></label>
    <label>Anomalie <select id="anom"><option value="">Toutes</option><option>doublon</option><option>canonical</option><option>h1</option><option>longueur</option><option>interdit</option><option>fetch</option></select></label>
    <label>Cannibal. <select id="canni"><option value="">Tous</option><option>oui</option><option>non</option></select></label>
  </div>
  <table id="tbl">
    <thead><tr>
      <th>#</th><th>URL</th><th>Type</th><th>Intention</th><th>Statut</th><th>Prio</th><th>HTTP</th>
      <th>Meta prod</th><th>Car.</th><th>Meta locale</th><th>Car.</th><th>Δ</th><th>Anomalies</th><th>Cannib.</th><th>Justification</th>
    </tr></thead>
    <tbody>${bodyRows}</tbody>
  </table>
  <script>
    const tbody = document.querySelector('#tbl tbody');
    const rows = [...tbody.querySelectorAll('tr')];
    function apply() {
      const q = document.getElementById('q').value.toLowerCase();
      const status = document.getElementById('status').value;
      const type = document.getElementById('type').value;
      const color = document.getElementById('color').value;
      const anom = document.getElementById('anom').value;
      const canni = document.getElementById('canni').value;
      let vis = rows.filter(tr => {
        if (q && !tr.dataset.url.includes(q)) return false;
        if (status && tr.dataset.status !== status) return false;
        if (type && tr.dataset.type !== type) return false;
        if (color && tr.dataset.color !== color) return false;
        if (anom && !tr.dataset.anomaly.includes(anom)) return false;
        if (canni === 'oui' && tr.dataset.canni !== 'oui') return false;
        if (canni === 'non' && tr.dataset.canni !== 'non') return false;
        return true;
      });
      tbody.replaceChildren(...vis);
    }
    ['q','status','type','color','anom','canni'].forEach(id => document.getElementById(id).addEventListener('input', apply));
  </script>
</body>
</html>`;
}

async function main() {
  console.log('Chargement sitemap production…');
  const urls = await loadSitemapUrls();
  const localMap = loadLocalCsv();
  console.log(`${urls.length} URLs — crawl production (concurrence ${CONCURRENCY})…`);

  const crawled = await poolMap(urls, CONCURRENCY, fetchPage);
  mkdirSync(path.join(ROOT, 'tmp'), { recursive: true });
  writeFileSync(path.join(ROOT, 'tmp/prod-crawl-report.json'), JSON.stringify({ generatedAt: new Date().toISOString(), crawled }, null, 2));

  const descIndex = new Map();
  for (const c of crawled) {
    if (!c.description) continue;
    const key = c.description.toLowerCase().replace(/\s+/g, ' ').trim();
    if (!descIndex.has(key)) descIndex.set(key, []);
    descIndex.get(key).push(normPath(c.url));
  }

  const rows = [];
  let num = 0;
  for (const c of crawled) {
    const p = normPath(c.url);
    const local = localMap.get(p) ?? {};
    const isPdf = p.endsWith('.pdf');
    const fetched = c.ok && c.status < 400;
    const prodDesc = c.description ?? '';
    const localDesc = local.localDesc ?? '';
    const lenProd = prodDesc.length;
    const lenLocal = localDesc.length;
    const pageType = local.pageType ?? (isPdf ? 'PDF' : '—');
    const intent = classifyIntent(c.url, pageType);
    const duplicateMeta = prodDesc ? (descIndex.get(prodDesc.toLowerCase().replace(/\s+/g, ' ').trim())?.length ?? 0) > 1 : false;
    const expectedCanon = c.url.replace(/\/$/, '') === 'https://www.laureolivie.fr' ? 'https://www.laureolivie.fr' : c.url.replace(/\/$/, '');
    const canonicalMismatch =
      !!c.canonical && normPath(c.canonical) !== normPath(expectedCanon) && !isPdf;
    const forbidden = FORBIDDEN.some((w) => prodDesc.includes(w));
    const localMismatch =
      localDesc && prodDesc && localDesc.replace(/\s+/g, ' ') !== prodDesc.replace(/\s+/g, ' ');
    const anomalyTypes = [];
    if (!fetched) anomalyTypes.push('fetch');
    if (!prodDesc && fetched && !isPdf) anomalyTypes.push('meta_absente');
    if (duplicateMeta) anomalyTypes.push('doublon');
    if (canonicalMismatch) anomalyTypes.push('canonical');
    if (c.h1Count !== 1 && fetched && !isPdf) anomalyTypes.push('h1');
    if (lenProd > 160) anomalyTypes.push('longueur');
    if (forbidden) anomalyTypes.push('interdit');
    if (localMismatch) anomalyTypes.push('prod≠local');

    const cannibalRisk =
      duplicateMeta && /Formation|Landing|Local/.test(intent) ? 'oui' : duplicateMeta ? 'faible' : 'non';

    const base = {
      url: c.url,
      fetched,
      isPdf,
      prodDesc,
      localDesc,
      lenProd,
      lenLocal,
      pageType,
      intent,
      httpStatus: c.status,
      duplicateMeta,
      canonicalMismatch,
      forbidden,
      localMismatch,
      h1Count: c.h1Count,
      anomalyTypes,
      cannibalRisk: cannibalRisk === 'oui' ? 'oui' : 'non',
    };
    const status = isPdf ? 'EXCLU' : prodStatus(base);
    let justification = '';
    if (status === 'EXCLU') justification = 'Ressource PDF — pas de meta HTML';
    else if (!fetched) justification = `Échec crawl : ${c.error ?? c.status}`;
    else if (!prodDesc) justification = 'Meta description absente en production';
    else if (forbidden) justification = 'Terme interdit détecté en meta prod';
    else if (canonicalMismatch) justification = `Canonical prod : ${c.canonical}`;
    else if (c.h1Count !== 1) justification = `H1 count = ${c.h1Count}`;
    else if (duplicateMeta) justification = 'Description identique sur plusieurs URLs indexables';
    else if (localMismatch) justification = 'Écart registre audit local vs HTML prod (prod = référence ; pas de correction auto)';
    else if (lenProd > 160 || lenProd < 100) justification = 'Longueur hors plage cible 140–160 (sans réécriture automatique)';
    else justification = 'Meta production conforme aux critères automatiques';

    rows.push({
      num: ++num,
      ...base,
      status,
      priority: priorityFor(status, p),
      color: rowColor(status, anomalyTypes),
      justification,
    });
  }

  const imagesRaw = loadImagesAudit();
  const emptyAltComponents = imagesRaw?.componentIssues?.filter((i) => i.type === 'empty-alt')?.length ?? 0;
  const images = {
    publicImageCount: imagesRaw?.publicImageCount ?? 0,
    emptyAltComponents,
    decorativeOk: emptyAltComponents,
    aVerifier: emptyAltComponents + (imagesRaw?.hardcodedAppImages?.length ?? 0),
  };

  const kpis = {
    total: rows.length,
    audited: rows.filter((r) => r.fetched && r.httpStatus < 400).length,
    missingProd: rows.filter((r) => r.fetched && !r.isPdf && !r.prodDesc).length,
    dupes: [...descIndex.values()].filter((arr) => arr.length > 1).length,
    conserver: rows.filter((r) => r.status === 'CONSERVER').length,
    optimiser: rows.filter((r) => r.status === 'OPTIMISER').length,
    corriger: rows.filter((r) => r.status === 'CORRIGER' || r.status === 'CRÉER').length,
    aVerifier: rows.filter((r) => r.status === 'À VÉRIFIER').length,
    cannibal: rows.filter((r) => r.cannibalRisk === 'oui').length,
  };

  const localValPath = path.join(ROOT, 'tmp/local-html-validation.json');
  let localValNote = '';
  if (existsSync(localValPath)) {
    const lv = JSON.parse(readFileSync(localValPath, 'utf8'));
    localValNote = `Validation HTML locale (next start) : ${lv.pages} pages, ${lv.mismatchLocalProd} écarts local≠prod (dont entités HTML), ${lv.mismatchLocalRegistry} local≠registre audit, ${lv.errors} erreurs.`;
  }

  const robotsNote =
    `GEO robots.txt production (07/12/2026) : Googlebot, Bingbot, GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended, Perplexity-User — Allow / ; Disallow /api/, /auth/, /espace-apprenant/. Non modifié. ${localValNote}`;

  const html = mainHtml({ rows, kpis, images, robotsNote });
  mkdirSync(path.join(ROOT, 'docs'), { recursive: true });
  const out = path.join(ROOT, 'docs/audit-qc-renforce-seo-geo-a11y.html');
  writeFileSync(out, html);

  console.log('Rapport :', out);
  console.log('KPI', JSON.stringify(kpis));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});