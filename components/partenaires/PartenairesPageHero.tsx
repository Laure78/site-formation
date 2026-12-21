'use client';

import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CtaVisio } from '@/components/CtaVisio';
import {
  PARTENAIRES_PAGE_CLARIFICATION,
  PARTENAIRES_PAGE_H1,
  PARTENAIRES_PAGE_SUBTITLE,
} from '@/lib/partenaires-references-config';
import { LINKS } from '@/lib/internal-links';
import {
  PUBLIC_HERO_H1,
  PUBLIC_HERO_INNER,
  PUBLIC_HERO_LEAD,
  PUBLIC_HERO_MESH_CLASS,
  PUBLIC_HERO_MESH_STYLE,
  PUBLIC_HERO_SECTION,
} from '@/lib/public-hero-frame';

export function PartenairesPageHero() {
  return (
    <section
      className={PUBLIC_HERO_SECTION}
      aria-labelledby="partenaires-hero-title"
    >
      <div
        className={PUBLIC_HERO_MESH_CLASS}
        aria-hidden
        style={PUBLIC_HERO_MESH_STYLE}
      />
      <div className={`${PUBLIC_HERO_INNER} text-center`}>
        <h1
          id="partenaires-hero-title"
          className={`${PUBLIC_HERO_H1} mx-auto`}
        >
              <PublicHeroTitleText title={PARTENAIRES_PAGE_H1} />
            </h1>
        <p className={`${PUBLIC_HERO_LEAD} mx-auto max-w-3xl`}>
          {PARTENAIRES_PAGE_SUBTITLE}
        </p>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-[#64748B]">{PARTENAIRES_PAGE_CLARIFICATION}</p>
        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <CtaVisio
            src="partenaires-hero"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-semibold sm:w-auto"
          />
          <Link
            href={LINKS.formations}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-6 py-3 text-base font-semibold text-[#0F172A] hover:border-[#377CF3] hover:text-[#377CF3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
          >
            Voir les formations
            <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
