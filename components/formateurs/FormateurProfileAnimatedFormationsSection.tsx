import Link from 'next/link';
import {
  getFormateurFormationsSectionAnchor,
  type FormateurProfile,
} from '@/lib/formateurs';
import { getFormateurFormationsGroupedByNiveau } from '@/lib/formateurs/formateur-formations-by-niveau';
import { cn } from '@/lib/cn';
import { OFC_LINK, OFC_TYPE_H2 } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER, ofcSectionClasses } from '@/lib/ofc-section-classes';

type Props = {
  formateur: FormateurProfile;
  /** Titre H2 — défaut « Formations animées ». */
  heading?: string;
  /** Paragraphe d’introduction sous le titre. */
  intro?: string;
  tone?: 'white' | 'muted';
};

/** Rubrique formations — intitulés et liens catalogue, regroupés par niveau (sans accordéon). */
export function FormateurProfileAnimatedFormationsSection({
  formateur,
  heading = 'Formations animées',
  intro,
  tone = 'muted',
}: Props) {
  const grouped = getFormateurFormationsGroupedByNiveau(formateur);
  if (grouped.length === 0) return null;

  const sectionId = getFormateurFormationsSectionAnchor(formateur.id);
  const headingId = `${formateur.id}-profile-formations-heading`;

  return (
    <section
      id={sectionId}
      className={cn(
        ofcSectionClasses({ tone, size: 'compact', divide: true }),
        sectionId && 'scroll-mt-[calc(var(--site-header-height,4rem)+0.5rem)]',
      )}
      aria-labelledby={headingId}
    >
      <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
        <h2 id={headingId} className={OFC_TYPE_H2}>
          {heading}
        </h2>
        {intro ? (
          <p className="mt-4 text-base leading-relaxed text-ofc-ink-muted text-pretty">{intro}</p>
        ) : null}
        <div className="mt-6 space-y-8">
          {grouped.map((group) => (
            <div key={group.niveau}>
              <h3 className="text-sm font-bold uppercase tracking-wide text-ofc-ink-muted">
                {group.label}
              </h3>
              <ul className="mt-3 space-y-3">
                {group.links.map((item) => (
                  <li key={item.key}>
                    <Link href={item.href} className={`${OFC_LINK} text-base font-semibold text-pretty`}>
                      {item.titre}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}