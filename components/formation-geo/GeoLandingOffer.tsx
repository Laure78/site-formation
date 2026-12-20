import { MapPin, Users, Wallet, CalendarDays } from 'lucide-react';
import { OFC_TYPE_H2 } from '@/lib/ofc-interaction-classes';
import { OFC_SEC, OFC_SECTION_INNER } from '@/lib/ofc-section-classes';
import type { GeoLandingOfferCard } from '@/lib/geo-landing-config';

const ICONS = {
  publics: Users,
  modalites: CalendarDays,
  zone: MapPin,
  financement: Wallet,
} as const;

type Props = {
  cards: readonly GeoLandingOfferCard[];
  heading: string;
};

export function GeoLandingOffer({ cards, heading }: Props) {
  return (
    <section className={OFC_SEC.white} aria-labelledby="geo-offre-titre">
      <div className={OFC_SECTION_INNER}>
        <h2 id="geo-offre-titre" className={OFC_TYPE_H2}>
          {heading}
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((card) => {
            const Icon = ICONS[card.id as keyof typeof ICONS] ?? Users;
            return (
              <li
                key={card.id}
                className="rounded-[8px] border border-[#DAE3F0] bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,0.04)]"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] bg-[#EFF6FF] text-[#377CF3]">
                  <Icon className="h-5 w-5" aria-hidden strokeWidth={1.75} />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-[#0B1220]">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#42526B]">{card.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
