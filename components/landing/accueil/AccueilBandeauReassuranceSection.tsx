import { BadgeCheck, Building2, Coins, MapPin, Star } from 'lucide-react';
import { ACCUEIL_MAQUETTE_ICON_STROKE } from '@/components/landing/accueil/accueil-maquette-icons';
import { formatNoteSatisfactionSur5 } from '@/lib/data/indicateurs-resultats';
import { OFC_SECTION_INNER } from '@/lib/ofc-section-classes';
import { LINKS } from '@/lib/internal-links';
import { SITE } from '@/lib/site-config';
import Link from 'next/link';

const ITEMS = [
  {
    icon: Building2,
    title: SITE.marque,
    detail: 'Organisme de formation',
  },
  {
    icon: BadgeCheck,
    title: 'Certifié Qualiopi',
    detail: 'Actions de formation',
  },
  {
    icon: MapPin,
    title: '100 % présentiel',
    detail: 'Inter et intra',
  },
  {
    icon: Coins,
    title: 'Financement OPCO',
    detail: 'Selon éligibilité',
  },
  {
    icon: Star,
    title: 'Satisfaction',
    detail: `${formatNoteSatisfactionSur5()} / 5`,
  },
] as const;

/** Bandeau bleu clair — 5 preuves sous le hero. */
export function AccueilBandeauReassuranceSection() {
  return (
    <section
      className="border-y border-[#377CF3]/10 bg-[#EAF3FF] py-4 md:py-5"
      aria-label="Réassurance — organisme, Qualiopi, présentiel, financement, satisfaction"
    >
      <div className={`${OFC_SECTION_INNER} accueil-maquette__inner px-4 sm:px-6 lg:px-8`}>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-0">
          {ITEMS.map(({ icon: Icon, title, detail }) => (
            <li
              key={title}
              className="flex min-w-0 items-start gap-3 lg:border-l lg:border-[#377CF3]/15 lg:px-5 first:lg:border-l-0 first:lg:pl-0 last:lg:pr-0"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#377CF3] shadow-sm ring-1 ring-[#377CF3]/15">
                <Icon className="h-5 w-5" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-[#101936] md:text-[0.9375rem]">{title}</p>
                <p className="mt-0.5 text-xs leading-snug text-ofc-ink-muted md:text-sm">{detail}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-center text-xs text-ofc-ink-muted">
          <Link href={LINKS.indicateursResultats} className="font-medium text-[#377CF3] hover:underline">
            Voir les indicateurs de résultats
          </Link>
        </p>
      </div>
    </section>
  );
}
