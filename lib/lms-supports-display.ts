import { LINKS } from '@/lib/internal-links';

export type LmsSupportPack = {
  id: string;
  label: string;
  order: number;
};

export type LmsSupportItem = {
  id: string;
  title: string;
  ext: string;
  fileName: string;
  downloadName: string;
  size: number;
  sha256: string;
  packs: string[];
  mime: string;
};

export type LmsSupportsCatalog = {
  packs: LmsSupportPack[];
  items: LmsSupportItem[];
};

/** Lien bibliothèque LMS — repli si le bundle client n’expose pas encore la clé LINKS. */
export function lmsSupportsLibraryHref(): string {
  return LINKS.espaceApprenantSupports || `${LINKS.espaceApprenant}/supports`;
}

export function formatSupportSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} o`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} Ko`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
}

export function supportKindLabel(ext: string): string {
  switch (ext) {
    case 'pdf':
      return 'PDF';
    case 'xlsx':
    case 'xls':
      return 'Excel';
    case 'docx':
      return 'Word';
    case 'zip':
    case 'plugin':
      return 'Archive';
    default:
      return ext.toUpperCase() || 'Fichier';
  }
}
