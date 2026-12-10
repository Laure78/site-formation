import Image from 'next/image';
import { PHOTOS } from '@/lib/photos';

type AoHeroVariant = 'hub' | 'travaux' | 'archi_inge';

const VARIANT_PHOTO = {
  hub: PHOTOS.veilleAoHubHero2026,
  travaux: PHOTOS.veilleAoTravaux2026,
  archi_inge: PHOTOS.veilleAoArchiInge2026,
} as const;

/** Visuel éditorial sous le H1 — une image LCP max par page (`priority` sur le hub). */
export function AoHeroImage({
  variant,
  priority = false,
  className = '',
}: {
  variant: AoHeroVariant;
  priority?: boolean;
  className?: string;
}) {
  const photo = VARIANT_PHOTO[variant];
  return (
    <figure className={`mt-6 overflow-hidden rounded-[8px] ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        className="h-auto w-full object-cover"
        sizes="(max-width: 768px) 100vw, 768px"
        priority={priority}
        quality={75}
      />
    </figure>
  );
}
