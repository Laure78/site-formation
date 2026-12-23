#!/usr/bin/env node
/**
 * Prépare des instructions ChatGPT génériques à partir des SKILL.md publiés.
 * Ce n’est pas une conversion d’archive Claude, ni une installation native ChatGPT.
 * N’exécute aucun script de Skill.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKILLS_DIR = path.join(ROOT, 'public/ressources/skills');

const SKIP = new Set(['3dmanager-cr-chantier', 'cr-chantier-batiment', 'compte-rendu-chantier']);

const SKILL_TITLES = {
  'assistant-travaux': 'Assistant administratif BTP',
  'balas-analyser-dce-mh': 'Analyse DCE Monument Historique',
  'balas-gonogo-mh': 'Go / No Go AO patrimoine',
  'bework-essais-beton': 'Suivi des essais béton et Proctor',
  'bework-memoire-technique-ao': 'Mémoire technique AO',
  'bework-reservations-reseaux': 'Réservations et récolement réseaux',
  'controle-memoire-technique-btp': 'Contrôle mémoire technique',
  'dossier-intervention': 'Dossier d’intervention',
  'moex-dc4-sous-traitance': 'Sous-traitance DC4',
  'moex-doe-livraison': 'Constitution DOE',
  'moex-pieces-dce': 'Pièces écrites DCE et DPGF',
  'moex-suivi-levees-reserves': 'Suivi des levées de réserves',
  'promotech-analyse-dce': 'Analyse DCE maîtrise d’œuvre',
  'promotech-comparatif-offres': 'Comparatif d’offres et RAO',
  'promotech-conformite-offre': 'Conformité d’une offre au CCTP',
  'promotech-courrier-moe': 'Courriers de maîtrise d’œuvre',
  'promotech-cr-chantier': 'Compte rendu de chantier maîtrise d’œuvre',
  'promotech-ordre-de-service': 'Ordre de service',
  'promotech-pv-reserves': 'PV de réception et réserves',
  'promotech-suivi-acquereurs': 'Suivi acquéreurs et GPA',
  'promotech-suivi-observations': 'Suivi des observations de chantier',
  'situation-travaux': 'Situation et attachements',
  'verification-dtu-bework': 'Rapprochement devis et DTU',
};

const REPLACEMENTS = [
  [/3D MANAGER|3D Manager|3dmanager|3d-manager/gi, 'l’entreprise'],
  [/Groupe Balas|BALAS SAS|BALAS|Balas\/CCR|Balas/g, 'l’entreprise'],
  [/PROMOTECH|Promotech/g, 'la maîtrise d’œuvre'],
  [/Beworker|beworker/g, 'assistant travaux'],
  [/BeWork|BEWORK/g, 'l’entreprise'],
  [/bework\.fr/g, 'le site de l’entreprise'],
  [/Uni-Marbres|Ateliers Uni-Marbres|CCR Champagne-sur-Oise|B'Bath/g, 'l’entreprise'],
  [/https?:\/\/[^\s)]*(bework|balas)[^\s)]*/gi, 'le site de l’entreprise'],
  [/groupe-balas\.com/gi, 'le site de l’entreprise'],
  [/\/mnt\/(?:skills|user-data)\/[^\s)`'"]+/g, 'les fichiers disponibles dans la conversation'],
  [/\/home\/claude\/[^\s)`'"]+/g, 'un fichier de travail temporaire'],
  [/present_files/g, 'présenter le fichier'],
  [/promotech-[a-z0-9-]+/g, 'la compétence métier correspondante'],
  [/balas-[a-z0-9-]+/g, 'la compétence métier correspondante'],
  [/bework-[a-z0-9-]+/g, 'la compétence métier correspondante'],
  [/verification-dtu-bework/g, 'rapprochement-devis-dtu'],
  [/Laure \(ou un utilisateur [^)]+\)/g, 'l’utilisateur'],
  [/\bCCR\b/g, 'l’entreprise'],
  [/Gennevilliers/g, ''],
];

function anonymize(text) {
  let next = REPLACEMENTS.reduce((acc, [pattern, value]) => acc.replace(pattern, value), text);
  next = next
    .replace(/d['’]un la maîtrise d’œuvre/g, 'd’une maîtrise d’œuvre')
    .replace(/d['’]un la maîtrise/g, 'd’une maîtrise d’œuvre')
    .replace(/un la maîtrise d’œuvre/g, 'une maîtrise d’œuvre')
    .replace(/Skill la maîtrise d’œuvre/g, 'Compétence maîtrise d’œuvre')
    .replace(/Skill l’entreprise/g, 'Compétence métier')
    .replace(/le l’entreprise/g, 'l’entreprise')
    .replace(/le \*\*l’entreprise\*\*/g, 'l’entreprise')
    .replace(/couleurs l’entreprise/g, 'couleurs de l’entreprise')
    .replace(/CHARTE l’entreprise/g, 'CHARTE DE L’ENTREPRISE')
    .replace(/rapport Word l’entreprise/g, 'rapport Word de l’entreprise')
    .replace(/utilisateur l’entreprise/g, 'utilisateur de l’entreprise')
    .replace(/client l’entreprise/g, 'client de l’entreprise')
    .replace(/logo officiel l’entreprise/gi, 'logo de l’entreprise')
    .replace(/l’entreprise_logo[^\s]*/g, 'logo de l’entreprise')
    .replace(/d['’]exécution la maîtrise d’œuvre/g, 'd’exécution')
    .replace(/maître d['’]œuvre d['’]exécution la maîtrise d’œuvre/g, 'maître d’œuvre d’exécution')
    .replace(/\(l’entreprise, l’entreprise, l’entreprise\)/g, '')
    .replace(/l’entreprise \(l’entreprise[^)]*\)/g, 'l’entreprise')
    .replace(/pour l’entreprise \./g, 'pour une entreprise du BTP.')
    .replace(/chargés d['’]affaires l’entreprise/g, 'chargés d’affaires')
    .replace(/utilisateur de l’entreprise/g, 'utilisateur')
    .replace(/corps d['’]état l’entreprise/g, 'corps d’état')
    .replace(/ ?\(le site de l’entreprise\)/g, '')
    .replace(/Couleurs l’entreprise/g, 'Couleurs de l’entreprise')
    .replace(/[^\S\n]{2,}/g, ' ');
  return next;
}

function cleanMethod(body) {
  return body
    .replace(/```[\s\S]*?```/g, 'Si un script ou un fichier est réellement disponible, l’utiliser. Sinon, produire le même livrable en texte structuré dans la conversation.')
    .split('\n')
    .filter((line) => !/\/mnt\/|\/home\/claude|python3 |soffice|present_files|logo officiel/i.test(line))
    .join('\n')
    .trim();
}

function parseSkill(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  const yaml = match?.[1] ?? '';
  const body = match?.[2] ?? content;
  const name = yaml.match(/^name:\s*(.+)$/m)?.[1]?.trim() ?? '';
  let description = yaml.match(/^description:\s*(.+)$/m)?.[1]?.trim() ?? '';
  description = description.replace(/^"|"$/g, '');
  return { name, description, body };
}

function buildInstructions(id, parsed) {
  const title = SKILL_TITLES[id] ?? anonymize(parsed.name || id);
  const description = anonymize(parsed.description);
  const body = cleanMethod(anonymize(parsed.body));
  return `# ${title} — instructions ChatGPT

## Rôle métier

Tu assistes un professionnel du bâtiment et des travaux publics. Adapte le vocabulaire à l’entreprise de l’utilisateur. N’impose pas le nom, le logo ou la charte d’une autre société.

## Objectif

${description}

Ces instructions préparent une méthode réutilisable. Elles ne constituent pas une compétence native déjà installée dans ChatGPT.

## Conditions d’utilisation

Utilise cette méthode lorsque la demande correspond à la tâche décrite. La création de compétences natives ChatGPT dépend du compte et des autorisations de l’espace de travail. Si la fonctionnalité n’est pas disponible, ces instructions peuvent être collées dans une conversation, un projet ou un GPT personnalisé.

## Données nécessaires

Demande uniquement les documents indispensables s’ils manquent : pièces du dossier, notes, tableaux ou modèles fournis par l’utilisateur. N’invente pas les pièces absentes. Si un modèle, un logo ou une charte n’est pas fourni, produis un livrable professionnel et neutre.

## Méthode de travail

Suis la méthode métier ci-dessous. Les références à des scripts, chemins de fichiers ou environnements Claude ne s’appliquent que s’ils sont réellement disponibles dans la conversation. Sinon, fournis le même contenu en texte structuré.

${body}

## Contrôles

- Vérifier que chaque conclusion s’appuie sur un document fourni.
- Signaler les informations manquantes.
- Distinguer les faits, les hypothèses et les points à confirmer.
- Ne pas attribuer une responsabilité, une date ou un montant non fourni.
- Ne pas présenter une copie d’instructions comme une installation de Skill natif.

## Règles de rédaction

- Français professionnel du BTP.
- Phrases factuelles.
- Pas de mention d’une entreprise tierce non fournie par l’utilisateur.
- Pas de promesse de conformité juridique ou normative.
- Ne pas reproduire le texte officiel d’une norme ou d’un DTU.

## Format du livrable

Produire le livrable décrit dans la méthode : tableau, note, courrier ou checklist selon la tâche. Si un fichier ne peut pas être généré, fournir le même contenu dans la conversation.

## Limites

- Ces instructions ne remplacent pas un avis métier, juridique ou technique.
- Un Skill Claude qui dépend de scripts, d’un logo intégré ou d’un environnement spécifique n’est pas automatiquement utilisable tel quel dans ChatGPT.
- Aucun fichier de compétence native ChatGPT n’est fourni pour cette ressource.
- Ne pas affirmer qu’une compétence a été installée si l’installation n’a pas été effectuée.

## Validation humaine

Le livrable est un brouillon. L’utilisateur doit le relire et le valider avant tout envoi ou toute décision. Rappeler cette consigne en fin de réponse.
`;
}

function main() {
  const dirs = fs
    .readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !SKIP.has(entry.name))
    .map((entry) => entry.name)
    .sort();

  for (const id of dirs) {
    const skillPath = path.join(SKILLS_DIR, id, 'SKILL.md');
    if (!fs.existsSync(skillPath)) continue;
    const parsed = parseSkill(fs.readFileSync(skillPath, 'utf8'));
    const out = path.join(SKILLS_DIR, id, 'chatgpt-instructions.md');
    fs.writeFileSync(out, buildInstructions(id, parsed));
    console.log(`✓ ${id}`);
  }
}

main();
