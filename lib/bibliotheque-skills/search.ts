import type { LibraryResource, SkillLibraryCategoryId, SkillMetierId, SkillPlatform, SkillResourceKind } from './types';

const SYNONYMS: Record<string, string[]> = {
  cr: ['compte rendu', 'compte-rendu', 'reunion', 'réunion'],
  'compte rendu': ['cr', 'chantier', 'reunion'],
  chantier: ['cr', 'compte rendu', 'visite'],
  dce: ['ao', 'appel d offres', 'appel d’offres', 'consultation'],
  ao: ['dce', 'appel d offres', 'marche public'],
  cctp: ['dce', 'pieces ecrites'],
  doe: ['dossier des ouvrages executes', 'livraison'],
  devis: ['chiffrage', 'bpu', 'dpgf'],
  planning: ['delai', 'retard', 'chemin critique'],
  reserve: ['reserves', 'levee', 'reception'],
  ppsps: ['securite', 'qse'],
};

export function normalizeSearch(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/['’]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function synonymGroup(token: string): string[] {
  const group = new Set<string>([token]);
  for (const [key, values] of Object.entries(SYNONYMS)) {
    const keyNorm = normalizeSearch(key);
    const valueNorms = values.map((value) => normalizeSearch(value));
    if (token === keyNorm || valueNorms.includes(token)) {
      group.add(keyNorm);
      for (const value of valueNorms) group.add(value);
    }
  }
  return [...group].filter(Boolean);
}

function queryWords(query: string): string[] {
  return normalizeSearch(query)
    .split(' ')
    .filter((word) => word.length > 2);
}

function hayHas(hay: string, candidate: string): boolean {
  if (!candidate) return false;
  if (candidate.includes(' ')) return hay.includes(candidate);
  return ` ${hay} `.includes(` ${candidate} `);
}

export function resourceHaystack(resource: LibraryResource): string {
  return normalizeSearch(
    [
      resource.title,
      resource.description,
      resource.category,
      resource.expectedResult,
      resource.keywords.join(' '),
      resource.metiers.join(' '),
      resource.documentsNeeded.join(' '),
    ].join(' '),
  );
}

export type LibraryFilters = {
  query: string;
  platform: 'all' | SkillPlatform;
  kind: 'all' | SkillResourceKind;
  category: 'all' | SkillLibraryCategoryId;
  metier: 'all' | SkillMetierId;
  fileType: 'all' | 'skill' | 'md' | 'pdf' | 'docx' | 'instructions';
};

export function matchesResource(resource: LibraryResource, filters: LibraryFilters): boolean {
  if (filters.kind !== 'all' && resource.kind !== filters.kind) return false;
  if (filters.category !== 'all' && resource.category !== filters.category) return false;
  if (filters.metier !== 'all' && !resource.metiers.includes(filters.metier)) return false;

  if (filters.platform === 'claude') {
    if (resource.kind === 'skill' && !resource.claude) return false;
  }
  if (filters.platform === 'chatgpt') {
    if (resource.kind === 'skill' && resource.chatgpt?.status === 'incompatible') return false;
    if (resource.id === 'tuto-tri-dce-claude-chrome') return false;
    if (resource.kind === 'skill' && !resource.chatgpt) return false;
  }

  if (filters.fileType === 'skill' && !resource.claude?.fileUrl?.endsWith('.skill')) return false;
  if (filters.fileType === 'md' && !resource.claude?.instructionsUrl) return false;
  if (filters.fileType === 'pdf' && !resource.tutorialFileUrl?.endsWith('.pdf')) return false;
  if (filters.fileType === 'docx' && !resource.tutorialFileUrl?.endsWith('.docx')) return false;
  if (filters.fileType === 'instructions' && !resource.chatgpt?.instructionsUrl) return false;

  const normalized = normalizeSearch(filters.query);
  if (!normalized) return true;
  const hay = resourceHaystack(resource);
  if (hayHas(hay, normalized) || hay.includes(normalized)) return true;
  const words = queryWords(filters.query);
  if (words.length === 0) return hayHas(hay, normalized);
  return words.every((word) =>
    synonymGroup(word)
      .filter((candidate) => !candidate.includes(' '))
      .some((candidate) => hayHas(hay, candidate)),
  );
}
