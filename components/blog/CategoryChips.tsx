'use client';

import type { BlogCategoryId } from '@/lib/blog';

export type CategoryChipOption = {
  id: BlogCategoryId;
  label: string;
  count: number;
};

type CategoryChipsProps = {
  options: CategoryChipOption[];
  activeId: BlogCategoryId | null;
  onChange: (id: BlogCategoryId | null) => void;
};

export function CategoryChips({ options, activeId, onChange }: CategoryChipsProps) {
  return (
    <div className="blog-index__chips" role="group" aria-label="Filtrer par catégorie">
      <button
        type="button"
        className="blog-index__chip"
        aria-pressed={activeId === null}
        onClick={() => onChange(null)}
      >
        Tous
      </button>
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          className="blog-index__chip"
          aria-pressed={activeId === opt.id}
          onClick={() => onChange(opt.id)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
