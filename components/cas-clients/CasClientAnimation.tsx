'use client';

import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

type CasClientAnimationProps = {
  src: string;
  poster: string;
  alt: string;
  width: number;
  height: number;
  ariaLabel: string;
};

/**
 * Vidéo décorative de fiche cas client.
 * Lecture à 40 % de visibilité ; une pause utilisateur n’est jamais relancée au défilement.
 */
export function CasClientAnimation({
  src,
  poster,
  alt,
  width,
  height,
  ariaLabel,
}: CasClientAnimationProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPausedRef = useRef(false);
  const reducedMotion = usePrefersReducedMotion();
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const syncPlaying = () => setPlaying(!video.paused);
    video.addEventListener('play', syncPlaying);
    video.addEventListener('pause', syncPlaying);

    const prefersReduced =
      reducedMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      video.pause();
      return () => {
        video.removeEventListener('play', syncPlaying);
        video.removeEventListener('pause', syncPlaying);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.intersectionRatio >= 0.4) {
          if (!userPausedRef.current) {
            void video.play().catch(() => {
              setPlaying(false);
            });
          }
        } else {
          video.pause();
        }
      },
      { threshold: [0, 0.4, 0.75] },
    );

    observer.observe(video);
    return () => {
      observer.disconnect();
      video.removeEventListener('play', syncPlaying);
      video.removeEventListener('pause', syncPlaying);
    };
  }, [reducedMotion]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedRef.current = false;
      void video.play().catch(() => {
        setPlaying(false);
      });
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  };

  return (
    <div className="overflow-hidden rounded-[12px] border border-[#DAE3F0] bg-[#FDFDFD] shadow-[0_10px_28px_-20px_rgba(8,26,61,0.35)]">
      <video
        ref={videoRef}
        className="block h-auto w-full bg-[#FDFDFD]"
        muted
        loop
        playsInline
        preload="none"
        poster={poster}
        width={width}
        height={height}
        aria-label={ariaLabel}
        title={alt}
      >
        <source src={src} type="video/mp4" />
      </video>
      <div className="border-t border-[#DAE3F0] px-3 py-3">
        <button
          type="button"
          onClick={togglePlayback}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[8px] border border-[#DAE3F0] bg-white px-4 text-sm font-semibold text-[#081A3D] transition-[border-color,color] duration-200 hover:border-[#377CF3] hover:text-[#377CF3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
        >
          {playing ? 'Mettre en pause' : 'Lire l’animation'}
        </button>
      </div>
    </div>
  );
}
