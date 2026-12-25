import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import type { ReactNode } from 'react';

type BlogHeroProps = {
  children?: ReactNode;
};

export function BlogHero({ children }: BlogHeroProps) {
  return (
    <section className="blog-index__hero" aria-labelledby="blog-hero-title">
      <div className="blog-index__hero-inner">
        <p className="blog-index__label">
          <span className="blog-index__label-dot" aria-hidden="true" />
          Le blog OFC
        </p>
        <h1 id="blog-hero-title" className="blog-index__h1">
          <PublicHeroTitleText title="Des méthodes pour vos métiers. Des articles IA concrets." />
        </h1>
        <p className="blog-index__lead">
          Devis, DCE, mémoire technique, comptes rendus de chantier : des articles concrets pour
          passer de la curiosité à la pratique — puis réserver un rendez-vous découverte si vous voulez
          former votre équipe en présentiel en Île-de-France.
        </p>
        {children}
      </div>
    </section>
  );
}
