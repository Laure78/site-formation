/**
 * Déplace les supports de cours hors de public/formations.
 * Conserve les fichiers encore liés depuis les pages publiques (programmes, blog, images).
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public', 'formations');
const PRIVATE_DIR = path.join(ROOT, 'content', 'course-files');
const ALLOWLIST_FILE = path.join(ROOT, 'lib', 'course-files-public.ts');

const PUBLIC_SOURCE =
  /^(app\/(formations|blog|claude-ai-btp|formation-|page\.tsx)|lib\/(blog|internal-links|catalogue|infos-pratiques|qualiopi-info|formation-|photos|gsc)|data\/|components\/formations|next\.config\.ts)/;

const FILE_RE = /\/formations\/[A-Za-z0-9_./%-]+\.[A-Za-z0-9]+/g;
const IMAGE_EXT = new Set(['.webp', '.jpg', '.jpeg', '.png', '.gif', '.svg', '.avif']);

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const name of fs.readdirSync(dir)) {
    if (['node_modules', '.git', '.next'].includes(name)) continue;
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

function walkPublic(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walkPublic(full, acc);
    else acc.push('/' + path.relative(path.join(ROOT, 'public'), full).split(path.sep).join('/'));
  }
  return acc;
}

const refs = new Map();
for (const file of walk(ROOT)) {
  const rel = path.relative(ROOT, file).split(path.sep).join('/');
  if (rel.startsWith('public/') || rel.startsWith('content/')) continue;
  if (!/\.(ts|tsx|js|mjs|md|json)$/.test(rel)) continue;
  const text = fs.readFileSync(file, 'utf8');
  for (const match of text.matchAll(FILE_RE)) {
    const url = match[0].split('?')[0];
    if (!refs.has(url)) refs.set(url, new Set());
    refs.get(url).add(rel);
  }
}

const publicFiles = walkPublic(PUBLIC_DIR);
const keep = [];
const move = [];
for (const sitePath of publicFiles) {
  const ext = path.extname(sitePath).toLowerCase();
  const sources = [...(refs.get(sitePath) ?? [])];
  const linkedPublicly = sources.some((source) => PUBLIC_SOURCE.test(source));
  if (IMAGE_EXT.has(ext) || linkedPublicly) keep.push(sitePath);
  else move.push(sitePath);
}

keep.sort();
move.sort();

for (const sitePath of move) {
  const relative = sitePath.replace(/^\/formations\//, '');
  const from = path.join(ROOT, 'public', sitePath);
  const to = path.join(PRIVATE_DIR, relative);
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.renameSync(from, to);
}

function removeEmptyDirs(dir) {
  if (!fs.existsSync(dir)) return;
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) removeEmptyDirs(full);
  }
  if (dir !== PUBLIC_DIR && fs.readdirSync(dir).length === 0) fs.rmdirSync(dir);
}
removeEmptyDirs(PUBLIC_DIR);

const body = `/**
 * Fichiers encore servis sans connexion sous \`/formations/…\`.
 * Programmes catalogue, ressources blog déjà publiées, images de pages.
 * Tout le reste des supports de cours est privé.
 * Liste générée par \`scripts/privatize-course-files.mjs\`.
 */
export const PUBLIC_COURSE_SITE_FILES = new Set<string>([
${keep.map((item) => `  ${JSON.stringify(item)},`).join('\n')}
]);

export function isPublicCourseSiteFile(sitePath: string): boolean {
  const path = sitePath.split('?')[0]?.split('#')[0] ?? '';
  return PUBLIC_COURSE_SITE_FILES.has(path);
}
`;

fs.writeFileSync(ALLOWLIST_FILE, body);
console.log(JSON.stringify({ kept: keep.length, moved: move.length, keep }, null, 2));
