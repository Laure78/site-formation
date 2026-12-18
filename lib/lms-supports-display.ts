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

const CLIENT_NAME_RE =
  /\b(capron|promotech|ascco|ifrbtp\s*77|ifrbtp|winsport|pdf[-\s]?btp)\b/gi;

/** Affichage LMS : retire les noms de clients des libellés visibles. */
export function anonymizeSupportLabel(value: string): string {
  return value
    .replace(CLIENT_NAME_RE, '')
    .replace(/[-_]{2,}/g, '-')
    .replace(/\/{2,}/g, '/')
    .replace(/[-_]+(?=\/|$|\.[A-Za-z0-9]+$)/g, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/^[-/\s]+|[-/\s]+$/g, '')
    .trim() || 'Fichier';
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
