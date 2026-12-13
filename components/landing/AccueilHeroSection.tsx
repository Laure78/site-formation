import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin, Play } from 'lucide-react';
import { LINKS } from '@/lib/internal-links';
import { OFC_TYPE_LEAD } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER } from '@/lib/ofc-section-classes';
import { ACCUEIL_HERO_LEAD, ACCUEIL_HERO_MODALITES_LIGNES } from '@/lib/accueil-config';
import { PHOTOS } from '@/lib/photos';
import { ACCUEIL_MAQUETTE_ICON_STROKE } from '@/components/landing/accueil/accueil-maquette-icons';
import {
  ACCUEIL_BTN_PRIMARY,
  ACCUEIL_BTN_SECONDARY,
} from '@/components/landing/accueil/accueil-maquette-buttons';
import { AccueilHeroAnimatedMesh } from '@/components/landing/AccueilHeroAnimatedMesh';
import { AccueilMaquetteEyebrow } from '@/components/landing/accueil/AccueilMaquetteSection';

const HERO = PHOTOS.accueilHeroEquipeBtp;

/** Hero accueil — composition 2 colonnes (texte + photo métier), fond clair. */
export function AccueilHeroSection() {
  return (
    <section
      id="accueil-hero"
      className="relative overflow-hidden bg-gradient-to-b from-[#EAF3FF] via-[#F5F9FF] to-white"
    >
      <div className="accueil-hero-glow pointer-events-none absolute -left-24 top-8 h-64 w-64 rounded-full bg-[#377CF3]/15 blur-3xl motion-reduce:hidden" aria-hidden />
      <AccueilHeroAnimatedMesh />
      <div className={`${OFC_SECTION_INNER} accueil-maquette__inner relative px-4 sm:px-6 lg:px-8`}>
        <div className="grid min-w-0 items-center gap-8 lg:grid-cols-[minmax(0,0.48fr)_minmax(0,0.52fr)] lg:gap-12">
          <div className="accueil-hero-content min-w-0 order-1">
            <AccueilMaquetteEyebrow>Formations professionnelles · BTP</AccueilMaquetteEyebrow>
            <h1 className="mt-1 font-display text-[clamp(1.75rem,1.15rem+1.85vw,2.875rem)] font-semibold leading-[1.12] tracking-tight text-[#081A3D] text-balance">
              Formations IA et parcours métiers pour les professionnels du BTP
            </h1>
            <p className={`${OFC_TYPE_LEAD} mt-4 max-w-xl`}>{ACCUEIL_HERO_LEAD}</p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <Link href="#accueil-formations-ia" data-cta="voir-formations" className={ACCUEIL_BTN_PRIMARY}>
                <Play className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                Voir les formations IA
              </Link>
              <Link
                href="#accueil-parcours-metiers"
                data-cta="parcours-metiers-hero"
                className={ACCUEIL_BTN_SECONDARY}
              >
                Découvrir les parcours métiers
                <ArrowRight className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
              </Link>
            </div>
            <div className="mt-4 flex gap-2.5 text-sm leading-snug text-ofc-ink-muted">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[#377CF3]"
                strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE}
                aria-hidden
              />
              <div className="min-w-0 space-y-1">
                {ACCUEIL_HERO_MODALITES_LIGNES.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
            <p className="mt-3 text-xs text-ofc-ink-muted">
              <Link href={LINKS.formationIleDeFrance} className="font-medium text-[#377CF3] hover:underline">
                Zones d&apos;intervention Île-de-France
              </Link>
            </p>
          </div>

          <div className="accueil-hero-aside relative order-2 min-w-0">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#F5F9FF] shadow-ofc-lg ring-1 ring-[#DAE3F0]">
              <Image
                src={HERO.src}
                alt={HERO.alt}
                width={HERO.width}
                height={HERO.height}
                priority
                sizes="(max-width: 1024px) 100vw, 54vw"
                className="h-full w-full object-cover object-center motion-safe:scale-[1.02]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
