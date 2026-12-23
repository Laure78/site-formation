/** Modèle typé de la bibliothèque de Skills IA BTP. */

export type SkillPlatform = 'claude' | 'chatgpt';

export type SkillCompatStatus =
  | 'disponible'
  | 'instructions-uniquement'
  | 'a-verifier'
  | 'incompatible'
  | 'indisponible';

export type SkillResourceKind = 'skill' | 'tutoriel' | 'modele';

export type SkillMetierId =
  | 'conducteur-de-travaux'
  | 'charge-affaires'
  | 'dirigeant'
  | 'maitre-oeuvre'
  | 'bureau-etudes'
  | 'assistant-administratif'
  | 'responsable-qse';

export type SkillLibraryCategoryId =
  | 'chantier'
  | 'marches-publics'
  | 'reception-gpa'
  | 'financier-admin'
  | 'qse'
  | 'productivite'
  | 'specialise';

export type PlatformVariant = {
  platform: SkillPlatform;
  status: SkillCompatStatus;
  instructionsUrl?: string;
  instructionsPreview?: string;
  fileUrl?: string;
  fileLabel?: string;
  formatNote: string;
  installationNote: string;
  restrictions?: string[];
};

export type LibraryResource = {
  id: string;
  slug: string;
  title: string;
  description: string;
  kind: SkillResourceKind;
  category: SkillLibraryCategoryId;
  metiers: SkillMetierId[];
  keywords: string[];
  documentsNeeded: string[];
  expectedResult: string;
  exampleUse: string;
  prerequisites: string[];
  limits: string[];
  hasScripts: boolean;
  version: string;
  verifiedAt: string;
  clientReference?: string;
  tutorialUrl?: string;
  tutorialFileUrl?: string;
  tutorialFileLabel?: string;
  claude?: PlatformVariant;
  chatgpt?: PlatformVariant;
};
