import Image from 'next/image';
import Link from 'next/link';
import { contactDevisHref } from '@/lib/contact-href';
import { LINKS } from '@/lib/internal-links';
import { OFC_TYPE_LEAD } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER } from '@/lib/ofc-section-classes';
import {
  ACCUEIL_HERO_EYEBROW,
  ACCUEIL_HERO_H1,
  ACCUEIL_HERO_LEAD,
  getAccueilChoixMetierCards,
} from '@/lib/accueil-config';
import { ACCUEIL_EN_BREF } from '@/lib/geo-pages-copy';
import {
  formatAnneesExperienceBTPCourt,
  formatNoteSatisfactionSur5,
  indicateursResultats,
} from '@/lib/data/indicateurs-resultats';
import { PHOTOS } from '@/lib/photos';
import { AccueilMaquetteEyebrow } from '@/components/landing/accueil/AccueilMaquetteSection';
import { CtaDevis } from '@/components/CtaDevis';
import {
  ACCUEIL_BTN_PRIMARY,
  ACCUEIL_BTN_SECONDARY,
} from '@/components/landing/accueil/accueil-maquette-buttons';

const HERO = PHOTOS.accueilHeroEquipeBtp;

function AccueilHeroProofs({ className }: { className?: string }) {
  const note = formatNoteSatisfactionSur5();
  return (
    <p className={className}>
      <span>Laure · {formatAnneesExperienceBTPCourt()} dans le BTP</span>
      <span aria-hidden className="text-[#94A3B8]">
        ·
      </span>
      <Link href={LINKS.indicateursResultats} className="font-medium text-[#155EDD] underline-offset-2 hover:underline">
        {note} · {indicateursResultats.nombreRepondants} répondants
      </Link>
      <span aria-hidden className="text-[#94A3B8]">
        ·
      </span>
      <span>Financement selon éligibilité</span>
    </p>
  );
}

/** Hero accueil — H1 unique, trois choix métier, photo à droite sur ordinateur. */
export function AccueilHeroSection() {
  const choix = getAccueilChoixMetierCards();

  return (
    <section
      id="accueil-hero"
      className="relative overflow-hidden bg-gradient-to-b from-[#EAF3FF] via-[#F5F9FF] to-white"
    >
      <div className={`${OFC_SECTION_INNER} accueil-maquette__inner relative mx-auto max-w-[75rem] px-4 sm:px-6 lg:px-8`}>
        <div className="grid min-w-0 items-start gap-8 py-6 sm:py-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 lg:py-10">
          <div className="accueil-hero-content min-w-0 order-1">
            <AccueilMaquetteEyebrow>{ACCUEIL_HERO_EYEBROW}</AccueilMaquetteEyebrow>
            <h1 className="mt-2 font-display text-[clamp(1.875rem,1.2rem+2vw,3.75rem)] font-semibold leading-[1.12] tracking-tight text-[#081A3D] text-balance">
              {ACCUEIL_HERO_H1}
            </h1>
            <p className={`${OFC_TYPE_LEAD} mt-4 max-w-xl text-[clamp(1rem,0.95rem+0.3vw,1.125rem)] leading-[1.5]`}>
              {ACCUEIL_HERO_LEAD}
            </p>
            <div className="mt-3 hidden max-w-xl md:block">
              <p className="text-xs font-bold uppercase tracking-wide text-[#377CF3]">En bref</p>
              <p className="mt-1 text-sm leading-relaxed text-ofc-ink-muted">{ACCUEIL_EN_BREF}</p>
            </div>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <Link
                href={`${LINKS.formations}#catalogue-formations`}
                data-cta="voir-formations"
                className={`${ACCUEIL_BTN_PRIMARY} min-h-11`}
              >
                Voir les formations
              </Link>
              <CtaDevis
                href={contactDevisHref()}
                variant="secondary"
                className={`${ACCUEIL_BTN_SECONDARY} min-h-11 max-lg:hidden`}
              />
            </div>
            <div className="mt-6 flex flex-col">
              <AccueilHeroProofs className="order-2 mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ofc-ink-muted lg:order-1 lg:mt-5" />
              <div className="order-1 mt-6 lg:order-2" id="accueil-choix-metier">
                <p className="font-display text-base font-bold text-[#081A3D]">Que voulez-vous faire avec l’IA ?</p>
                <ul className="mt-3 grid list-none gap-2.5">
                  {choix.map((carte) => (
                    <li key={carte.id}>
                      <Link
                        href={carte.href}
                        className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-[#DAE3F0] bg-white px-4 py-3 shadow-sm transition-colors hover:border-[#377CF3]/40 hover:bg-[#F8FAFF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
                      >
                        <span className="min-w-0">
                          <span className="block font-display text-sm font-bold text-[#081A3D]">{carte.task}</span>
                          <span className="mt-0.5 block text-xs text-ofc-ink-muted">{carte.theme}</span>
                        </span>
                        <span className="shrink-0 text-right text-xs font-semibold tabular-nums text-[#081A3D]">
                          {carte.duree} · {carte.tarifLine}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 sm:hidden">
                  <Link href={LINKS.datesEtLieux} className="text-sm font-semibold text-[#155EDD] hover:underline">
                    Voir les dates des sessions inter
                  </Link>
                </p>
              </div>
            </div>
          </div>

          <div className="accueil-hero-aside relative order-2 hidden min-w-0 lg:block">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#F5F9FF] shadow-ofc-lg ring-1 ring-[#DAE3F0]">
              <Image
                src={HERO.src}
                alt={HERO.alt}
                width={HERO.width}
                height={HERO.height}
                priority
                sizes="(max-width: 1024px) 0px, 48vw"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
