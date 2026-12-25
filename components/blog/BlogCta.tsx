import Link from 'next/link';
import { BlogPlanMotif } from '@/components/blog/BlogPlanMotif';
import { LINKS } from '@/lib/internal-links';
import { buildPrendreRdvHref } from '@/lib/prendre-rdv-href';

export function BlogCta() {
  return (
    <aside className="blog-index-cta" aria-labelledby="blog-index-cta-title">
      <BlogPlanMotif className="blog-index-cta__motif" patternId="blog-plan-grid-cta" />
      <div className="blog-index-cta__inner">
        <h2 id="blog-index-cta-title" className="blog-index-cta__title">
          Passez de la lecture à la pratique.
        </h2>
        <p className="blog-index-cta__subtitle">
          Formations IA pour le BTP, en présentiel en Île-de-France et en intra à Bordeaux, Lyon,
          Nantes et Rennes. Prise en charge OPCO (Atlas, Constructys, OPCO EP) selon éligibilité.
        </p>
        <div className="blog-index-cta__actions">
          <Link
            href={buildPrendreRdvHref('blog-liste-cta')}
            className="blog-index-cta__btn blog-index-cta__btn--primary"
            data-cta="visio"
          >
            Réserver un rendez-vous de 15 min
          </Link>
          <Link
            href={LINKS.formations}
            className="blog-index-cta__btn blog-index-cta__btn--secondary"
          >
            Voir les formations
          </Link>
        </div>
      </div>
    </aside>
  );
}
