import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import Image from 'next/image';
import { ArrowRight, BarChart3, CalendarDays, MapPin, ShieldCheck } from 'lucide-react';
import { PHOTOS } from '@/lib/photos';
import { OFC_CTA_PRIMARY, OFC_CTA_SECONDARY } from '@/lib/ofc-interaction-classes';
import { CtaVisio } from '@/components/CtaVisio';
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

const REASSURANCE = [
  {
    id: 'qualiopi',
    label: 'Certifié Qualiopi',
    Icon: ShieldCheck,
  },
  {
    id: 'idf',
    label: 'Présentiel · intra en entreprise',
    Icon: MapPin,
  },
  {
    id: 'pratique',
    label: '70 % de pratique',
    Icon: BarChart3,
  },
] as const;

export function FormationsCatalogueMaquetteHero() {
  const visual = PHOTOS.formationsCatalogueHero2026;
  return (
    <PublicHeroFrame labelledBy="formations-catalogue-hero-h1">
      <div id="formations-catalogue-hero" className={`${PUBLIC_HERO_INNER} ${PUBLIC_HERO_GRID}`}>
        <div className={PUBLIC_HERO_COPY}>
          <p className={PUBLIC_HERO_EYEBROW}>Formations IA pour le BTP</p>
          <h1 id="formations-catalogue-hero-h1" className={PUBLIC_HERO_H1}>
              <PublicHeroTitleText title="Des formations IA pour le BTP. Des programmes concrets par métier." />
            </h1>
          <p className={PUBLIC_HERO_LEAD}>
            Devis, appels d&apos;offres, conduite de travaux : des formations concrètes et directement
            applicables.
          </p>
          <div className={PUBLIC_HERO_ACTIONS}>
            <a
              href="#catalogue-formations"
              className={`${OFC_CTA_PRIMARY} motion-safe:transition-transform motion-safe:duration-200 motion-safe:active:scale-[0.98] inline-flex min-h-11 items-center justify-center gap-2 rounded-[8px] px-6 py-3 text-sm font-semibold md:text-base`}
            >
              Découvrir les formations
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
            </a>
            <CtaVisio
              src="formations-catalogue-hero"
              variant="secondary"
              leadingAdornment={<CalendarDays className="h-4 w-4 shrink-0" aria-hidden />}
              className={`${OFC_CTA_SECONDARY} rounded-[8px] border-2 border-[#377CF3] px-6 py-3 text-sm font-semibold text-[#377CF3] shadow-sm hover:bg-[#F8FAFF] md:text-base`}
            />
          </div>
          <ul
            className="mt-10 grid max-w-lg grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4 lg:max-w-none"
            aria-label="Informations clés"
          >
            {REASSURANCE.map(({ id, label, Icon }) => (
              <li
                key={id}
                className="flex items-center gap-2.5 rounded-lg border border-[#E2E8F0]/80 bg-[#FAFBFC] px-3 py-2.5 text-xs font-semibold text-[#101936] sm:flex-col sm:items-start sm:gap-2 sm:border-0 sm:bg-transparent sm:p-0 sm:text-sm"
              >
                <Icon className="h-5 w-5 shrink-0 text-[#101936] opacity-90" strokeWidth={1.75} aria-hidden />
                <span className="leading-snug">{label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={PUBLIC_HERO_MEDIA}>
          <div className={`${PUBLIC_HERO_IMAGE_FRAME} aspect-[16/10] w-full`}>
            <Image
              src={visual.src}
              alt={visual.alt}
              width={visual.width}
              height={visual.height}
              className={`${PUBLIC_HERO_IMAGE} object-[center_35%]`}
              sizes="(max-width: 1024px) 90vw, 480px"
              priority
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
    </PublicHeroFrame>
  );
}
