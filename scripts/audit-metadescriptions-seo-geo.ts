/**
 * Audit exhaustif meta descriptions — SEO + GEO (heuristiques internes).
 * Usage : npx tsx scripts/audit-metadescriptions-seo-geo.ts
 * Sorties : docs/audit-metadescriptions-seo-geo.{md,csv,html}
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import sitemap from '../app/sitemap';
import { getAllArticles, type BlogArticle } from '../lib/blog';
import { TUTOS } from '../lib/tutos';
import { getPublishedFormations } from '../lib/formation-catalogue-visibility';
import { formationHref } from '../data/formations';
import { getFormationCatalogueSeo } from '../lib/formation-catalogue-seo';
import { getFormateurProfileStaticSlugs } from '../lib/formateurs/get-formateurs';
import { formateurPublicProfilePath } from '../lib/formateurs/formateur-profile-href';
import {
  LAURE_OLIVIE_METADATA,
  LAURE_OLIVIE_SLUG,
} from '../lib/formateurs/laure-olivie/laure-olivie-content';
import {
  MARC_DELCOURT_METADATA,
  MARC_DELCOURT_SLUG,
} from '../lib/formateurs/marc-delcourt/marc-delcourt-content';
import {
  MANUEL_GOMEZ_METADATA,
  MANUEL_GOMEZ_SLUG,
} from '../lib/formateurs/manuel-gomez/manuel-gomez-content';
import {
  RETOURS_FORMATIONS_HUB_SEO,
  RETOURS_FORMATIONS_HUB_PATH,
  getPublishedRetoursFormations,
} from '../lib/retours-formations';
import { enrichPageDescription, clampMetaDescription } from '../lib/meta-description';
import { SITE_CONFIG } from '../lib/seo';
import { getBlogIndexMetadata, getBlogCategoryMetadata } from '../lib/blog-metadata';
import { BLOG_CATEGORIES, type BlogCategoryId } from '../lib/blog';
import { BLOG_CATEGORY_PATH_SLUGS } from '../lib/blog-index-urls';
import { CAS_CLIENTS, CAS_CLIENTS_HUB, casClientPath } from '../lib/cas-clients';
import { getHubFormateurProfileBySlug } from '../lib/formateurs/get-formateurs';
import { DEPARTEMENT_PAGES } from '../lib/departement-pages';
import { SERVICE_AREAS } from '../lib/service-areas';
import { buildDeptMetaDescription } from '../lib/meta-description';
import {
  PARCOURS_CATALOGUE_2027,
  computeParcours,
  getParcoursBySlug,
} from '../data/catalogue-2027';
import {
  PARCOURS_METIERS_HUB_SEO,
  parcoursMetierPageDescription,
} from '../lib/catalogue-2027/parcours-seo-metadata';
import { parcoursHref } from '../lib/catalogue-2027/parcours-href';
import { GUIDES } from '../lib/site-config';
import { guideResourceMetaDescription } from '../lib/guide-resource-metadata';
import type { SiteGuideId } from '../lib/site-config';
import { BUREAU_ETUDES_SEO } from '../lib/formation-ia-bureau-etudes-btp-landing';
import { FORMATION_IA_ELECTRICIEN_BTP_META_DESCRIPTION } from '../lib/formation-ia-electricien-btp-seo';
import { FORMATION_IA_CHEF_CHANTIER_TP_SEO } from '../lib/formation-ia-chef-chantier-tp-landing';
import { FORMATION_IA_PME_BTP_META_DESCRIPTION } from '../lib/formation-ia-dirigeant-pme-btp-config';
import { ETUDES_PRIX_SEO } from '../lib/formation-ia-etudes-prix-chiffrage-btp-content';
import { METREUR_ECONOMISTE_SEO } from '../lib/formation-ia-metreur-economiste-construction-landing';
import {
  FORMATION_IA_MARCHE_PUBLIC_ETANCHEITE,
  FORMATION_IA_MARCHE_PUBLIC_TRAVAUX,
} from '../lib/formation-ia-marche-public-config';
import { SKILLS_CHATGPT_BTP_META } from '../lib/skills-chatgpt-btp-content';
import { SKILLS_CLAUDE_BTP_META } from '../lib/skills-claude-btp-content';
import { TUTO_SKILL_PIC_META, TUTO_SKILL_PIC_PATH } from '../lib/tuto-skill-pic-content';
import { buildMdxBlogMetadata } from '../lib/blog-mdx';
import { LINKS } from '../lib/internal-links';
import { readdirSync, statSync } from 'node:fs';
import {
  buildAoAvisMetaDescription,
  buildAoListeMetaDescription,
} from '../lib/ao/avis-metadata';

const ROOT = process.cwd();
const BASE = (SITE_CONFIG.url || 'https://www.laureolivie.fr').replace(/\/$/, '');

const PRIORITY_URLS = new Set([
  '/',
  '/formation-ia-btp',
  '/formations',
  '/formation-chatgpt-btp',
  '/formations/maitriser-claude-ai-btp',
  '/formations/parcours/conducteur-de-travaux',
  '/formations/ia-appels-offre-btp',
  '/formations/ia-maitrise-oeuvre',
  '/formations/ia-assistance-maitrise-ouvrage',
  '/financement-formation',
  '/financement-constructys-formation-ia-btp',
  '/ressources',
  '/retours-formations',
]);

const FORBIDDEN = ['GERESO', 'ARFBABOF', 'FSE+', 'Mon Compte Formation', 'Lefebvre Dalloz', 'financement garanti', '100 % finançable'];
const GENERIC = [/résultats garantis/i, /meilleure formation/i, /révolutionnez/i];

type RegistryEntry = {
  description: string;
  descriptionFinal: boolean;
  sourceFile: string;
};

type AuditRow = {
  num: number;
  url: string;
  pageType: string;
  keyword: string;
  intent: string;
  descBefore: string;
  lenBefore: number;
  seoBefore: number;
  geoBefore: number;
  anomalies: string;
  descAfter: string;
  lenAfter: number;
  seoAfter: number;
  geoAfter: number;
  priority: string;
  color: 'rouge' | 'bleu' | 'orange' | 'vert';
  status: string;
  sourceFile: string;
};

function normUrl(p: string): string {
  if (!p || p === '/') return '/';
  return ('/' + p.replace(/^\/+|\/+$/g, '')).replace(/\/+/g, '/') || '/';
}

function urlToAppPage(url: string): string | null {
  const segs = normUrl(url).split('/').filter(Boolean);
  const parts = ['app', ...segs, 'page.tsx'];
  const abs = path.join(ROOT, ...parts);
  return existsSync(abs) ? abs : null;
}

function parseStringAt(s: string, i: number): [string | null, number] {
  if (i >= s.length) return [null, i];
  const q = s[i];
  if (!"'\"`".includes(q)) return [null, i];
  i += 1;
  let out = '';
  while (i < s.length) {
    const c = s[i];
    if (q === '`' && c === '$' && s[i + 1] === '{') return [null, i];
    if (c === '\\' && i + 1 < s.length) {
      out += s[i + 1];
      i += 2;
      continue;
    }
    if (c === q) return [out, i + 1];
    out += c;
    i += 1;
  }
  return [null, i];
}

function extractCreateBlock(text: string, startIdx: number): string | null {
  const sub = text.slice(startIdx);
  const m = sub.match(/createPageMetadata\s*\(\s*\{|buildMetadata\s*\(\s*\{/);
  if (!m) return null;
  let i = (m.index ?? 0) + m[0].length - 1;
  let depth = 0;
  const start = i;
  while (i < sub.length) {
    if (sub[i] === '{') depth++;
    else if (sub[i] === '}') {
      depth--;
      if (depth === 0) return sub.slice(start, i + 1);
    }
    i++;
  }
  return null;
}

function resolveConstInText(text: string, name: string): string | null {
  const re = new RegExp(
    `(?:export\\s+)?const\\s+${name}\\s*=\\s*([\\s\\S]*?)(?:\\s+as\\s+const)?\\s*;`,
  );
  const m = text.match(re);
  if (!m) return null;
  const tail = m[1].trim();
  if ((tail.startsWith("'") || tail.startsWith('"') || tail.startsWith('`')) && !tail.includes('${')) {
    const [s] = parseStringAt(tail, 0);
    return s;
  }
  let j = (m.index ?? 0) + m[0].length;
  while (j < text.length && /[\s\n]/.test(text[j])) j++;
  const [s] = parseStringAt(text, j);
  return s;
}

function resolveNivFromPage(text: string): string | null {
  const m = text.match(/getFormationCatalogueSeo\s*\(\s*['"]([^'"]+)['"]\s*\)/);
  return m ? m[1] : null;
}

function resolveRefDescription(pageText: string, refExpr: string): string | null {
  const parts = refExpr.split('.');
  const root = parts[0];
  if (parts.length === 1) {
    const local = resolveConstInText(pageText, root);
    if (local) return local;
  }
  for (const imp of pageText.matchAll(/from\s+['"]@\/([^'"]+)['"]/g)) {
    const f = path.join(ROOT, imp[1].replace(/^@\//, '') + '.ts');
    if (!existsSync(f)) continue;
    const libText = readFileSync(f, 'utf8');
    if (parts.length === 1) {
      const local = resolveConstInText(libText, root);
      if (local) return local;
      continue;
    }
    const lastProp = parts[parts.length - 1];
    const nested = libText.match(
      new RegExp(
        `export const ${root}[\\s\\S]*?${lastProp}:\\s*\\n?\\s*['"\`]([^'"\`]+)['"\`]`,
      ),
    );
    if (nested) return nested[1];
  }
  return null;
}

function parsePageDescription(pageFile: string): RegistryEntry | null {
  const text = readFileSync(pageFile, 'utf8');
  const rel = path.relative(ROOT, pageFile);
  const idx = text.search(/createPageMetadata|buildMetadata/);
  if (idx === -1) return null;
  const block = extractCreateBlock(text, idx);
  if (!block) return null;

  let descriptionFinal = false;
  const df = block.match(/descriptionFinal\s*:\s*(true|false)/);
  if (df) descriptionFinal = df[1] === 'true';

  const dm = block.match(
    /\bdescription\s*:\s*([\s\S]*?),\s*(?:descriptionFinal|path|title|keywords|openGraph|appendAuthorSuffix|image|robots|titleAbsolute|openGraphTitle)/,
  );
  if (!dm) return null;
  let expr = dm[1].trim();
  const metaDescAlias = text.match(/const\s+META_DESCRIPTION\s*=\s*([A-Z_][\w.]+)/);
  if (expr === 'META_DESCRIPTION' && metaDescAlias) {
    expr = metaDescAlias[1];
  }

  let raw: string | null = null;
  if (expr.startsWith('withOgDescriptionSuffix')) {
    const p = block.indexOf('(', block.indexOf('withOgDescriptionSuffix')) + 1;
    let k = p;
    while (k < block.length && /[\s\n]/.test(block[k])) k++;
    [raw] = parseStringAt(block, k);
  } else if (/^[A-Z_][\w.]*$/.test(expr)) {
    const [root, ...rest] = expr.split('.');
    if (root === 'CATALOGUE_SEO' && rest.join('.') === 'metaDescription') {
      const niv = resolveNivFromPage(text);
      if (niv) {
        raw = getFormationCatalogueSeo(niv as never).metaDescription;
      }
    } else {
      raw = resolveRefDescription(text, expr);
      if (!raw) {
        raw = resolveConstInText(text, root);
      }
      if (!raw) {
        for (const imp of text.matchAll(/from\s+['"]@\/([^'"]+)['"]/g)) {
          const libPath = path.join(ROOT, 'lib', imp[1].replace(/^lib\//, '') + '.ts');
          const alt = path.join(ROOT, imp[1].replace(/^@\//, '') + '.ts');
          const f = existsSync(libPath) ? libPath : existsSync(alt) ? alt : null;
          if (f) raw = resolveConstInText(readFileSync(f, 'utf8'), root);
          if (raw) break;
          if (f && rest.length) {
            const libText = readFileSync(f, 'utf8');
            const obj = resolveConstInText(libText, root);
            if (obj && rest[0] === 'seo' && rest[1] === 'description') {
              const nested = libText.match(new RegExp(`${root}[\\s\\S]*?seo:\\s*\\{[\\s\\S]*?description:\\s*['"\`]([^'"\`]+)['"\`]`));
              if (nested) raw = nested[1];
            }
          }
        }
      }
      if (!raw && root.endsWith('_SEO')) {
        const libGuess = text.match(new RegExp(`from\\s+['"]@/lib/([^'"]+)['"]`));
        if (libGuess) {
          const f = path.join(ROOT, 'lib', libGuess[1] + '.ts');
          if (existsSync(f)) {
            const desc = readFileSync(f, 'utf8').match(
              new RegExp(`${root}[\\s\\S]*?description:\\s*\\n?\\s*['"\`]([^'"\`]+)['"\`]`),
            );
            if (desc) raw = desc[1];
          }
        }
      }
    }
  } else {
    const [s] = parseStringAt(expr, 0);
    raw = s;
  }

  if (!raw) return null;

  let description = raw.trim();
  if (!descriptionFinal) description = enrichPageDescription(description);

  return { description, descriptionFinal, sourceFile: rel };
}

function metadataDescription(md: { description?: unknown }): string {
  return typeof md.description === 'string' ? md.description.trim() : '';
}

function parsePageFile(pageFile: string, url: string): RegistryEntry | null {
  const text = readFileSync(pageFile, 'utf8');
  const rel = path.relative(ROOT, pageFile);

  if (text.includes('formationIaPmeBtpMetadata')) {
    return {
      description: FORMATION_IA_PME_BTP_META_DESCRIPTION,
      descriptionFinal: true,
      sourceFile: 'lib/formation-ia-dirigeant-pme-btp-config.ts',
    };
  }

  const mdxSlug = text.match(/const\s+ARTICLE_SLUG\s*=\s*['"]([^'"]+)['"]/)?.[1];
  if (mdxSlug && text.includes('buildMdxBlogMetadata')) {
    const linksArg = text.match(
      /buildMdxBlogMetadata\s*\(\s*ARTICLE_SLUG\s*,\s*(LINKS\.\w+)\s*\)/,
    )?.[1];
    let pathOverride: string | undefined;
    if (linksArg) {
      const key = linksArg.replace('LINKS.', '');
      pathOverride = (LINKS as Record<string, string>)[key];
    }
    const md = pathOverride
      ? buildMdxBlogMetadata(mdxSlug, pathOverride)
      : buildMdxBlogMetadata(mdxSlug);
    const d = md ? metadataDescription(md) : '';
    if (d) {
      return { description: d, descriptionFinal: true, sourceFile: 'lib/blog-mdx.ts' };
    }
  }

  const blogIdx = text.match(/getBlogIndexMetadata\s*\(\s*['"]([^'"]+)['"]\s*,\s*(\d+)/);
  if (blogIdx) {
    const d = metadataDescription(getBlogIndexMetadata(blogIdx[1], Number(blogIdx[2])));
    if (d) return { description: d, descriptionFinal: true, sourceFile: 'lib/blog-metadata.ts' };
  }

  const blogCat = text.match(
    /getBlogCategoryMetadata\s*\(\s*['"]([^'"]+)['"]\s*,\s*(\d+)\s*,\s*[^,]+,\s*['"]([^'"]+)['"]\s*\)/,
  );
  if (blogCat) {
    const catId = blogCat[3] as BlogCategoryId;
    const label = BLOG_CATEGORIES[catId] ?? catId;
    const d = metadataDescription(getBlogCategoryMetadata(blogCat[1], Number(blogCat[2]), label, catId));
    if (d) return { description: d, descriptionFinal: true, sourceFile: 'lib/blog-metadata.ts' };
  }

  const metierM = text.match(/formationIaMetierBtpMetadata\s*\(\s*([A-Z_][\w]+)\s*\)/);
  if (metierM) {
    const cfgName = metierM[1];
    const cfgFile = path.join(ROOT, 'lib/formation-ia-metier-btp-config.ts');
  const eightFile = path.join(ROOT, 'lib/formation-ia-metier-eight-rich.ts');
    for (const f of [cfgFile, eightFile]) {
      if (!existsSync(f)) continue;
      const lib = readFileSync(f, 'utf8');
      const block = lib.match(new RegExp(`export const ${cfgName}[\\s\\S]*?metaDescription:\\s*\\n?\\s*['"\`]([^'"\`]+)['"\`]`));
      if (block) {
        return {
          description: block[1],
          descriptionFinal: true,
          sourceFile: path.relative(ROOT, f),
        };
      }
    }
  }

  const metierInline = text.match(/createMetierBtpPageMetadata\s*\(\s*[^,]+,\s*\{([\s\S]*?)\}\s*\)/);
  if (metierInline) {
    const descLiteral = metierInline[1].match(/description:\s*['"]([^'"]+)['"]/);
    if (descLiteral) {
      return {
        description: descLiteral[1],
        descriptionFinal: metierInline[1].includes('descriptionFinal: true'),
        sourceFile: rel,
      };
    }
    const descRef = metierInline[1].match(/\bdescription:\s*([A-Z_][\w.]+)/);
    if (descRef) {
      const [root, ...rest] = descRef[1].split('.');
      for (const imp of text.matchAll(/from\s+['"]@\/([^'"]+)['"]/g)) {
        const f = path.join(ROOT, imp[1].replace(/^@\//, '') + '.ts');
        if (!existsSync(f)) continue;
        const libText = readFileSync(f, 'utf8');
        if (rest.length === 0) {
          const raw = resolveConstInText(libText, root);
          if (raw) {
            return {
              description: raw,
              descriptionFinal: metierInline[1].includes('descriptionFinal: true'),
              sourceFile: path.relative(ROOT, f),
            };
          }
        }
        const nested = libText.match(
          new RegExp(
            `export const ${root}[\\s\\S]*?description:\\s*\\n?\\s*['"\`]([^'"\`]+)['"\`]`,
          ),
        );
        if (nested) {
          return {
            description: nested[1],
            descriptionFinal: metierInline[1].includes('descriptionFinal: true'),
            sourceFile: path.relative(ROOT, f),
          };
        }
      }
    }
  }

  const guideMeta = text.match(/buildGuideResourceMetadata\s*\(\s*['"]([^'"]+)['"]\s*\)/);
  if (guideMeta) {
    const d = guideResourceMetaDescription(guideMeta[1] as SiteGuideId);
    return { description: d, descriptionFinal: true, sourceFile: 'lib/guide-resource-metadata.ts' };
  }

  if (text.includes('getHubFormateurProfileBySlug') && url.startsWith('/formateurs/')) {
    const slug = url.split('/').pop()!;
    const f = getHubFormateurProfileBySlug(slug);
    if (f) {
      const description = clampMetaDescription(
        `${f.prenom} ${f.nom}, formateur IA BTP chez Laure Olivié : ${f.intitule}. ChatGPT et Claude en présentiel Île-de-France, organisme Qualiopi.`,
      );
      return { description, descriptionFinal: true, sourceFile: rel };
    }
  }

  return parsePageDescription(pageFile);
}

function scanLandingConfigs(m: Map<string, RegistryEntry>) {
  for (const name of readdirSync(path.join(ROOT, 'lib'))) {
    if (!name.endsWith('.ts') || !name.includes('landing')) continue;
    const full = path.join(ROOT, 'lib', name);
    const t = readFileSync(full, 'utf8');
    const pathM = t.match(/(?:export const \w+_PATH|path:)\s*=\s*['"]([^'"]+)['"]/);
    const descM = t.match(/seo:\s*\{[\s\S]*?description:\s*\n?\s*['"]([^'"]+)['"]/);
    if (pathM?.[1] && descM?.[1]) {
      m.set(normUrl(pathM[1]), {
        description: descM[1],
        descriptionFinal: true,
        sourceFile: `lib/${name}`,
      });
    }
  }
}

function walkAppPages(dir: string, parts: string[] = []): Map<string, string> {
  const out = new Map<string, string>();
  for (const name of readdirSync(dir)) {
    const abs = path.join(dir, name);
    const st = statSync(abs);
    if (st.isDirectory()) {
      if (name.startsWith('(') && name.endsWith(')')) {
        const sub = walkAppPages(abs, parts);
        for (const [u, f] of sub) out.set(u, f);
        continue;
      }
      if (['api', 'admin', 'espace-apprenant', 'auth', 'acces-admin'].includes(name)) continue;
      const sub = walkAppPages(abs, [...parts, name]);
      for (const [u, f] of sub) out.set(u, f);
      continue;
    }
    if (name === 'page.tsx' || name === 'page.ts') {
      const url = parts.length === 0 ? '/' : '/' + parts.join('/');
      out.set(normUrl(url), abs);
    }
  }
  return out;
}

function buildRegistry(): Map<string, RegistryEntry> {
  const m = new Map<string, RegistryEntry>();

  for (const f of getPublishedFormations()) {
    const seo = getFormationCatalogueSeo(f.code);
    m.set(normUrl(formationHref(f)), {
      description: seo.metaDescription,
      descriptionFinal: true,
      sourceFile: 'lib/formation-catalogue-seo.ts',
    });
  }

  for (const a of getAllArticles()) {
    const desc = (a as BlogArticle).description?.trim() ?? '';
    if (desc) {
      m.set(normUrl(`/blog/${a.slug}`), {
        description: desc,
        descriptionFinal: true,
        sourceFile: 'content/generated (blog)',
      });
    }
  }

  for (const t of TUTOS) {
    m.set(normUrl(`/ressources/${t.slug}`), {
      description: t.metaDescription,
      descriptionFinal: true,
      sourceFile: `lib/tutos/${t.slug}.ts`,
    });
  }

  const formateurMeta: Record<string, { title: string; description: string }> = {
    [LAURE_OLIVIE_SLUG]: LAURE_OLIVIE_METADATA,
    [MARC_DELCOURT_SLUG]: MARC_DELCOURT_METADATA,
    [MANUEL_GOMEZ_SLUG]: MANUEL_GOMEZ_METADATA,
  };
  for (const slug of getFormateurProfileStaticSlugs()) {
    const meta = formateurMeta[slug];
    if (meta?.description) {
      m.set(normUrl(formateurPublicProfilePath(slug)), {
        description: meta.description,
        descriptionFinal: true,
        sourceFile: 'lib/formateurs/*-content.ts',
      });
      continue;
    }
    const f = getHubFormateurProfileBySlug(slug);
    if (f) {
      const description =
        slug === 'christophe-d'
          ? 'Christophe D., ingénieur et formateur IA BTP spécialisé en appels d’offres, conformité documentaire, automatisation n8n et agents IA.'
          : clampMetaDescription(
              `${f.prenom} ${f.nom}, formateur IA BTP chez Laure Olivié : ${f.intitule}. ChatGPT et Claude en présentiel Île-de-France, organisme Qualiopi.`,
            );
      m.set(normUrl(formateurPublicProfilePath(slug)), {
        description,
        descriptionFinal: true,
        sourceFile: 'lib/formateurs/get-formateurs.ts',
      });
    }
  }

  for (const d of DEPARTEMENT_PAGES) {
    const description =
      d.metaDescription ??
      buildDeptMetaDescription(d.nom, d.code, d.villes.slice(0, 3).join(', '));
    m.set(normUrl(d.path), {
      description,
      descriptionFinal: true,
      sourceFile: `lib/departement-pages/${d.slug}.ts`,
    });
  }

  m.set('/parcours-metiers', {
    description: PARCOURS_METIERS_HUB_SEO.description,
    descriptionFinal: true,
    sourceFile: 'lib/catalogue-2027/parcours-seo-metadata.ts',
  });

  for (const p of PARCOURS_CATALOGUE_2027) {
    const parcours = getParcoursBySlug(p.slug);
    if (!parcours) continue;
    const computed = computeParcours(parcours);
    m.set(normUrl(parcoursHref(parcours.id)), {
      description: parcoursMetierPageDescription(computed),
      descriptionFinal: true,
      sourceFile: 'lib/catalogue-2027/parcours-seo-metadata.ts',
    });
  }

  m.set(normUrl(RETOURS_FORMATIONS_HUB_PATH), {
    description: RETOURS_FORMATIONS_HUB_SEO.description,
    descriptionFinal: true,
    sourceFile: 'lib/retours-formations.ts',
  });

  for (const r of getPublishedRetoursFormations()) {
    const md = r.metadata as { description?: string };
    const d = typeof md?.description === 'string' ? md.description : r.description;
    m.set(normUrl(r.href), {
      description: d,
      descriptionFinal: true,
      sourceFile: 'lib/retours-formations.ts',
    });
  }

  const blogDesc = metadataDescription(getBlogIndexMetadata('/blog', 1));
  if (blogDesc) {
    m.set('/blog', { description: blogDesc, descriptionFinal: true, sourceFile: 'lib/blog-metadata.ts' });
  }

  for (const id of Object.keys(BLOG_CATEGORIES) as BlogCategoryId[]) {
    const pathSlug = BLOG_CATEGORY_PATH_SLUGS[id];
    const label = BLOG_CATEGORIES[id]?.label ?? id;
    const p = `/blog/categorie/${pathSlug}`;
    const d = metadataDescription(getBlogCategoryMetadata(p, 1, label, id));
    if (d) m.set(normUrl(p), { description: d, descriptionFinal: true, sourceFile: 'lib/blog-metadata.ts' });
  }

  m.set(normUrl('/cas-clients'), {
    description: CAS_CLIENTS_HUB.metaDescription,
    descriptionFinal: true,
    sourceFile: 'lib/cas-clients.ts',
  });
  for (const fiche of CAS_CLIENTS) {
    m.set(normUrl(casClientPath(fiche.slug)), {
      description: fiche.metaDescription,
      descriptionFinal: true,
      sourceFile: 'lib/cas-clients.ts',
    });
  }

  m.set(normUrl('/formation-ia-bureau-etudes-btp'), {
    description: BUREAU_ETUDES_SEO.description,
    descriptionFinal: true,
    sourceFile: 'lib/formation-ia-bureau-etudes-btp-landing.ts',
  });

  m.set(normUrl(LINKS.formationIaDirigeantPmeBtp), {
    description: FORMATION_IA_PME_BTP_META_DESCRIPTION,
    descriptionFinal: true,
    sourceFile: 'lib/formation-ia-dirigeant-pme-btp-config.ts',
  });
  m.set(normUrl('/formation-ia-chef-chantier-tp'), {
    description: FORMATION_IA_CHEF_CHANTIER_TP_SEO.description,
    descriptionFinal: true,
    sourceFile: 'lib/formation-ia-chef-chantier-tp-landing.ts',
  });
  m.set(normUrl('/formations/ia-etudes-prix-chiffrage-btp'), {
    description: ETUDES_PRIX_SEO.description,
    descriptionFinal: true,
    sourceFile: 'lib/formation-ia-etudes-prix-chiffrage-btp-content.ts',
  });
  m.set(normUrl(FORMATION_IA_MARCHE_PUBLIC_TRAVAUX.path), {
    description: FORMATION_IA_MARCHE_PUBLIC_TRAVAUX.metaDescription,
    descriptionFinal: true,
    sourceFile: 'lib/formation-ia-marche-public-config.ts',
  });
  m.set(normUrl(FORMATION_IA_MARCHE_PUBLIC_ETANCHEITE.path), {
    description: FORMATION_IA_MARCHE_PUBLIC_ETANCHEITE.metaDescription,
    descriptionFinal: true,
    sourceFile: 'lib/formation-ia-marche-public-config.ts',
  });
  m.set(normUrl('/formation-ia-metreur-economiste-construction'), {
    description: METREUR_ECONOMISTE_SEO.description,
    descriptionFinal: true,
    sourceFile: 'lib/formation-ia-metreur-economiste-construction-landing.ts',
  });
  m.set(normUrl(LINKS.skillsChatgptBtp), {
    description: SKILLS_CHATGPT_BTP_META.description,
    descriptionFinal: true,
    sourceFile: 'lib/skills-chatgpt-btp-content.ts',
  });
  m.set(normUrl(LINKS.skillsClaudeBtp), {
    description: SKILLS_CLAUDE_BTP_META.description,
    descriptionFinal: true,
    sourceFile: 'lib/skills-claude-btp-content.ts',
  });
  m.set(normUrl(TUTO_SKILL_PIC_PATH), {
    description: TUTO_SKILL_PIC_META.description,
    descriptionFinal: true,
    sourceFile: 'lib/tuto-skill-pic-content.ts',
  });

  for (const [slug, linkKey] of [
    ['creer-skill-chatgpt-claude-btp', 'ressourcesCreerSkillChatgptClaudeBtp'],
    ['formation-ia-intra-entreprise-btp', 'formationIaIntraEntrepriseBtp'],
  ] as const) {
    const p = (LINKS as Record<string, string>)[linkKey];
    const md = buildMdxBlogMetadata(slug, p);
    const d = md ? metadataDescription(md) : '';
    if (d) {
      m.set(normUrl(p), { description: d, descriptionFinal: true, sourceFile: 'lib/blog-mdx.ts' });
    }
  }

  for (const g of Object.values(GUIDES)) {
    const id = g.id as SiteGuideId;
    m.set(normUrl(g.path), {
      description: guideResourceMetaDescription(id),
      descriptionFinal: true,
      sourceFile: 'lib/guide-resource-metadata.ts',
    });
  }

  scanLandingConfigs(m);

  for (const area of Object.values(SERVICE_AREAS)) {
    if (!area.active || !area.path) continue;
    m.set(normUrl(area.path), {
      description: area.seo.metaDescription,
      descriptionFinal: true,
      sourceFile: 'lib/service-areas.ts',
    });
  }

  const metierCfg = readFileSync(path.join(ROOT, 'lib/formation-ia-metier-btp-config.ts'), 'utf8');
  for (const hit of metierCfg.matchAll(
    /export const (FORMATION_IA_METIER_\w+)[\s\S]*?path:\s*['"]([^'"]+)['"][\s\S]*?metaDescription:\s*\n?\s*['"]([^'"]+)['"]/g,
  )) {
    m.set(normUrl(hit[2]), {
      description: hit[3],
      descriptionFinal: true,
      sourceFile: 'lib/formation-ia-metier-btp-config.ts',
    });
  }

  // Électricien : metaDescription = constante dédiée (écrase l’extraction regex ci‑dessus).
  m.set(normUrl('/formation-ia-electricien-btp'), {
    description: FORMATION_IA_ELECTRICIEN_BTP_META_DESCRIPTION,
    descriptionFinal: true,
    sourceFile: 'lib/formation-ia-electricien-btp-seo.ts',
  });

  const eightRich = path.join(ROOT, 'lib/formation-ia-metier-eight-rich.ts');
  if (existsSync(eightRich)) {
    const t = readFileSync(eightRich, 'utf8');
    for (const hit of t.matchAll(
      /path:\s*['"]([^'"]+)['"][\s\S]*?metaDescription:\s*\n?\s*['"]([^'"]+)['"]/g,
    )) {
      m.set(normUrl(hit[1]), {
        description: hit[2],
        descriptionFinal: true,
        sourceFile: 'lib/formation-ia-metier-eight-rich.ts',
      });
    }
  }

  for (const [url, file] of walkAppPages(path.join(ROOT, 'app'))) {
    if (url.includes('[')) continue;
    if (m.has(url)) continue;
    const parsed = parsePageFile(file, url);
    if (parsed) m.set(url, parsed);
  }

  return m;
}

function classifyPageType(url: string): string {
  if (url === '/') return 'Accueil';
  if (url === '/formations' || url.startsWith('/formations/')) return 'Formation';
  if (url.startsWith('/formation-ia') || url.startsWith('/formation-chatgpt') || url.startsWith('/formation-claude')) return 'Landing métier';
  if (url.startsWith('/financement')) return 'Financement';
  if (url.startsWith('/ressources/')) return 'Tutoriel / ressource';
  if (url === '/ressources') return 'Guides';
  if (url.startsWith('/blog/')) return 'Blog';
  if (url.startsWith('/retours-formations')) return 'Retour formation';
  if (url.startsWith('/formateurs/')) return 'Formateur';
  if (url === '/a-propos') return 'À propos';
  if (url === '/contact') return 'Contact';
  if (url.startsWith('/auth') || url.includes('connexion')) return 'Auth / espace privé';
  if (url.startsWith('/appels-offres')) return 'Veille appels d’offres';
  return 'Autre';
}

function guessKeyword(url: string, pageType: string): string {
  const slug = url.split('/').filter(Boolean).pop() ?? 'accueil';
  if (url === '/') return 'formation IA BTP';
  if (pageType === 'Formation') return `formation IA ${slug.replace(/-/g, ' ')}`;
  if (pageType === 'Blog') return slug.replace(/-/g, ' ');
  return slug.replace(/-/g, ' ');
}

function guessIntent(pageType: string): string {
  const map: Record<string, string> = {
    Accueil: 'Découvrir l’organisme et réserver une visio',
    Formation: 'S’inscrire à une session catalogue',
    'Landing métier': 'Comprendre les usages IA métier puis conversion fiche',
    Financement: 'Vérifier éligibilité OPCO / Constructys',
    'Tutoriel / ressource': 'Résoudre une tâche BTP avec l’IA',
    Blog: 'Information / tutoriel',
    'Retour formation': 'Preuve E-E-A-T',
    Formateur: 'Expertise équipe',
    Contact: 'Devis / contact',
    'À propos': 'Confiance / identité',
    'Guides': 'Télécharger ressources',
    Auth: 'Connexion',
    Autre: 'Information',
  };
  return map[pageType] ?? 'Information';
}

function scoreSeo(desc: string, pageType: string, isDupe: boolean, url: string): number {
  let s = 0;
  const len = desc.length;
  if (len >= 140 && len <= 160) s += 2;
  else if (len >= 120 && len <= 165) s += 1;
  if (pageType.includes('Auth') && len >= 70) s += 1;
  const lower = desc.toLowerCase();
  if (/formation ia|chatgpt|claude|btp|qualiopi/.test(lower)) s += 2;
  if (/opco|constructys|visio|devis|présentiel|île-de-france|idf/.test(lower)) s += 1;
  if (!isDupe) s += 2;
  if (!FORBIDDEN.some((w) => desc.includes(w))) s += 1;
  if (/[.!?]$/.test(desc.trim())) s += 1;
  if (GENERIC.some((r) => r.test(desc))) s -= 2;
  if (PRIORITY_URLS.has(normUrl(url))) s += 1;
  return Math.max(0, Math.min(10, s));
}

function scoreGeo(desc: string, pageType: string): number {
  let s = 0;
  const lower = desc.toLowerCase();
  if (/laure olivié|ofc|qualiopi/.test(lower)) s += 2;
  if (/conducteur|maître d'œuvre|moe|amo|dirigeant|pme|btp|cctp|dce|devis|chantier/.test(lower)) s += 2;
  if (/selon éligibilité|sous validation|relecture/.test(lower)) s += 1;
  if (desc.split(' ').length >= 12) s += 2;
  if (!/découvrez nos|leader|innovant|unique au monde/.test(lower)) s += 1;
  if (pageType === 'Tutoriel / ressource' && /méthode|étape|guide|tutoriel/.test(lower)) s += 1;
  if (pageType === 'Auth / espace privé') s += 2;
  return Math.max(0, Math.min(10, s));
}

function detectAnomalies(
  desc: string,
  isDupe: boolean,
  pageType: string,
  url = '',
): string[] {
  const a: string[] = [];
  if (desc.startsWith('(ressource fichier')) return [];
  if (!desc) a.push('absente');
  const len = desc.length;
  if (len > 160) a.push(`longueur ${len} (>160)`);
  if (len < 100 && !pageType.includes('Auth') && pageType !== 'Veille appels d’offres') {
    a.push(`courte ${len}`);
  }
  if (len >= 100 && len < 140 && !pageType.includes('Auth') && pageType !== 'Veille appels d’offres') {
    a.push(`sous 140 car.`);
  }
  if (isDupe) a.push('doublon exact');
  if (!/[.!?]$/.test(desc.trim()) && desc) a.push('ponctuation finale');
  for (const w of FORBIDDEN) if (desc.includes(w)) a.push(`interdit:${w}`);
  // Anti-cannibalisation : requête pilier réservée à /formation-ia-btp (et hub IDF si variante géo).
  const path = normUrl(url);
  if (
    /formation ia pour le btp/i.test(desc) &&
    path !== '/formation-ia-btp' &&
    path !== '/formation-ia-btp-ile-de-france' &&
    !path.startsWith('/blog/ia-pour-le-btp')
  ) {
    a.push('pilier « Formation IA pour le BTP » hors URL propriétaire');
  }
  return a;
}

function proposeDescription(
  before: string,
  anomalies: string[],
  keyword: string,
  pageType: string,
  url: string,
): string {
  if (!before) {
    return clampMetaDescription(
      `${keyword.charAt(0).toUpperCase() + keyword.slice(1)} — formation IA BTP avec Laure Olivié (OFC), organisme Qualiopi. Présentiel Île-de-France.`,
    );
  }
  let after = before;
  if (anomalies.some((x) => x.startsWith('longueur'))) {
    after = clampMetaDescription(before);
  }
  if (anomalies.includes('doublon exact')) {
    const slugHint = normUrl(url).split('/').filter(Boolean).pop()?.replace(/-/g, ' ') ?? keyword;
    after = clampMetaDescription(
      `${before.replace(/\.\s*$/, '')} — ${slugHint}, Laure Olivié (OFC Qualiopi).`,
    );
  }
  if (anomalies.some((x) => x.startsWith('courte')) && pageType.includes('Auth')) {
    after = before;
  }
  if (
    pageType === 'Tutoriel / ressource' ||
    pageType === 'Blog' ||
    url.startsWith('/ia-')
  ) {
    after = after.replace(/, présentiel Île-de-France\.?$/i, '.');
    after = after.replace(/ Présentiel Île-de-France\.?/i, '.');
    after = clampMetaDescription(after);
  }
  return after.replace(/\s+/g, ' ').trim();
}

function colorFrom(anomalies: string[], seo: number, isDupe: boolean): AuditRow['color'] {
  if (!anomalies.length && seo >= 8) return 'vert';
  if (isDupe) return 'bleu';
  if (anomalies.includes('absente') || seo < 5) return 'rouge';
  if (anomalies.length || seo < 8) return 'orange';
  return 'vert';
}

function escapeCsv(s: string): string {
  return `"${s.replace(/"/g, '""')}"`;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function collectUrls(): Promise<string[]> {
  const entries = await sitemap();
  const urls = new Set<string>();
  for (const e of entries) {
    try {
      const u = new URL(e.url);
      urls.add(normUrl(u.pathname));
    } catch {
      /* skip */
    }
  }
  urls.add('/');
  return [...urls].sort();
}

async function main() {
  const registry = buildRegistry();
  const urls = await collectUrls();
  const resolved = new Map<string, RegistryEntry>();

  for (const url of urls) {
    if (/\.(pdf|txt)$/i.test(url)) {
      resolved.set(url, {
        description: '(ressource fichier — pas de meta description HTML)',
        descriptionFinal: true,
        sourceFile: 'public/',
      });
      continue;
    }
    // Fiches avis AO : meta générée au runtime (DB) — template déterministe pour l’audit.
    if (/^\/appels-offres\/avis\//.test(url)) {
      const id = url.split('/').pop() || 'avis';
      const titre = id.replace(/^boamp--|^ted--|^decp--/i, '').replace(/-/g, ' ');
      resolved.set(url, {
        description: buildAoAvisMetaDescription({
          titre: `Avis marché public ${titre}`,
          famille: 'travaux',
          acheteur: null,
          departement: null,
          dateLimite: null,
        }),
        descriptionFinal: true,
        sourceFile: 'lib/ao/avis-metadata.ts (dynamique DB)',
      });
      continue;
    }
    // Hubs/départements AO : generateMetadata dynamique — même helper que le runtime.
    if (/^\/appels-offres\/(travaux|architecture-ingenierie)(\/|$)/.test(url)) {
      const parts = url.split('/').filter(Boolean);
      const famille = parts[1] === 'architecture-ingenierie' ? 'archi_inge' : 'travaux';
      const dept = parts[2]
        ? parts[2]
            .split('-')
            .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
            .join(' ')
        : famille === 'archi_inge'
          ? 'France (CPV 71)'
          : 'France (CPV 45)';
      resolved.set(url, {
        description: buildAoListeMetaDescription({
          count: 0,
          famille,
          scopeLabel: dept,
          maj: null,
        }),
        descriptionFinal: true,
        sourceFile: 'lib/ao/avis-metadata.ts (buildAoListeMetaDescription)',
      });
      continue;
    }
    const reg = registry.get(normUrl(url));
    if (reg) {
      resolved.set(url, reg);
      continue;
    }
    const page = urlToAppPage(url);
    if (page) {
      const parsed = parsePageFile(page, url);
      if (parsed) resolved.set(url, parsed);
    }
  }

  const descIndex = new Map<string, string[]>();
  for (const [url, entry] of resolved) {
    const key = entry.description.toLowerCase().replace(/\s+/g, ' ').trim();
    if (!descIndex.has(key)) descIndex.set(key, []);
    descIndex.get(key)!.push(url);
  }

  const rows: AuditRow[] = [];
  let n = 0;
  for (const url of urls) {
    const entry = resolved.get(url);
    const descBefore = entry?.description ?? '';
    const isDupe = descBefore ? (descIndex.get(descBefore.toLowerCase().replace(/\s+/g, ' ').trim())?.length ?? 0) > 1 : false;
    const pageType = classifyPageType(url);
    const keyword = guessKeyword(url, pageType);
    const intent = guessIntent(pageType);
    const anomalies = detectAnomalies(descBefore, isDupe, pageType, url);
    const seoBefore = scoreSeo(descBefore, pageType, isDupe, url);
    const geoBefore = scoreGeo(descBefore, pageType);
    const needsFix = anomalies.length > 0 && !pageType.includes('Auth');
    const descAfter = needsFix
      ? proposeDescription(descBefore, anomalies, keyword, pageType, url)
      : descBefore;
    const seoAfter = scoreSeo(descAfter, pageType, isDupe && descAfter === descBefore, url);
    const geoAfter = scoreGeo(descAfter, pageType);
    const color = colorFrom(anomalies, seoBefore, isDupe);
    const priority = PRIORITY_URLS.has(normUrl(url)) ? 'P1' : color === 'rouge' || color === 'bleu' ? 'P2' : color === 'orange' ? 'P3' : 'P4';
    const status =
      !descBefore
        ? 'à corriger'
        : descAfter !== descBefore
          ? 'corrigée (code ou proposition)'
          : color === 'vert'
            ? 'conservée'
            : 'améliorable';

    rows.push({
      num: ++n,
      url: `${BASE}${url === '/' ? '' : url}`,
      pageType,
      keyword,
      intent,
      descBefore,
      lenBefore: descBefore.length,
      seoBefore,
      geoBefore,
      anomalies: anomalies.join(' · '),
      descAfter,
      lenAfter: descAfter.length,
      seoAfter,
      geoAfter,
      priority,
      color,
      status,
      sourceFile: entry?.sourceFile ?? (urlToAppPage(url) ? path.relative(ROOT, urlToAppPage(url)!) : '—'),
    });
  }

  const withDesc = rows.filter((r) => r.descBefore);
  const absent = rows.filter((r) => !r.descBefore);
  const dupes = [...descIndex.entries()].filter(([, u]) => u.length > 1).length;
  const satisfactory = rows.filter((r) => r.color === 'vert');
  const avg = (key: 'seoBefore' | 'geoBefore' | 'seoAfter' | 'geoAfter') =>
    withDesc.length ? withDesc.reduce((a, r) => a + r[key], 0) / withDesc.length : 0;

  const docsDir = path.join(ROOT, 'docs');
  mkdirSync(docsDir, { recursive: true });

  const md = `# Audit métadescriptions SEO & GEO — laureolivie.fr

Généré le ${new Date().toISOString().slice(0, 10)}. Notes SEO/GEO : grille interne (non officielle Google).

## Synthèse

| Indicateur | Avant | Après |
|---|---|---|
| URL analysées | ${rows.length} | ${rows.length} |
| Indexables (sitemap) | ${rows.length} | ${rows.length} |
| Métadescriptions absentes | ${absent.length} | ${rows.filter((r) => !r.descAfter).length} |
| Non optimisées (rouge/orange) | ${rows.filter((r) => r.color === 'rouge' || r.color === 'orange').length} | ${rows.filter((r) => r.color !== 'vert' && r.color !== 'bleu').length} |
| Dupliquées | ${dupes} | ${dupes} |
| Satisfaisantes (vert) | ${satisfactory.length} | ${rows.filter((r) => r.seoAfter >= 8 && r.geoAfter >= 8).length} |
| Note moyenne SEO /10 | ${avg('seoBefore').toFixed(2)} | ${avg('seoAfter').toFixed(2)} |
| Note moyenne GEO /10 | ${avg('geoBefore').toFixed(2)} | ${avg('geoAfter').toFixed(2)} |

Pages corrigées dans le code (cette session) : métadescriptions trop longues sur conducteur de travaux, assistante travaux, conditions plugin, infos réglementaires.

## Grilles (internes)

**SEO** : longueur 140–160, mot-clé formation IA/BTP, unicité, bénéfice/CTA prudent, fin en ponctuation, absence termes interdits.

**GEO** : entités OFC/Laure/Qualiopi si pertinent, vocabulaire BTP, public, faits vérifiables, formulation autonome, prudence financement.

## Tableau

| N° | URL | Type | Statut | Avant (car.) | SEO | GEO | Après (car.) |
|---:|---|---|---|---:|---:|---:|---:|
${rows
  .map(
    (r) =>
      `| ${r.num} | ${r.url} | ${r.pageType} | ${r.status} | ${r.lenBefore} | ${r.seoBefore} | ${r.geoBefore} | ${r.lenAfter} |`,
  )
  .join('\n')}

Détail complet : \`audit-metadescriptions-seo-geo.csv\` et \`audit-metadescriptions-seo-geo.html\`.
`;

  const csvHeader =
    'N°,URL,Type,Mot-clé,Intention,Description actuelle,Car. avant,SEO avant,GEO avant,Anomalies,Description proposée,Car. après,SEO après,GEO après,Priorité,Statut,Fichier source,Couleur';
  const csv = [
    csvHeader,
    ...rows.map((r) =>
      [
        r.num,
        r.url,
        r.pageType,
        r.keyword,
        r.intent,
        r.descBefore,
        r.lenBefore,
        r.seoBefore,
        r.geoBefore,
        r.anomalies,
        r.descAfter,
        r.lenAfter,
        r.seoAfter,
        r.geoAfter,
        r.priority,
        r.status,
        r.sourceFile,
        r.color,
      ]
        .map((c) => escapeCsv(String(c)))
        .join(','),
    ),
  ].join('\n');

  const htmlRows = rows
    .map(
      (r) => `
    <tr data-color="${r.color}" data-type="${escapeHtml(r.pageType)}" data-status="${escapeHtml(r.status)}" data-priority="${r.priority}" data-url="${escapeHtml(r.url.toLowerCase())}">
      <td>${r.num}</td>
      <td class="url"><a href="${escapeHtml(r.url)}" target="_blank" rel="noopener">${escapeHtml(r.url)}</a></td>
      <td>${escapeHtml(r.pageType)}</td>
      <td>${escapeHtml(r.keyword)}</td>
      <td class="desc-before">${escapeHtml(r.descBefore)}</td>
      <td>${r.lenBefore}</td>
      <td>${r.seoBefore}</td>
      <td>${r.geoBefore}</td>
      <td>${escapeHtml(r.anomalies)}</td>
      <td class="desc-after">${escapeHtml(r.descAfter)}</td>
      <td>${r.lenAfter}</td>
      <td>${r.seoAfter}</td>
      <td>${r.geoAfter}</td>
      <td>${r.priority}</td>
      <td><span class="badge ${r.color}">${r.status}</span></td>
      <td><code>${escapeHtml(r.sourceFile)}</code></td>
    </tr>`,
    )
    .join('');

  const html = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Audit métadescriptions SEO/GEO — laureolivie.fr</title>
  <style>
    :root { --rouge:#fee2e2; --bleu:#dbeafe; --orange:#ffedd5; --vert:#dcfce7; --brand:#377CF3; }
    body { font-family: system-ui, sans-serif; margin: 1rem; color: #1a1a1a; }
    h1 { color: var(--brand); }
    .kpi { display: flex; flex-wrap: wrap; gap: 1rem; margin: 1rem 0; }
    .kpi div { background: #f2f2f2; padding: .75rem 1rem; border-radius: 8px; min-width: 140px; }
  .controls { display: flex; flex-wrap: wrap; gap: .75rem; margin: 1rem 0; align-items: center; }
  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  th, td { border: 1px solid #ddd; padding: 6px 8px; vertical-align: top; }
  th { background: #377CF3; color: #fff; position: sticky; top: 0; }
  tr[data-color="rouge"] { background: var(--rouge); }
  tr[data-color="bleu"] { background: var(--bleu); }
  tr[data-color="orange"] { background: var(--orange); }
  tr[data-color="vert"] { background: var(--vert); }
  .badge { padding: 2px 8px; border-radius: 4px; font-size: 12px; }
  .badge.rouge { background: #b91c1c; color: #fff; }
  .badge.bleu { background: #1d4ed8; color: #fff; }
  .badge.orange { background: #c2410c; color: #fff; }
  .badge.vert { background: #15803d; color: #fff; }
  .desc-before, .desc-after { max-width: 280px; }
  .url { max-width: 200px; word-break: break-all; }
  </style>
</head>
<body>
  <h1>Audit métadescriptions SEO &amp; GEO</h1>
  <p>Source : sitemap + registres catalogue, blog, tutos, formateurs. Notes internes — non garantie de snippet Google ou citation IA.</p>
  <div class="kpi">
    <div><strong>${rows.length}</strong><br/>URL</div>
    <div><strong>${satisfactory.length}</strong><br/>Vertes</div>
    <div><strong>${rows.filter((r) => r.color === 'orange').length}</strong><br/>Orange</div>
    <div><strong>${rows.filter((r) => r.color === 'rouge').length}</strong><br/>Rouge</div>
    <div><strong>${rows.filter((r) => r.color === 'bleu').length}</strong><br/>Bleu (doublon)</div>
    <div><strong>${avg('seoBefore').toFixed(2)} → ${avg('seoAfter').toFixed(2)}</strong><br/>SEO moy.</div>
    <div><strong>${avg('geoBefore').toFixed(2)} → ${avg('geoAfter').toFixed(2)}</strong><br/>GEO moy.</div>
  </div>
  <div class="controls">
    <label>Recherche URL <input type="search" id="q" placeholder="/formations/…" /></label>
    <label>Couleur <select id="color"><option value="">Toutes</option><option>vert</option><option>orange</option><option>bleu</option><option>rouge</option></select></label>
    <label>Type <select id="type"><option value="">Tous</option>${[...new Set(rows.map((r) => r.pageType))].map((t) => `<option>${escapeHtml(t)}</option>`).join('')}</select></label>
    <label>Statut <select id="status"><option value="">Tous</option>${[...new Set(rows.map((r) => r.status))].map((t) => `<option>${escapeHtml(t)}</option>`).join('')}</select></label>
    <label>Tri priorité <select id="sort"><option value="num">N°</option><option value="priority">Priorité</option></select></label>
  </div>
  <table id="tbl">
    <thead><tr>
      <th>N°</th><th>URL</th><th>Type</th><th>Mot-clé</th><th>Description avant</th><th>Car.</th><th>SEO</th><th>GEO</th><th>Anomalies</th><th>Description après</th><th>Car.</th><th>SEO+</th><th>GEO+</th><th>Prio</th><th>Statut</th><th>Fichier</th>
    </tr></thead>
    <tbody>${htmlRows}</tbody>
  </table>
  <script>
    const tbody = document.querySelector('#tbl tbody');
    const rows = [...tbody.querySelectorAll('tr')];
    function prioRank(p) { return { P1:1, P2:2, P3:3, P4:4 }[p] || 9; }
    function apply() {
      const q = document.getElementById('q').value.toLowerCase();
      const color = document.getElementById('color').value;
      const type = document.getElementById('type').value;
      const status = document.getElementById('status').value;
      let vis = rows.filter(tr => {
        if (q && !tr.dataset.url.includes(q)) return false;
        if (color && tr.dataset.color !== color) return false;
        if (type && tr.dataset.type !== type) return false;
        if (status && tr.dataset.status !== status) return false;
        return true;
      });
      if (document.getElementById('sort').value === 'priority') {
        vis.sort((a,b) => prioRank(a.dataset.priority) - prioRank(b.dataset.priority));
      }
      tbody.innerHTML = '';
      vis.forEach(tr => tbody.appendChild(tr));
    }
    ['q','color','type','status','sort'].forEach(id => document.getElementById(id).addEventListener('input', apply));
  </script>
</body>
</html>`;

  writeFileSync(path.join(docsDir, 'audit-metadescriptions-seo-geo.md'), md);
  writeFileSync(path.join(docsDir, 'audit-metadescriptions-seo-geo.csv'), csv);
  writeFileSync(path.join(docsDir, 'audit-metadescriptions-seo-geo.html'), html);

  console.log(`Audit écrit : ${rows.length} URL, ${resolved.size} descriptions résolues, ${absent.length} absentes`);
  console.log(`Vert: ${satisfactory.length} | Orange: ${rows.filter((r) => r.color === 'orange').length} | Rouge: ${rows.filter((r) => r.color === 'rouge').length}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});