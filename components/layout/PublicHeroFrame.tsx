import type { ReactNode } from 'react';
import {
  PUBLIC_HERO_INNER,
  PUBLIC_HERO_MESH_CLASS,
  PUBLIC_HERO_MESH_STYLE,
  PUBLIC_HERO_SECTION,
} from '@/lib/public-hero-frame';
import { cn } from '@/lib/cn';

type PublicHeroFrameProps = {
  children: ReactNode;
  labelledBy?: string;
  className?: string;
  as?: 'section' | 'header' | 'div';
};

/** Halo discret du Hero de référence `/cas-clients`. */
export function PublicHeroMesh() {
  return (
    <div
      className={PUBLIC_HERO_MESH_CLASS}
      aria-hidden
      style={PUBLIC_HERO_MESH_STYLE}
    />
  );
}

/**
 * Bandeau Hero — fond, dégradé et halo de `/cas-clients`.
 * Server Component : aucune logique client.
 */
export function PublicHeroFrame({
  children,
  labelledBy,
  className,
  as: Tag = 'section',
}: PublicHeroFrameProps) {
  return (
    <Tag
      className={cn(PUBLIC_HERO_SECTION, className)}
      aria-labelledby={labelledBy}
    >
      <PublicHeroMesh />
      {children}
    </Tag>
  );
}

/** Hero sans visuel — pages éditoriales (géo, satellites, guides). */
export function PublicHeroIntro({
  children,
  labelledBy,
  className,
  as = 'section',
}: PublicHeroFrameProps) {
  return (
    <PublicHeroFrame labelledBy={labelledBy} className={className} as={as}>
      <div className={PUBLIC_HERO_INNER}>{children}</div>
    </PublicHeroFrame>
  );
}
