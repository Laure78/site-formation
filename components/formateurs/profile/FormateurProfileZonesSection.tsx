import Link from 'next/link';
import { CalendarDays, MapPin } from 'lucide-react';
import { FormateurProfileSectionHeading } from '@/components/formateurs/profile/FormateurProfileSectionHeading';
import type { FormateurProfile } from '@/lib/formateurs';
import {
  formatFormateurZonesLabel,
  FORMATEUR_ZONE_LABELS,
  getFormateurZonesIntervention,
} from '@/lib/formateurs/ia-formateurs-config';
import { getFormateurZoneLinks } from '@/lib/formateurs/formateur-zone-local-links';
import { OFC_LINK, OFC_TYPE_BODY } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER, ofcSectionClasses } from '@/lib/ofc-section-classes';
import { LINKS } from '@/lib/internal-links';

type Props = {
  formateur: FormateurProfile;
  headingId: string;
  title: string;
};

export function FormateurProfileZonesSection({ formateur, headingId, title }: Props) {
  const zones = getFormateurZonesIntervention(formateur);
  if (zones.length === 0) return null;

  const zoneLinks = getFormateurZoneLinks(zones, FORMATEUR_ZONE_LABELS);
  const zonesLine = formatFormateurZonesLabel(zones);
  const hasMetropoles = zones.some((z) => z !== 'idf');

  return (
    <section
      className={ofcSectionClasses({ tone: 'white', size: 'compact' })}
      aria-labelledby={headingId}
    >
      <div className={`${OFC_SECTION_INNER} max-w-6xl`}>
        <FormateurProfileSectionHeading id={headingId}>{title}</FormateurProfileSectionHeading>
        <ul className="mt-6 flex flex-wrap gap-2">
          {zoneLinks.map((zone) => (
            <li key={zone.id}>
              {zone.href ? (
                <Link
                  href={zone.href}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#DAE3F0] bg-white px-4 py-2 text-sm font-semibold text-[#101936] shadow-sm transition hover:border-[#377CF3]/40 hover:bg-[#F5F9FF]"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-[#377CF3]" aria-hidden />
                  {zone.label}
                </Link>
              ) : (
                <span className="inline-flex min-h-10 items-center rounded-full border border-slate-200/90 bg-[#F8FAFC] px-4 py-2 text-sm font-semibold text-slate-600">
                  {zone.label}
                </span>
              )}
            </li>
          ))}
        </ul>
        <p className={`${OFC_TYPE_BODY} mt-6 flex items-start gap-2 text-ofc-ink-muted`}>
          <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-[#377CF3]" aria-hidden />
          <span>
            Formations en présentiel — session collective et intra
            {hasMetropoles
              ? ' en Île-de-France, et intra sur demande dans les autres villes listées pour ce formateur.'
              : ' en Île-de-France, selon les programmes et disponibilités.'}
            {zonesLine ? ` Zones couvertes : ${zonesLine}.` : null}{' '}
            <Link href={LINKS.formationIleDeFrance} className={OFC_LINK}>
              Hub Île-de-France
            </Link>
          </span>
        </p>
      </div>
    </section>
  );
}