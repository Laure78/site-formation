import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Users, MapPin, Award } from 'lucide-react';
import { OFC_CTA_PRIMARY, OFC_CTA_SECONDARY } from '@/lib/ofc-interaction-classes';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import {
  PUBLIC_HERO_ACTIONS,
  PUBLIC_HERO_COPY,
  PUBLIC_HERO_EYEBROW,
  PUBLIC_HERO_GRID,
  PUBLIC_HERO_H1,
  PUBLIC_HERO_IMAGE,
  PUBLIC_HERO_IMAGE_FRAME,
  PUBLIC_HERO_INNER,
  PUBLIC_HERO_LEAD,
  PUBLIC_HERO_MEDIA,
} from '@/lib/public-hero-frame';

const TRUST = [
  { Icon: MapPin, label: 'Présentiel en Île-de-France' },
  { Icon: Users, label: 'Petits groupes de 5 à 12' },
  { Icon: Award, label: 'Organisme certifié Qualiopi' },
] as const;

export function DatesLieuxHero() {
  return (
    <PublicHeroFrame labelledBy="dates-lieux-h1">
      <div className={`${PUBLIC_HERO_INNER} ${PUBLIC_HERO_GRID}`}>
        <div className={PUBLIC_HERO_COPY}>
          <p className={PUBLIC_HERO_EYEBROW}>Formations IA BTP · Île-de-France</p>
          <h1 id="dates-lieux-h1" className={PUBLIC_HERO_H1}>
              <PublicHeroTitleText title="Des sessions en Île-de-France. Des dates de formation IA BTP." />
            </h1>
          <p className="mt-4 max-w-xl rounded-xl border border-[#E2E8F0] bg-white/90 px-4 py-3 text-sm leading-relaxed text-slate-700 md:text-base">
            Laure Olivié (organisme de formation Laure Olivié) liste ici les sessions collectives confirmées en présentiel en
            Île-de-France — données catalogue Qualiopi, sans date fictive.
          </p>
          <p className={PUBLIC_HERO_LEAD}>
            Des formations pratiques pour les équipes des PME du bâtiment et des travaux publics.
          </p>
          <div className={PUBLIC_HERO_ACTIONS}>
            <a
              href="#prochaines-sessions"
              className={`${OFC_CTA_PRIMARY} inline-flex min-h-11 items-center justify-center gap-2 rounded-[8px] px-6 py-3 text-sm font-semibold md:text-base`}
            >
              Voir les sessions
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
            </a>
            <Link
              href="#proposer-date"
              className={`${OFC_CTA_SECONDARY} inline-flex min-h-11 items-center justify-center gap-2 rounded-[8px] border-2 border-[#377CF3] px-6 py-3 text-sm font-semibold text-[#377CF3] hover:bg-[#F8FAFF] md:text-base`}
            >
              Proposer une date
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
            </Link>
          </div>
        </div>

        <figure className={PUBLIC_HERO_MEDIA}>
          <div className={`${PUBLIC_HERO_IMAGE_FRAME} aspect-[16/10] w-full`}>
            <Image
              src="/images/dates-lieux/formation-ia-btp-hero.webp"
              alt="Professionnels du BTP en formation IA autour d’un ordinateur portable et de plans — présentiel Île-de-France"
              fill
              priority
              className={PUBLIC_HERO_IMAGE}
              sizes="(max-width: 1024px) 90vw, 480px"
            />
          </div>
        </figure>
      </div>

      <div className="border-y border-[#E2E8F0] bg-[#F0F6FF]">
        <ul className="ofc-px mx-auto flex max-w-[80rem] flex-col gap-4 py-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-10">
          {TRUST.map(({ Icon, label }) => (
            <li key={label} className="flex items-center gap-2.5 text-sm font-semibold text-[#101936]">
              <Icon className="h-5 w-5 text-[#377CF3]" strokeWidth={1.75} aria-hidden />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </PublicHeroFrame>
  );
}
