import Link from 'next/link';
import { Award, Building2, MapPin, Star, Users } from 'lucide-react';
import { PREUVES } from '@/lib/constants';
import { HERO_REASSURANCE_GOOGLE, HERO_REASSURANCE_QUALIOPI } from '@/lib/hero-reassurance-banner';
import { LINKS } from '@/lib/internal-links';
import { OFC_SECTION_INNER } from '@/lib/ofc-section-classes';

const ICON_CLASS = 'h-4 w-4';

export function GeoLandingReassurance() {
  const items = [
    {
      id: 'satisfaction',
      href: LINKS.indicateursResultats,
      icon: Users,
      label: `Satisfaction ${PREUVES.satisfaction} (${PREUVES.repondants} répondants)`,
    },
    {
      id: 'google',
      href: LINKS.avisClients,
      icon: Star,
      label: `Avis Google ${HERO_REASSURANCE_GOOGLE.ratingLabel} · ${HERO_REASSURANCE_GOOGLE.avisLabel}`,
    },
    {
      id: 'qualiopi',
      href: HERO_REASSURANCE_QUALIOPI.href,
      icon: Award,
      label: HERO_REASSURANCE_QUALIOPI.visible
        ? 'Organisme certifié Qualiopi'
        : 'Organisme de formation',
    },
    {
      id: 'btp',
      href: null,
      icon: Building2,
      label: 'Formations spécialisées BTP',
    },
    {
      id: 'presentiel',
      href: null,
      icon: MapPin,
      label: 'Formation en présentiel',
    },
  ] as const;

  return (
    <div className="border-y border-[#DCE4EF]/90 bg-[#F2F2F2]/80">
      <div className={`${OFC_SECTION_INNER} py-4 md:py-5`}>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {items.map((item) => {
            const Icon = item.icon;
            const inner = (
              <>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-white text-[#377CF3] shadow-sm ring-1 ring-[#DCE4EF]">
                  <Icon className={ICON_CLASS} aria-hidden strokeWidth={1.75} />
                </span>
                <span>{item.label}</span>
              </>
            );
            return (
              <li key={item.id}>
                {item.href ? (
                  <Link
                    href={item.href}
                    className="flex min-h-11 items-center gap-3 text-sm font-medium text-[#0B1220] hover:text-[#377CF3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
                  >
                    {inner}
                  </Link>
                ) : (
                  <p className="flex min-h-11 items-center gap-3 text-sm font-medium text-[#0B1220]">
                    {inner}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
