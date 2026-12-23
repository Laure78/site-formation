import { LIBRARY_MODELS, LIBRARY_TUTORIALS } from './catalog-tutorials';
import { LIBRARY_SKILLS } from './catalog-skills';
import { getSkillCategory, SKILL_LIBRARY_CATEGORIES } from './categories';
import { SKILL_INSTALL_TUTORIAL } from './tutorial';
import type { LibraryResource, SkillLibraryCategoryId } from './types';

export type BibliothequeSkillSource = 'bework' | 'tuto-ofc';

export const LIBRARY_RESOURCES: LibraryResource[] = [
  ...LIBRARY_SKILLS,
  ...LIBRARY_TUTORIALS,
  ...LIBRARY_MODELS,
];

export const BIBLIOTHEQUE_DISTINCT_SKILLS_COUNT = LIBRARY_SKILLS.length;
export const BIBLIOTHEQUE_TUTORIALS_COUNT = LIBRARY_TUTORIALS.length;
export const BIBLIOTHEQUE_DOWNLOADABLE_COUNT = LIBRARY_RESOURCES.reduce((count, resource) => {
  const urls = new Set(
    [
      resource.claude?.fileUrl,
      resource.claude?.instructionsUrl,
      resource.chatgpt?.instructionsUrl,
      resource.tutorialFileUrl,
    ].filter((url): url is string => Boolean(url)),
  );
  return count + urls.size;
}, 0);

/** @deprecated Utiliser BIBLIOTHEQUE_DISTINCT_SKILLS_COUNT. Conservé pour les imports existants. */
export const BIBLIOTHEQUE_SKILLS_COUNT = BIBLIOTHEQUE_DISTINCT_SKILLS_COUNT;
/** @deprecated Les fichiers .skill ne sont plus assimilés à des « skills BeWork ». */
export const BIBLIOTHEQUE_BEWORK_COUNT = LIBRARY_SKILLS.filter((skill) => skill.claude?.fileUrl).length;
/** @deprecated Utiliser BIBLIOTHEQUE_TUTORIALS_COUNT. */
export const BIBLIOTHEQUE_TUTO_COUNT = BIBLIOTHEQUE_TUTORIALS_COUNT;

export type BibliothequeSkillEntry = {
  id: string;
  name: string;
  summary: string;
  category: SkillLibraryCategoryId;
  source: BibliothequeSkillSource;
  mdUrl?: string;
  skillMdUrl?: string;
  skillUrl?: string;
  tutoUrl?: string;
  pdfUrl?: string;
  hasAssets?: boolean;
};

export const BIBLIOTHEQUE_SKILLS: BibliothequeSkillEntry[] = LIBRARY_RESOURCES.map((resource) => ({
  id: resource.id,
  name: resource.title,
  summary: resource.description,
  category: resource.category,
  source: resource.kind === 'skill' ? 'bework' : 'tuto-ofc',
  mdUrl: resource.claude?.instructionsUrl,
  skillMdUrl: resource.claude?.instructionsUrl,
  skillUrl: resource.claude?.fileUrl,
  tutoUrl: resource.tutorialUrl,
  pdfUrl: resource.tutorialFileUrl,
  hasAssets: resource.hasScripts,
}));

export { SKILL_LIBRARY_CATEGORIES, SKILL_INSTALL_TUTORIAL, LIBRARY_SKILLS, LIBRARY_TUTORIALS, LIBRARY_MODELS, getSkillCategory };
export type { SkillLibraryCategoryId, LibraryResource };

export function getSkillsByCategory(categoryId: SkillLibraryCategoryId): BibliothequeSkillEntry[] {
  return BIBLIOTHEQUE_SKILLS.filter((skill) => skill.category === categoryId);
}

export function getLibraryResource(id: string): LibraryResource | undefined {
  return LIBRARY_RESOURCES.find((resource) => resource.id === id);
}
