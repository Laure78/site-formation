/**
 * Cadre graphique du Hero `/cas-clients` — valeurs reprises telles quelles.
 * Modification visuelle uniquement : pas de contenu, CTA ni SEO ici.
 */
import { OFC_EYEBROW } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER } from '@/lib/ofc-section-classes';

/** Fond + dégradé du bandeau de référence. */
export const PUBLIC_HERO_SECTION =
  'relative overflow-hidden scroll-mt-[var(--site-header-height)] bg-gradient-to-br from-[#EAF3FF] via-[#F5F9FF] to-white ofc-px';

/** Halo radial identique à `/cas-clients`. */
export const PUBLIC_HERO_MESH_STYLE = {
  backgroundImage:
    'radial-gradient(ellipse 80% 60% at 85% 20%, rgba(55,124,243,0.14), transparent 55%)',
} as const;

export const PUBLIC_HERO_MESH_CLASS = 'pointer-events-none absolute inset-0 opacity-60';

/** Conteneur + rythme vertical de la référence. */
export const PUBLIC_HERO_INNER = `${OFC_SECTION_INNER} relative py-8 md:py-10 lg:py-12`;

/** Hero catalogue / outil — accès plus rapide aux résultats. */
export const PUBLIC_HERO_INNER_COMPACT = `${OFC_SECTION_INNER} relative py-6 md:py-7 lg:py-8`;

/** Grille deux colonnes (texte puis visuel). */
export const PUBLIC_HERO_GRID =
  'grid items-center gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10';

export const PUBLIC_HERO_COPY = 'ofc-hero-enter min-w-0';

export const PUBLIC_HERO_EYEBROW = `${OFC_EYEBROW} text-[#377CF3]`;

export const PUBLIC_HERO_H1 =
  'mt-3 font-display text-[1.75rem] font-bold leading-[1.15] tracking-tight text-[#0B1220] text-balance sm:text-4xl md:text-[2.45rem]';

export const PUBLIC_HERO_LEAD =
  'mt-3 max-w-lg text-base leading-relaxed text-[#475569] md:text-[1.05rem]';

/** Chapô plus large lorsque le Hero n’a pas de visuel. */
export const PUBLIC_HERO_LEAD_WIDE =
  'mt-3 max-w-3xl text-base leading-relaxed text-[#475569] md:text-[1.05rem]';

export const PUBLIC_HERO_META = 'mt-2.5 text-sm text-slate-500';

export const PUBLIC_HERO_ACTIONS =
  'mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center';

export const PUBLIC_HERO_MEDIA = 'relative mx-auto w-full max-w-md lg:max-w-lg';

/** Encadrement image — proportions laissées au visuel d’origine. */
export const PUBLIC_HERO_IMAGE_FRAME =
  'ofc-media-frame relative overflow-hidden rounded-[12px] shadow-[0_20px_50px_-24px_rgba(9,35,77,0.35)] ring-1 ring-[#DCE4EF]/80';

export const PUBLIC_HERO_IMAGE =
  'ofc-media-zoom h-full w-full object-cover object-center';
