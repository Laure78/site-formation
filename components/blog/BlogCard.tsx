import type { BlogCardData } from '@/lib/blog-index-card';
import { BlogPlanMotif } from '@/components/blog/BlogPlanMotif';

type BlogCardProps = {
  article: BlogCardData;
  isNewest?: boolean;
  revealIndex?: number;
  /** Attribut id pour le focus après « Charger plus ». */
  focusId?: string;
};

export function BlogCard({ article, isNewest = false, revealIndex, focusId }: BlogCardProps) {
  const revealClass =
    revealIndex != null && revealIndex < 6 ? ' is-reveal' : '';

  return (
    <a
      id={focusId}
      href={article.href}
      className={`blog-index-card${revealClass}`}
      tabIndex={0}
      data-reveal-index={revealIndex != null && revealIndex < 6 ? revealIndex : undefined}
    >
      <div className="blog-index-card__header">
        <BlogPlanMotif
          className="blog-index-card__motif"
          patternId={`blog-plan-grid-${article.slug}`}
        />
        {isNewest ? (
          <span className="blog-index-card__nouveau">
            <span className="blog-index-card__nouveau-dot" aria-hidden="true" />
            Nouveau
          </span>
        ) : null}
        <span className="blog-index-card__badge">{article.categoryLabel}</span>
        <div className="blog-index-card__header-bottom">
          <p className="blog-index-card__type">{article.contentTypeLabel}</p>
          <time className="blog-index-card__date" dateTime={article.date}>
            {article.dateLabel}
          </time>
        </div>
      </div>
      <div className="blog-index-card__body">
        <p className="blog-index-card__reading">{article.readingTimeLabel} de lecture</p>
        <h2 className="blog-index-card__title">{article.title}</h2>
        <p className="blog-index-card__excerpt">{article.excerpt}</p>
        <hr className="blog-index-card__sep" />
        <div className="blog-index-card__footer">
          <span className="blog-index-card__author">Par l&apos;équipe OFC</span>
          <span className="blog-index-card__read">
            Lire l&apos;article
            <span className="blog-index-card__arrow" aria-hidden="true">
              →
            </span>
          </span>
        </div>
      </div>
    </a>
  );
}
