'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { cn } from '@/lib/cn';

type GuideEbookVisual = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type GuideEbookMockupVisualProps = {
  visual: GuideEbookVisual;
  variant?: 'hero' | 'compact';
  /** Hero plus large (landing guide Claude). */
  heroScale?: 'default' | 'large';
  priority?: boolean;
  className?: string;
  /** Inclinaison 3D au survol (désactivée si prefers-reduced-motion). */
  interactive?: boolean;
};

/** Mockup ebook 3D — flottement + halo + tilt léger (maquette guides BTP). */
export function GuideEbookMockupVisual({
  visual,
  variant = 'hero',
  heroScale = 'default',
  priority = false,
  className,
  interactive = true,
}: GuideEbookMockupVisualProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [motionOk, setMotionOk] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setMotionOk(!mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const onPointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (!interactive || !motionOk || !stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      setTilt({
        rotateX: py * -7,
        rotateY: px * 11,
      });
    },
    [interactive, motionOk],
  );

  const resetTilt = useCallback(() => {
    setTilt({ rotateX: 0, rotateY: 0 });
  }, []);

  const stageStyle =
    interactive && motionOk
      ? {
          transform: `perspective(880px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        }
      : undefined;

  const sizeClass =
    variant === 'hero'
      ? heroScale === 'large'
        ? 'guide-ebook-mockup--hero guide-ebook-mockup--hero-lg'
        : 'guide-ebook-mockup--hero max-w-[min(100%,24rem)]'
      : 'guide-ebook-mockup--compact max-w-[10.5rem]';

  const imageSizes =
    variant === 'hero'
      ? heroScale === 'large'
        ? '(max-width: 640px) 88vw, (max-width: 1024px) 42vw, 480px'
        : '(max-width: 1024px) 88vw, 384px'
      : '168px';

  return (
    <figure className={cn('guide-ebook-mockup relative mx-auto w-full', sizeClass, className)}>
      <div
        ref={stageRef}
        className={cn(
          'guide-ebook-mockup__stage relative touch-pan-y',
          variant === 'hero' ? 'guide-ebook-mockup--hero' : 'guide-ebook-mockup--compact',
        )}
        style={stageStyle}
        onPointerMove={onPointerMove}
        onPointerLeave={resetTilt}
        onPointerCancel={resetTilt}
      >
        <span className="guide-ebook-mockup__glow pointer-events-none" aria-hidden />
        <span className="guide-ebook-mockup__floor pointer-events-none" aria-hidden />
        <Image
          src={visual.src}
          alt={visual.alt}
          width={visual.width}
          height={visual.height}
          className="guide-ebook-mockup__book relative z-[1] h-auto w-full select-none"
          sizes={imageSizes}
          priority={priority}
          quality={variant === 'hero' ? 88 : 82}
          draggable={false}
        />
      </div>
    </figure>
  );
}