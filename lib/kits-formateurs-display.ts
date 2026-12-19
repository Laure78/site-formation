import { formatSupportSize, supportKindLabel } from '@/lib/lms-supports-display';

export { formatSupportSize, supportKindLabel };

export type KitFormateur = {
  id: string;
  label: string;
  metier: string;
  duree: string;
  format: string;
  public: string;
  order: number;
  itemIds: string[];
};

export type KitFormateurItem = {
  id: string;
  kitId: string;
  title: string;
  kind: 'guide' | 'support';
  ext: string;
  fileName: string;
  downloadName: string;
  size: number;
  mime: string;
};

export type KitsFormateursCatalog = {
  kits: KitFormateur[];
  items: KitFormateurItem[];
};
