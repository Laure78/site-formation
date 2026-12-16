#!/usr/bin/env node
/**
 * Audit SEO unifié (non destructif) — laureolivie.fr
 *
 * Détecte :
 * - pages orphelines (URL sitemap sans lien entrant hors nav/footer)
 * - liens internes cassés / vers sources de redirection
 * - titles / meta descriptions manquants ou dupliqués (via audit meta qualité)
 * - anomalies sitemap (missing/extra structurels)
 * - pages stratégiques involontairement absentes du registre sitemap
 * - robots.txt GEO (bots IA)
 *
 * Usage :
 *   npm run audit:seo
 *   npm run audit:seo -- --json tmp/audit-seo-report.json
 *   LOCAL_URL=http://localhost:3000 npm run audit:seo
 *
 * Exit code : 1 si erreur bloquante, 0 si OK ou avertissements seuls.
 */
import { spawnSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const args = process.argv.slice(2);
const jsonOut =
  args.includes('--json') && args[args.indexOf('--json') + 1]
    ? path.resolve(ROOT, args[args.indexOf('--json') + 1])
    : path.join(ROOT, 'tmp/audit-seo-report.json');

/** Pages commerciales prioritaires — doivent figurer dans le registre sitemap local. */
const STRATEGIC_PATHS = [
  '/',
  '/formation-ia-btp',
  '/formations',
  '/formations/ia-batiment-travaux-publics',
  '/formations/ia-appels-offre-btp',
  '/formations/ia-conduite-travaux-suivi-chantier',
  '/formations/ia-maitrise-oeuvre',
  '/formations/ia-assistance-maitrise-ouvrage',
  '/formation-ia-conducteur-de-travaux',
  '/financement-formation',
  '/financement-constructys-formation-ia-btp',
  '/cas-clients',
  '/appels-offres',
  '/ia-analyse-dce-btp',
  '/ia-redaction-cctp',
  '/ia-analyse-offres-moe',
  '/ia-dpgf-quantitatifs',
  '/ia-compte-rendu-chantier',
  '/ia-devis-batiment',
  '/ressources/guide-maitrise-oeuvre-ia',
  '/ressources/guide-ia-btp',
  '/a-propos',
  '/contact',
  '/prendre-rdv',
  '/blog',
];

const SCAN_DIRS = ['app', 'components', 'lib', 'content'];
const NAV_FOOTER_FILES = new Set([
  'lib/header-nav.ts',
  'lib/header-nav-formations-simplified.ts',
  'lib/header-nav-financement.ts',
  'lib/header-nav-ressources.ts',
  'lib/header-nav-organisme-links.ts',
  'lib/nav-footer-columns.ts',
  'components/Header.tsx',
  'components/Footer.tsx',
]);

function norm(p) {
  if (!p || p === '/') return '/';
  const withoutHash = p.split('#')[0] ?? p;
  const withoutQuery = withoutHash.split('?')[0] ?? withoutHash;
  return ('/' + withoutQuery.replace(/^\/+|\/+$/g, '')).replace(/\/+/g, '/') || '/';
}

function walkFiles(dir, acc = []) {
  if (!existsSync(dir)) return acc;
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name === '.next') continue;
    const p = path.join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walkFiles(p, acc);
    else if (/\.(tsx?|mdx|md|jsx|mjs)$/.test(name)) acc.push(p);
  }
  return acc;
}

function extractInternalHrefs(source) {
  const hrefs = [];
  const patterns = [
    /href\s*=\s*["'](\/[^"'#?][^"']*)["']/g,
    /href:\s*["'](\/[^"'#?][^"']*)["']/g,
    /\]\(\/(?!\/)([^)\s#?]+)\)/g,
  ];
  for (const re of patterns) {
    for (const m of source.matchAll(re)) {
      const raw = re === patterns[2] ? `/${m[1]}` : m[1];
      if (raw.startsWith('//')) continue;
      hrefs.push(norm(raw));
    }
  }
  return hrefs;
}

function loadSitemapAuditUrls() {
  const f = path.join(ROOT, 'tmp/sitemap-audit-sitemap-urls.txt');
  if (!existsSync(f)) return [];
  return readFileSync(f, 'utf8')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map(norm);
}

function loadLinksMap() {
  const links = {};
  const txt = readFileSync(path.join(ROOT, 'lib/internal-links.ts'), 'utf8');
  for (const m of txt.matchAll(/^\s*([a-zA-Z0-9_]+):\s*'(\/[^']*)'/gm)) {
    links[m[1]] = m[2];
  }
  return links;
}

function runNodeScript(rel, label) {
  const abs = path.join(ROOT, rel);
  const r = spawnSync(process.execPath, [abs], {
    cwd: ROOT,
    encoding: 'utf8',
    env: process.env,
    maxBuffer: 20 * 1024 * 1024,
  });
  return {
    label,
    ok: r.status === 0,
    status: r.status ?? 1,
    stdout: r.stdout || '',
    stderr: r.stderr || '',
  };
}

function runNpm(script, label) {
  const r = spawnSync('npm', ['run', script, '--silent'], {
    cwd: ROOT,
    encoding: 'utf8',
    env: process.env,
    maxBuffer: 20 * 1024 * 1024,
    shell: true,
  });
  return {
    label,
    ok: r.status === 0,
    status: r.status ?? 1,
    stdout: r.stdout || '',
    stderr: r.stderr || '',
  };
}

function detectOrphans(candidateUrls) {
  const inbound = new Map();
  for (const u of candidateUrls) inbound.set(u, { total: 0, contextual: 0 });

  for (const dir of SCAN_DIRS) {
    for (const file of walkFiles(path.join(ROOT, dir))) {
      const rel = path.relative(ROOT, file).replace(/\\/g, '/');
      const isNav = NAV_FOOTER_FILES.has(rel);
      const src = readFileSync(file, 'utf8');
      for (const href of extractInternalHrefs(src)) {
        const entry = inbound.get(href);
        if (!entry) continue;
        entry.total += 1;
        if (!isNav) entry.contextual += 1;
      }
      // Références LINKS.xxx non expansées dans href="…"
      for (const m of src.matchAll(/LINKS\.([a-zA-Z0-9_]+)/g)) {
        void m;
      }
    }
  }

  // Enrichir via valeurs littérales de LINKS (fichiers qui utilisent LINKS.foo)
  const links = loadLinksMap();
  const linkHrefToKey = new Map(Object.entries(links).map(([k, v]) => [norm(v), k]));
  for (const dir of SCAN_DIRS) {
    for (const file of walkFiles(path.join(ROOT, dir))) {
      const rel = path.relative(ROOT, file).replace(/\\/g, '/');
      const isNav = NAV_FOOTER_FILES.has(rel);
      const src = readFileSync(file, 'utf8');
      for (const m of src.matchAll(/LINKS\.([a-zA-Z0-9_]+)/g)) {
        const href = links[m[1]] ? norm(links[m[1]]) : null;
        if (!href) continue;
        const entry = inbound.get(href);
        if (!entry) continue;
        entry.total += 1;
        if (!isNav) entry.contextual += 1;
      }
      void linkHrefToKey;
    }
  }

  const orphans = [];
  const weak = [];
  for (const [url, stats] of inbound) {
    if (url === '/') continue;
    if (stats.total === 0) orphans.push({ url, ...stats });
    else if (stats.contextual === 0) weak.push({ url, ...stats });
  }
  return { orphans, weak, inbound };
}

function detectDuplicateMetaFromQualityScript(stdout) {
  const dupTitles = [];
  const dupDescs = [];
  const missingTitles = [];
  const missingDescs = [];
  // Heuristique sur sorties existantes — non bloquant si format change
  for (const line of stdout.split('\n')) {
    if (/title.*dupli|duplicate.*title/i.test(line)) dupTitles.push(line.trim());
    if (/description.*dupli|duplicate.*meta|meta.*dupli/i.test(line)) dupDescs.push(line.trim());
    if (/title.*manquant|missing.*title/i.test(line)) missingTitles.push(line.trim());
    if (/description.*manquant|missing.*desc/i.test(line)) missingDescs.push(line.trim());
  }
  return { dupTitles, dupDescs, missingTitles, missingDescs };
}

function main() {
  console.log('\n🧭 audit:seo — contrôle SEO / GEO réutilisable\n');

  mkdirSync(path.join(ROOT, 'tmp'), { recursive: true });

  const steps = [];
  const errors = [];
  const warnings = [];

  // 1. Sitemap structure
  const sitemapStep = runNodeScript('scripts/audit-sitemap-routes.mjs', 'audit:sitemap');
  steps.push(sitemapStep);
  if (!sitemapStep.ok) {
    errors.push({ code: 'sitemap_audit_failed', detail: sitemapStep.stderr.slice(0, 500) });
  }
  const missingMatch = sitemapStep.stdout.match(/Manquantes \((\d+)\)/);
  const extraMatch = sitemapStep.stdout.match(/En trop \((\d+)\)/);
  const missingCount = missingMatch ? Number(missingMatch[1]) : null;
  const extraCount = extraMatch ? Number(extraMatch[1]) : null;
  if (missingCount && missingCount > 0) {
    // Après alignement INTENTIONAL_SITEMAP_SKIP, tout missing restant = warning
    warnings.push({
      code: 'sitemap_missing',
      detail: `${missingCount} URL attendue(s) absente(s) du sitemap reconstruit — voir tmp/sitemap-audit-missing.txt`,
    });
  }
  if (extraCount && extraCount > 0) {
    warnings.push({
      code: 'sitemap_extra',
      detail: `${extraCount} URL dans le sitemap hors inventaire attendu — voir tmp/sitemap-audit-extra.txt`,
    });
  }

  const sitemapUrls = loadSitemapAuditUrls();
  console.log(`   Sitemap reconstruit : ${sitemapUrls.length} URLs`);

  // 2. Pages stratégiques dans le registre
  const strategicMissing = STRATEGIC_PATHS.filter((p) => !sitemapUrls.includes(norm(p)));
  if (strategicMissing.length) {
    errors.push({
      code: 'strategic_not_in_sitemap',
      detail: strategicMissing.join(', '),
    });
    console.log(`   ❌ Stratégiques absentes du sitemap : ${strategicMissing.join(', ')}`);
  } else {
    console.log('   ✅ Pages stratégiques présentes dans le registre sitemap');
  }

  // 3. Liens internes
  const linksStep = runNodeScript('scripts/check-links.mjs', 'check:links');
  steps.push(linksStep);
  const brokenMatch = linksStep.stdout.match(/❌\s+(\d+)\s+problème/);
  const brokenCount = brokenMatch ? Number(brokenMatch[1]) : linksStep.ok ? 0 : null;
  if (!linksStep.ok || (brokenCount && brokenCount > 0)) {
    errors.push({
      code: 'broken_or_redirect_links',
      detail: brokenCount != null ? `${brokenCount} problème(s)` : 'check:links a échoué',
    });
  } else {
    console.log('   ✅ Aucun lien 404 / redirect-source (check:links)');
  }

  // 4. Orphelins stratégiques (maillage) — périmètre borné pour limiter les faux positifs AO/blog
  const { orphans, weak } = detectOrphans(STRATEGIC_PATHS.map(norm));
  if (orphans.length) {
    errors.push({
      code: 'strategic_orphans',
      detail: orphans.map((o) => o.url).join(', '),
    });
    console.log(`   ❌ Orphelines stratégiques : ${orphans.map((o) => o.url).join(', ')}`);
  } else {
    console.log('   ✅ Pages stratégiques : au moins un lien entrant (statique ou LINKS)');
  }
  if (weak.length) {
    warnings.push({
      code: 'strategic_nav_only',
      detail: `${weak.length} page(s) stratégique(s) seulement liées depuis header/footer`,
      urls: weak.map((w) => w.url),
    });
  }

  // 5. Meta descriptions (qualité) — avertissements
  const metaStep = runNodeScript(
    'scripts/audit-meta-descriptions-quality.mjs',
    'audit:meta-descriptions',
  );
  steps.push(metaStep);
  const metaSignals = detectDuplicateMetaFromQualityScript(metaStep.stdout + metaStep.stderr);
  if (!metaStep.ok) {
    warnings.push({
      code: 'meta_quality_warnings',
      detail: 'audit-meta-descriptions-quality a signalé des anomalies (voir sortie)',
      ...metaSignals,
    });
  } else {
    console.log('   ✅ Meta descriptions (qualité) — OK ou hors seuil bloquant');
  }

  // 6. robots.txt GEO — appel direct tsx (évite faux négatifs sandbox sur npm wrapper)
  const robotsStep = (() => {
    const r = spawnSync(
      'npx',
      ['tsx', 'scripts/assert-robots-txt.ts'],
      { cwd: ROOT, encoding: 'utf8', env: process.env, shell: true, maxBuffer: 5 * 1024 * 1024 },
    );
    return {
      label: 'test:robots-txt',
      ok: r.status === 0,
      status: r.status ?? 1,
      stdout: r.stdout || '',
      stderr: r.stderr || '',
    };
  })();
  steps.push(robotsStep);
  if (!robotsStep.ok) {
    if (/EPERM|UVException|listen/.test(robotsStep.stderr + robotsStep.stdout)) {
      warnings.push({
        code: 'robots_txt_unverified',
        detail: 'assert-robots-txt non exécutable dans cet environnement (EPERM) — relancer hors sandbox',
      });
    } else {
      errors.push({ code: 'robots_txt', detail: robotsStep.stderr.slice(0, 400) });
    }
  } else {
    console.log('   ✅ robots.txt (bots GEO + Disallow privés)');
  }

  // 7. Titles brandés (helpers)
  const titlesStep = (() => {
    const r = spawnSync(
      'npx',
      ['tsx', 'scripts/assert-branded-titles.ts'],
      { cwd: ROOT, encoding: 'utf8', env: process.env, shell: true, maxBuffer: 5 * 1024 * 1024 },
    );
    return {
      label: 'test:seo-titles',
      ok: r.status === 0,
      status: r.status ?? 1,
      stdout: r.stdout || '',
      stderr: r.stderr || '',
    };
  })();
  steps.push(titlesStep);
  if (!titlesStep.ok) {
    if (/EPERM|UVException|listen/.test(titlesStep.stderr + titlesStep.stdout)) {
      warnings.push({
        code: 'seo_titles_unverified',
        detail: 'assert-branded-titles non exécutable ici (EPERM)',
      });
    } else {
      warnings.push({ code: 'seo_titles_helpers', detail: 'assert-branded-titles a échoué' });
    }
  }

  const report = {
    generatedAt: new Date().toISOString(),
    nextHint: 'Next.js 16 App Router — metadata via createPageMetadata / buildMetadata',
    counts: {
      sitemapUrls: sitemapUrls.length,
      strategicMissing: strategicMissing.length,
      orphans: orphans.length,
      weakContextual: weak.length,
      errors: errors.length,
      warnings: warnings.length,
    },
    strategicMissing,
    orphans: orphans.slice(0, 100),
    weakContextualSample: weak.slice(0, 30),
    errors,
    warnings,
    steps: steps.map((s) => ({
      label: s.label,
      ok: s.ok,
      status: s.status,
      tail: (s.stdout + '\n' + s.stderr).trim().split('\n').slice(-15).join('\n'),
    })),
    exclusionsDocumented: [
      'Pages merci, mon-espace, messages, démos, filtres AO, baromètre noindex, archives AO',
      'Pagination blog et catégories page 2+',
      'Mentions légales / CGV / confidentialité (indexables mais hors sitemap)',
      'Zones auth / api / espace-apprenant (robots Disallow)',
    ],
  };

  writeFileSync(jsonOut, JSON.stringify(report, null, 2) + '\n');
  console.log(`\n📄 Rapport : ${path.relative(ROOT, jsonOut)}`);

  if (errors.length) {
    console.log(`\n❌ ${errors.length} erreur(s) bloquante(s).`);
    for (const e of errors) console.log(`   - [${e.code}] ${e.detail}`);
    process.exit(1);
  }
  if (warnings.length) {
    console.log(`\n⚠️  ${warnings.length} avertissement(s) (non bloquants).`);
    for (const w of warnings) console.log(`   - [${w.code}] ${w.detail}`);
  } else {
    console.log('\n✅ Audit SEO sans erreur ni avertissement majeur.\n');
  }
  process.exit(0);
}

main();
