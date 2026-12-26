import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { OFC_CTA_PRIMARY, OFC_CTA_SECONDARY } from '@/lib/ofc-interaction-classes';
import { CtaVisio } from '@/components/CtaVisio';
import { EstimerBudgetHeroLien } from '@/components/simulateur-cout/EstimerBudgetHeroLien';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import {
  PUBLIC_HERO_ACTIONS,
  PUBLIC_HERO_COPY,
  PUBLIC_HERO_EYEBROW,
  PUBLIC_HERO_H1,
  PUBLIC_HERO_INNER_COMPACT,
  PUBLIC_HERO_LEAD,
} from '@/lib/public-hero-frame';

export function FormationsCatalogueMaquetteHero() {
  return (
    <PublicHeroFrame labelledBy="formations-catalogue-hero-h1">
      <div id="formations-catalogue-hero" className={PUBLIC_HERO_INNER_COMPACT}>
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
            <EstimerBudgetHeroLien />
            <CtaVisio
              src="formations-catalogue-hero"
              variant="secondary"
              leadingAdornment={<CalendarDays className="h-4 w-4 shrink-0" aria-hidden />}
              className={`${OFC_CTA_SECONDARY} rounded-[8px] border-2 border-[#377CF3] px-6 py-3 text-sm font-semibold text-[#377CF3] shadow-sm hover:bg-[#F8FAFF] md:text-base`}
            />
          </div>
        </div>
      </div>
    </PublicHeroFrame>
  );
}
