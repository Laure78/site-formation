import { MES_OUTILS_IA_ICONS, type MesOutilIa, type MesOutilIaIcon } from '@/lib/mes-outils-ia/catalog';

const ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function slugifyOutilId(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

export function isSafeOutilUrl(raw: string): boolean {
  const value = raw.trim();
  if (!value) return false;
  if (value.startsWith('/') && !value.startsWith('//') && !value.includes('\\')) {
    return /^\/[\w\-./?=&%]*$/.test(value);
  }
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isSafeOutilImageSrc(raw: string): boolean {
  const value = raw.trim();
  if (!value) return false;
  if (value.startsWith('/images/') && !value.includes('..') && !value.includes('\\')) {
    return /^\/images\/[\w\-./]+$/.test(value);
  }
  return false;
}

function asIcon(raw: string): MesOutilIaIcon {
  return (MES_OUTILS_IA_ICONS as readonly string[]).includes(raw)
    ? (raw as MesOutilIaIcon)
    : 'layout-grid';
}

export function parseFeatures(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw
      .map((item) => String(item).trim())
      .filter(Boolean)
      .slice(0, 8);
  }
  if (typeof raw === 'string') {
    return raw
      .split('\n')
      .map((line) => line.replace(/^[-•]\s*/, '').trim())
      .filter(Boolean)
      .slice(0, 8);
  }
  return [];
}

export function parseSecondaryLinks(raw: unknown): MesOutilIa['secondaryLinks'] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item) => {
      if (!item || typeof item !== 'object') return null;
      const rec = item as { label?: unknown; href?: unknown };
      const label = String(rec.label ?? '').trim();
      const href = String(rec.href ?? '').trim();
      if (!label || !isSafeOutilUrl(href)) return null;
      return { label, href };
    })
    .filter((item): item is { label: string; href: string } => item !== null)
    .slice(0, 4);
}

export type MesOutilIaInput = {
  id?: string;
  name: string;
  category: string;
  description: string;
  url: string;
  imageSrc: string;
  imageAlt: string;
  icon: string;
  features: string[] | string;
  sortOrder: number;
  isActive: boolean;
  ctaLabel: string;
};

export function validateOutilInput(
  input: MesOutilIaInput,
  options?: { requireId?: boolean }
): { ok: true; value: MesOutilIa } | { ok: false; error: string } {
  const name = input.name.trim();
  const category = input.category.trim();
  const description = input.description.trim();
  const url = input.url.trim();
  const imageSrc = input.imageSrc.trim();
  const imageAlt = input.imageAlt.trim();
  const ctaLabel = input.ctaLabel.trim() || 'Ouvrir';
  const id = slugifyOutilId(input.id?.trim() || name);

  if (options?.requireId && !input.id?.trim()) {
    return { ok: false, error: 'Identifiant requis.' };
  }
  if (!ID_RE.test(id)) {
    return { ok: false, error: 'Identifiant invalide (lettres minuscules, chiffres, tirets).' };
  }
  if (name.length < 2 || name.length > 80) {
    return { ok: false, error: 'Le nom doit contenir entre 2 et 80 caractères.' };
  }
  if (category.length < 2 || category.length > 60) {
    return { ok: false, error: 'La catégorie doit contenir entre 2 et 60 caractères.' };
  }
  if (description.length < 8 || description.length > 280) {
    return { ok: false, error: 'La description doit contenir entre 8 et 280 caractères.' };
  }
  if (!isSafeOutilUrl(url)) {
    return { ok: false, error: 'URL de destination invalide.' };
  }
  if (!isSafeOutilImageSrc(imageSrc)) {
    return { ok: false, error: 'Image invalide (chemin /images/… uniquement).' };
  }
  if (imageAlt.length < 4 || imageAlt.length > 125) {
    return { ok: false, error: 'Le texte alternatif doit contenir entre 4 et 125 caractères.' };
  }

  const features = parseFeatures(input.features);
  if (features.length === 0) {
    return { ok: false, error: 'Ajoutez au moins une fonctionnalité.' };
  }

  return {
    ok: true,
    value: {
      id,
      name,
      category,
      description,
      url,
      imageSrc,
      imageAlt,
      icon: asIcon(input.icon),
      features,
      sortOrder: Number.isFinite(input.sortOrder) ? Math.round(input.sortOrder) : 0,
      isActive: Boolean(input.isActive),
      ctaLabel: ctaLabel.slice(0, 40),
      secondaryLinks: [],
    },
  };
}
