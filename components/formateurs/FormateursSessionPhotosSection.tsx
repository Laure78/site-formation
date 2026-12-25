import Image from 'next/image';
import { getFormateursSessionPhotosPubliees } from '@/lib/formateurs/equipe';
import { OFC_TYPE_H2 } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER, ofcSectionClasses } from '@/lib/ofc-section-classes';

/**
 * Photos de sessions — masqué tant qu’aucune photo avec accord écrit n’est fournie.
 */
export function FormateursSessionPhotosSection() {
  const photos = getFormateursSessionPhotosPubliees();
  if (photos.length === 0) return null;

  return (
    <section
      className={`${ofcSectionClasses({ tone: 'muted', size: 'default', divide: false })} bg-[#F8FAFC]`}
      aria-labelledby="formateurs-sessions-heading"
    >
      <div className={OFC_SECTION_INNER}>
        <h2 id="formateurs-sessions-heading" className={`${OFC_TYPE_H2} text-[#101936]`}>
          Sessions de formation
        </h2>
        <ul className="mt-6 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo) => (
            <li key={photo.src} className="overflow-hidden rounded-2xl border border-[#DAE3F0] bg-white">
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                className="aspect-[4/3] h-auto w-full object-cover"
                sizes="(max-width: 1024px) 100vw, 360px"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
