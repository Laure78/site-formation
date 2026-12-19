'use client';

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useTransition,
  type ReactNode,
} from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import type { BlogCategoryId } from '@/lib/blog';
import type { BlogCardData } from '@/lib/blog-index-card';
import { CategoryChips, type CategoryChipOption } from '@/components/blog/CategoryChips';
import { BlogCard } from '@/components/blog/BlogCard';
import { BlogCta } from '@/components/blog/BlogCta';
import { BlogHero } from '@/components/blog/BlogHero';
import { Marquee } from '@/components/blog/Marquee';
import { TrustLogosBand } from '@/components/landing/TrustLogosBand';

const PAGE_SIZE = 12;
const CTA_AFTER_INDEX = 3; // après la 4e carte (0-based)

function isBlogCategoryId(
  value: string | null,
  options: CategoryChipOption[]
): value is BlogCategoryId {
  if (!value) return false;
  return options.some((o) => o.id === value);
}

type BlogListingClientProps = {
  cards: BlogCardData[];
  categories: CategoryChipOption[];
  initialCategory: BlogCategoryId | null;
};

export function BlogListingClient({
  cards,
  categories,
  initialCategory,
}: BlogListingClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  const paramCat = searchParams.get('categorie');
  const activeId: BlogCategoryId | null = isBlogCategoryId(paramCat, categories)
    ? paramCat
    : initialCategory && isBlogCategoryId(initialCategory, categories)
      ? initialCategory
      : null;

  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const loadMoreFocusSlug = useRef<string | null>(null);

  const filtered = useMemo(() => {
    if (!activeId) return cards;
    return cards.filter((c) => c.categoryId === activeId);
  }, [cards, activeId]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
    loadMoreFocusSlug.current = null;
  }, [activeId]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;
  const showCta = filtered.length >= 4;
  const newestSlug = cards[0]?.slug ?? null;

  const setCategory = useCallback(
    (id: BlogCategoryId | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (id) params.set('categorie', id);
      else params.delete('categorie');
      const qs = params.toString();
      startTransition(() => {
        router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
      });
    },
    [pathname, router, searchParams]
  );

  const handleLoadMore = () => {
    const nextFirst = filtered[visibleCount];
    if (nextFirst) loadMoreFocusSlug.current = nextFirst.slug;
    setVisibleCount((n) => Math.min(n + PAGE_SIZE, filtered.length));
  };

  useEffect(() => {
    const slug = loadMoreFocusSlug.current;
    if (!slug) return;
    const el = document.getElementById(`blog-card-${slug}`);
    if (el) {
      el.focus();
      loadMoreFocusSlug.current = null;
    }
  }, [visibleCount, filtered]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nodes = document.querySelectorAll<HTMLElement>('.blog-index-card.is-reveal');
    if (reduce) {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          const idx = Number(el.dataset.revealIndex ?? '0');
          window.setTimeout(() => {
            el.classList.add('is-visible');
          }, Math.min(idx, 5) * 60);
          observer.unobserve(el);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );

    nodes.forEach((n) => {
      if (!n.classList.contains('is-visible')) observer.observe(n);
    });

    return () => observer.disconnect();
  }, [visible, activeId]);

  return (
    <>
      <BlogHero>
        <CategoryChips options={categories} activeId={activeId} onChange={setCategory} />
      </BlogHero>

      <TrustLogosBand />

      <Marquee />

      <div className="blog-index__main">
        <div className="blog-index__list-head">
          <h2 className="blog-index__list-title">Derniers articles</h2>
          <p className="blog-index__list-count">
            {filtered.length.toString().padStart(2, '0')} articles
          </p>
        </div>

        <div className="blog-index__grid">
          {filtered.length === 0 ? (
            <div className="blog-index__empty" role="status">
              <p>Aucun article dans cette catégorie pour l&apos;instant.</p>
              <button
                type="button"
                className="blog-index__empty-btn"
                onClick={() => setCategory(null)}
              >
                Voir tous les articles
              </button>
            </div>
          ) : (
            visible.flatMap((article, index) => {
              const nodes: ReactNode[] = [
                <BlogCard
                  key={article.slug}
                  article={article}
                  isNewest={article.slug === newestSlug && activeId === null}
                  revealIndex={index}
                  focusId={`blog-card-${article.slug}`}
                />,
              ];
              if (showCta && index === CTA_AFTER_INDEX) {
                nodes.push(<BlogCta key="blog-index-cta" />);
              }
              return nodes;
            })
          )}
        </div>

        {hasMore ? (
          <div className="blog-index__load-more-wrap">
            <button type="button" className="blog-index__load-more" onClick={handleLoadMore}>
              Charger plus d&apos;articles
            </button>
          </div>
        ) : null}
      </div>
    </>
  );
}
