import Link from 'next/link';
import { GEO_LANDING_IDF_DEPARTEMENTS } from '@/lib/geo-landing-departements';
import { OFC_TYPE_H2, OFC_TYPE_LEAD } from '@/lib/ofc-interaction-classes';
import { OFC_SEC, OFC_SECTION_INNER } from '@/lib/ofc-section-classes';

type Props = {
  title: string;
  body: string;
  showDepartements: boolean;
};

export function GeoLandingTerritoire({ title, body, showDepartements }: Props) {
  return (
    <section className={OFC_SEC.muted} aria-labelledby="geo-territoire-titre">
      <div className={OFC_SECTION_INNER}>
        <h2 id="geo-territoire-titre" className={OFC_TYPE_H2}>
          {title}
        </h2>
        <p className={`mt-3 max-w-3xl ${OFC_TYPE_LEAD}`}>{body}</p>
        {showDepartements ? (
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {GEO_LANDING_IDF_DEPARTEMENTS.map((dept) => (
              <li key={dept.href}>
                <Link
                  href={dept.href}
                  className="flex min-h-11 items-center rounded-[8px] border border-[#DAE3F0] bg-white px-4 py-3 text-sm font-semibold text-[#0B1220] hover:border-[#377CF3]/40 hover:text-[#377CF3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
                >
                  {dept.label}
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
