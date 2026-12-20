import Link from 'next/link';
import { QualiopiBadge } from '@/components/QualiopiLogo';
import {
  GEO_LANDING_FINANCEMENT_MENTION,
  GEO_LANDING_QUALIOPI_LINE,
} from '@/lib/geo-landing-config';
import { LINKS } from '@/lib/internal-links';
import { OFC_LINK, OFC_TYPE_H2 } from '@/lib/ofc-interaction-classes';
import { OFC_SEC, OFC_SECTION_INNER } from '@/lib/ofc-section-classes';

export function GeoLandingFinancement() {
  return (
    <section
      id="financement"
      className={`${OFC_SEC.white} scroll-mt-[calc(var(--site-header-height)+0.75rem)]`}
      aria-labelledby="geo-financement-titre"
    >
      <div className={OFC_SECTION_INNER}>
        <div className="rounded-[12px] border border-[#377CF3]/25 bg-[#F7F9FC] p-6 md:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="min-w-0 max-w-3xl">
              <h2 id="geo-financement-titre" className={OFC_TYPE_H2}>
                Financement
              </h2>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#42526B] md:text-base">
                <li>{GEO_LANDING_QUALIOPI_LINE}.</li>
                <li>Constructys pour les entreprises relevant de cet OPCO.</li>
                <li>
                  OPCO Atlas pour les bureaux d’études, l’ingénierie, la maîtrise d’œuvre et les
                  économistes de la construction, selon éligibilité.
                </li>
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-[#0B1220] md:text-base">
                {GEO_LANDING_FINANCEMENT_MENTION}
              </p>
              <p className="mt-4">
                <Link href={LINKS.financement} className={OFC_LINK}>
                  Financement et prise en charge des formations
                </Link>
              </p>
            </div>
            <QualiopiBadge size="lg" className="w-full max-w-[12rem] shrink-0" />
          </div>
        </div>
      </div>
    </section>
  );
}
