import Image from 'next/image';
import { SITE_BRAND_LOGO, SITE_LOGO_ALT } from '@/lib/photos';

const DEFAULT_CLASS =
  'h-8 w-auto max-w-[9.25rem] object-contain object-left sm:h-9 sm:max-w-[11rem]';

export function PlateformeBrandLogo({
  className = DEFAULT_CLASS,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={SITE_BRAND_LOGO.src}
      alt={SITE_LOGO_ALT}
      width={SITE_BRAND_LOGO.width}
      height={SITE_BRAND_LOGO.height}
      className={className}
      sizes="176px"
      priority={priority}
    />
  );
}
