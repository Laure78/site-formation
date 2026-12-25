#!/usr/bin/env node
/**
 * Génère les téléchargements .skill (zip) et .md depuis les skills BeWork.
 * Source : ../BeWork/bework/skills/<id>/SKILL.md
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const BEWORK_SKILLS_DIR =
  process.env.BEWORK_SKILLS_DIR ?? path.resolve(ROOT, '../BeWork/bework/skills');
const OUT_DIR = path.join(ROOT, 'public/ressources/skills');
const MANIFEST_PATH = path.join(ROOT, 'lib/bibliotheque-skills/manifest.json');

function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return { name: '', description: '' };
  const yaml = match[1];
  const name = yaml.match(/^name:\s*(.+)$/m)?.[1]?.trim() ?? '';
  const description = yaml.match(/^description:\s*(.+)$/m)?.[1]?.trim() ?? '';
  return { name, description };
}

function listSkillDirs() {
  if (!fs.existsSync(BEWORK_SKILLS_DIR)) {
    if (fs.existsSync(MANIFEST_PATH) && fs.existsSync(OUT_DIR)) {
      console.log(
        `Source BeWork absente (${BEWORK_SKILLS_DIR}) — fichiers déjà versionnés, génération ignorée.`
      );
      process.exit(0);
    }
    console.error(`Dossier skills introuvable : ${BEWORK_SKILLS_DIR}`);
    process.exit(1);
  }
  return fs
    .readdirSync(BEWORK_SKILLS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(BEWORK_SKILLS_DIR, d.name, 'SKILL.md')))
    .map((d) => d.name)
    .filter((id) => id !== '3dmanager-cr-chantier')
    .sort();
}

/** Anonymise les noms de clients avant publication (règle site : pas de nom client sans accord écrit). */
function anonymizePublicSkillText(text) {
  const protect = [
    '3dmanager-cr-chantier',
    'promotech-cr-chantier',
    'promotech-suivi-observations',
    'promotech-courrier-moe',
    'promotech-pv-reserves',
    'promotech-ordre-de-service',
    'promotech-analyse-dce',
    'promotech-comparatif-offres',
    'promotech-conformite-offre',
    'promotech-suivi-acquereurs',
    'balas-analyser-dce-mh',
    'balas-gonogo-mh',
    'balas-references-chantiers',
    'balas-memoire-technique-mh',
    'balas-chiffrage-mh',
  ];
  const tokens = [];
  let out = text;
  protect.forEach((id, i) => {
    if (out.includes(id)) {
      const key = `__PROTECT_${i}__`;
      out = out.split(id).join(key);
      tokens.push([key, id]);
    }
  });
  const replacements = [
    ['Groupe Balas', "l'entreprise patrimoine"],
    ['BALAS SAS', "l'entreprise patrimoine"],
    ['Ateliers Uni-Marbres', 'atelier taille de pierre'],
    ['Uni-Marbres', 'atelier taille de pierre'],
    ["B'Bath", 'entité associée'],
    ['Champagne Construction Rénovation', "l'entreprise patrimoine"],
    ['3D MANAGER', 'MOE TCE'],
    ['3D Manager', 'MOE TCE'],
    ['PROMOTECH', 'MOE logements collectifs'],
    ['Promotech', 'MOE logements collectifs'],
    ['BALAS', 'PATRIMOINE'],
    ['Balas', 'patrimoine'],
  ];
  for (const [from, to] of replacements) out = out.split(from).join(to);
  out = out.replace(/\bCCR\b/g, "l'entreprise patrimoine");
  out = out.replace(/pour le entreprise patrimoine/g, "pour l'entreprise patrimoine");
  out = out.replace(/du entreprise patrimoine/g, "de l'entreprise patrimoine");
  out = out.replace(/le entreprise patrimoine/g, "l'entreprise patrimoine");
  for (const [key, id] of tokens) out = out.split(key).join(id);
  return out;
}

function copyAnonymizedTree(srcDir, destDir) {
  fs.mkdirSync(destDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (entry.name === '.DS_Store' || entry.name === 'logo_3dmanager.png') continue;
    const src = path.join(srcDir, entry.name);
    const dest = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyAnonymizedTree(src, dest);
      continue;
    }
    if (/\.(md|py|txt|json|js|css)$/i.test(entry.name)) {
      fs.writeFileSync(dest, anonymizePublicSkillText(fs.readFileSync(src, 'utf8')));
    } else {
      fs.copyFileSync(src, dest);
    }
  }
}

function zipSkill(skillId, destRoot, outSkillPath) {
  const tmpZip = path.join(destRoot, `.${skillId}.skill.tmp.zip`);
  if (fs.existsSync(tmpZip)) fs.unlinkSync(tmpZip);
  execSync(`cd "${destRoot}" && zip -r -q "${tmpZip}" "${skillId}" -x "*.DS_Store" "*logo_3dmanager.png"`, {
    stdio: 'pipe',
  });
  fs.copyFileSync(tmpZip, outSkillPath);
  fs.unlinkSync(tmpZip);
}

function build() {
  const ids = listSkillDirs();
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });

  const skills = [];

  for (const id of ids) {
    const srcDir = path.join(BEWORK_SKILLS_DIR, id);
    const srcMd = path.join(srcDir, 'SKILL.md');
    const destDir = path.join(OUT_DIR, id);
    fs.mkdirSync(destDir, { recursive: true });

    const mdContent = anonymizePublicSkillText(fs.readFileSync(srcMd, 'utf8'));
    const { name, description } = parseFrontmatter(mdContent);

    const mdFile = `${id}.md`;
    const skillFile = `${id}.skill`;
    copyAnonymizedTree(srcDir, destDir);
    fs.writeFileSync(path.join(destDir, mdFile), mdContent);
    fs.writeFileSync(path.join(destDir, 'SKILL.md'), mdContent);
    zipSkill(id, OUT_DIR, path.join(destDir, skillFile));

    const hasAssets =
      fs.existsSync(path.join(srcDir, 'assets')) || fs.existsSync(path.join(srcDir, 'scripts'));

    skills.push({
      id,
      name: name || id,
      description,
      mdUrl: `/ressources/skills/${id}/${mdFile}`,
      skillMdUrl: `/ressources/skills/${id}/SKILL.md`,
      skillUrl: `/ressources/skills/${id}/${skillFile}`,
      chatgptUrl: `/ressources/skills/${id}/chatgpt-instructions.md`,
      hasAssets,
    });

    console.log(`✓ ${id}`);
  }

  const genericId = 'compte-rendu-chantier';
  const genericDir = path.join(OUT_DIR, genericId);
  const genericSkillMd = path.join(genericDir, 'SKILL.md');
  if (fs.existsSync(genericSkillMd) && !skills.some((skill) => skill.id === genericId)) {
    const mdContent = fs.readFileSync(genericSkillMd, 'utf8');
    const { name, description } = parseFrontmatter(mdContent);
    skills.push({
      id: genericId,
      name: name || genericId,
      description,
      mdUrl: `/ressources/skills/${genericId}/${genericId}.md`,
      skillMdUrl: `/ressources/skills/${genericId}/SKILL.md`,
      skillUrl: `/ressources/skills/${genericId}/${genericId}.skill`,
      chatgptUrl: `/ressources/skills/${genericId}/chatgpt-instructions.md`,
      hasAssets: true,
    });
    skills.sort((a, b) => a.id.localeCompare(b.id));
    console.log(`✓ ${genericId} (générique, hors source BeWork)`);
  }

  const manifest = {
    generatedAt: new Date().toISOString(),
    source: BEWORK_SKILLS_DIR,
    count: skills.length,
    skills,
  };

  fs.writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`\n${skills.length} skills → ${OUT_DIR}`);
  console.log(`Manifest → ${MANIFEST_PATH}`);
}

build();
