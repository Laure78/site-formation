import Image from 'next/image';
import { FormateurPortraitView } from '@/components/formateurs/FormateurPortrait';
import {
  FORMATEUR_MAQUETTE_HUB_DEFAULT_OBJECT_POSITION,
  FORMATEUR_MAQUETTE_HUB_PHOTO_BAND,
  FORMATEUR_MAQUETTE_HUB_PORTRAIT_BG_CLASS,
  FORMATEUR_MAQUETTE_HUB_PORTRAIT_FRAME,
  FORMATEUR_MAQUETTE_HUB_PORTRAIT_IMAGE,
  formateurHubMaquetteUsesCoverPortrait,
} from '@/lib/formateurs/formateur-showcase-portrait';
import type { FormateurId, FormateurPortrait } from '@/lib/formateurs/types';
import { cn } from '@/lib/cn';

type Props = {
  formateurId: FormateurId;
  portrait: FormateurPortrait;
  alt: string;
  priority?: boolean;
  className?: string;
};

/**
 * Portrait hub maquette — même cadre 7:9, même cadrage pour tous les profils.
 */
export function FormateurHubMaquettePortrait({
  formateurId,
  portrait,
  alt,
  priority = false,
  className,
}: Props) {
  const coverPortrait = formateurHubMaquetteUsesCoverPortrait(formateurId);

  return (
    <div className={cn(FORMATEUR_MAQUETTE_HUB_PHOTO_BAND, 'px-3 py-4 sm:px-4 sm:py-5', className)}>
      {portrait.kind === 'photo' ? (
        <div className={FORMATEUR_MAQUETTE_HUB_PORTRAIT_FRAME}>
          <div
            className={cn(
              'relative h-full w-full overflow-hidden',
              coverPortrait && 'scale-[1.08] motion-reduce:scale-100',
            )}
          >
            <Image
              src={portrait.src}
              alt={alt}
              fill
              className={cn(
                coverPortrait
                  ? 'h-full w-full object-cover object-center p-0'
                  : FORMATEUR_MAQUETTE_HUB_PORTRAIT_IMAGE,
              )}
              style={{
                objectPosition:
                  portrait.objectPosition ?? FORMATEUR_MAQUETTE_HUB_DEFAULT_OBJECT_POSITION,
                ...(portrait.objectScale != null && portrait.objectScale !== 1
                  ? { transform: `scale(${portrait.objectScale})` }
                  : {}),
              }}
              sizes="(max-width: 768px) 45vw, (max-width: 1200px) 30vw, 280px"
              priority={priority}
            />
          </div>
        </div>
      ) : (
        <FormateurPortraitView
          portrait={portrait}
          shape="portrait"
          priority={priority}
          className={`!h-auto !w-full !max-w-[min(48%,8.5rem)] ring-1 ring-[#DAE3F0] ${FORMATEUR_MAQUETTE_HUB_PORTRAIT_BG_CLASS}`}
        />
      )}
    </div>
  );
}