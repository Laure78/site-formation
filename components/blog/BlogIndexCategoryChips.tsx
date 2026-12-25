'use client';

import { useCallback, useTransition } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import type { BlogCategoryId } from '@/lib/blog';
import { CategoryChips, type CategoryChipOption } from '@/components/blog/CategoryChips';

function isBlogCategoryId(
  value: string | null,
  options: CategoryChipOption[]
): value is BlogCategoryId {
  if (!value) return false;
  return options.some((o) => o.id === value);
}

type BlogIndexCategoryChipsProps = {
  categories: CategoryChipOption[];
  initialCategory: BlogCategoryId | null;
};

/** Filtres catégorie du hero `/blog` — hors du listing pour n’avoir qu’un H1. */
export function BlogIndexCategoryChips({
  categories,
  initialCategory,
}: BlogIndexCategoryChipsProps) {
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

  return (
    <CategoryChips options={categories} activeId={activeId} onChange={setCategory} />
  );
}

/** Fallback SSR : pastilles visibles, sans lecture de `useSearchParams`. */
export function BlogIndexCategoryChipsFallback({
  categories,
  initialCategory,
}: BlogIndexCategoryChipsProps) {
  return (
    <CategoryChips
      options={categories}
      activeId={initialCategory}
      onChange={() => undefined}
    />
  );
}
