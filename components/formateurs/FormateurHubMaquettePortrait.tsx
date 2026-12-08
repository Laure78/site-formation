import Image from 'next/image';
import { FormateurPortraitView } from '@/components/formateurs/FormateurPortrait';
import {
  FORMATEUR_MAQUETTE_HUB_DEFAULT_OBJECT_POSITION,
  FORMATEUR_MAQUETTE_HUB_PHOTO_BAND,
  FORMATEUR_MAQUETTE_HUB_PORTRAIT_FRAME,
  FORMATEUR_MAQUETTE_HUB_PORTRAIT_IMAGE,
} from '@/lib/formateurs/formateur-showcase-portrait';
import type { FormateurPortrait } from '@/lib/formateurs/types';
import { cn } from '@/lib/cn';

type Props = {
  portrait: FormateurPortrait;
  alt: string;
  priority?: boolean;
  className?: string;
};

/**
 * Portrait hub maquette — même cadre 7:9, même cadrage pour tous les profils.
 */
export function FormateurHubMaquettePortrait({
  portrait,
  alt,
  priority = false,
  className,
}: Props) {
  return (
    <div className={cn(FORMATEUR_MAQUETTE_HUB_PHOTO_BAND, className)}>
      {portrait.kind === 'photo' ? (
        <div className={FORMATEUR_MAQUETTE_HUB_PORTRAIT_FRAME}>
          <Image
            src={portrait.src}
            alt={alt}
            fill
            className={FORMATEUR_MAQUETTE_HUB_PORTRAIT_IMAGE}
            style={{
              objectPosition:
                portrait.objectPosition ?? FORMATEUR_MAQUETTE_HUB_DEFAULT_OBJECT_POSITION,
            }}
            sizes="(max-width: 768px) 45vw, (max-width: 1200px) 30vw, 280px"
            priority={priority}
          />
        </div>
      ) : (
        <FormateurPortraitView
          portrait={portrait}
          shape="portrait"
          priority={priority}
          className="!w-full !max-w-[min(72%,13.25rem)] !h-auto shadow-[inset_0_0_0_1px_rgba(16,25,54,0.08)]"
        />
      )}
    </div>
  );
}