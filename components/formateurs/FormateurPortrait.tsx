import Image from 'next/image';
import type { FormateurPortrait as Portrait } from '@/lib/formateurs/types';
import {
  FORMATEUR_SHOWCASE_PORTRAIT_FRAME,
  FORMATEUR_SHOWCASE_PORTRAIT_IMAGE,
} from '@/lib/formateurs/formateur-showcase-portrait';
import { cn } from '@/lib/cn';

type Props = {
  portrait: Portrait;
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** Photo type identité 7:9 — page hub formateurs ; `square` — cartes compactes. */
  shape?: 'circle' | 'portrait' | 'square';
  /** Remplit le cadre parent (fiche formateur) au lieu de la vignette 110–130 px. */
  fillFrame?: boolean;
  priority?: boolean;
};

const CIRCLE_SIZE = {
  xs: 'h-16 w-16 text-base sm:h-20 sm:w-20 sm:text-lg',
  sm: 'h-20 w-20 text-lg sm:h-[5.5rem] sm:w-[5.5rem] sm:text-xl',
  md: 'h-24 w-24 text-2xl',
  lg: 'h-28 w-28 text-3xl md:h-32 md:w-32',
} as const;

const PORTRAIT_SIZE =
  'w-[110px] shrink-0 aspect-[7/9] text-xl sm:w-[130px] sm:text-2xl';

const SQUARE_SIZE = 'h-20 w-20 shrink-0 text-lg sm:h-[88px] sm:w-[88px] sm:text-xl';

/**
 * Portrait photo ou avatar initiales.
 * `portrait` : cadrage 7:9, coins arrondis (hub /formateurs).
 */
export function FormateurPortraitView({
  portrait,
  className = '',
  size = 'md',
  shape = 'circle',
  fillFrame = false,
  priority = false,
}: Props) {
  const isPortraitShape = shape === 'portrait';
  const isSquareShape = shape === 'square';
  const box = fillFrame
    ? 'h-full w-full'
    : isSquareShape
      ? SQUARE_SIZE
      : isPortraitShape
        ? PORTRAIT_SIZE
        : CIRCLE_SIZE[size];
  const radius = isSquareShape || isPortraitShape ? 'rounded-lg' : 'rounded-full';

  if (portrait.kind === 'photo') {
    const frameClass = isPortraitShape
      ? cn(
          fillFrame
            ? 'relative h-full w-full overflow-hidden rounded-[10px] bg-[#F5F9FF]'
            : FORMATEUR_SHOWCASE_PORTRAIT_FRAME,
          fillFrame ? null : 'rounded-lg ring-1 ring-ofc-border',
          box,
          className,
        )
      : cn(
          'relative overflow-hidden bg-ofc-accent-soft ring-1 ring-ofc-border',
          radius,
          box,
          className,
        );

    return (
      <div className={frameClass}>
        <Image
          src={portrait.src}
          alt={portrait.alt}
          width={portrait.width}
          height={portrait.height}
          className={
            fillFrame
              ? 'h-full w-full object-cover object-center'
              : isPortraitShape
                ? FORMATEUR_SHOWCASE_PORTRAIT_IMAGE
                : 'h-full w-full object-cover'
          }
          style={{
            ...(portrait.objectPosition ? { objectPosition: portrait.objectPosition } : {}),
            ...(portrait.objectScale != null && portrait.objectScale !== 1
              ? { transform: `scale(${portrait.objectScale})` }
              : {}),
          }}
          sizes={
            fillFrame
              ? '(max-width: 640px) 88vw, 280px'
              : isSquareShape
                ? '88px'
                : isPortraitShape
                  ? '(max-width: 640px) 110px, 130px'
                  : size === 'lg'
                    ? '128px'
                    : size === 'md'
                      ? '96px'
                      : size === 'xs'
                        ? '80px'
                        : size === 'sm'
                          ? '(max-width: 640px) 80px, 88px'
                          : '64px'
          }
          loading={priority ? undefined : 'lazy'}
          priority={priority}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        'flex items-center justify-center bg-ofc-accent-soft font-display font-bold text-ofc-accent ring-1 ring-ofc-border',
        radius,
        box,
        className,
      )}
      role="img"
      aria-label={portrait.label}
    >
      <span aria-hidden>{portrait.initials}</span>
    </div>
  );
}
