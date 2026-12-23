import Link from 'next/link';

export function AoPagination({
  page,
  pageCount,
  total,
  prevHref,
  nextHref,
}: {
  page: number;
  pageCount: number;
  total: number;
  prevHref: string | null;
  nextHref: string | null;
}) {
  if (total === 0 || pageCount <= 1) return null;

  const linkClass =
    'inline-flex min-h-10 items-center justify-center rounded-ofc-sm px-3 text-sm font-semibold text-ofc-accent ring-1 ring-inset ring-ofc-border transition-colors hover:bg-ofc-accent-soft';
  const disabledClass =
    'inline-flex min-h-10 cursor-not-allowed items-center justify-center rounded-ofc-sm px-3 text-sm font-semibold text-ofc-ink-subtle ring-1 ring-inset ring-ofc-border opacity-60';

  return (
    <nav
      className="flex flex-wrap items-center justify-between gap-3 border-t border-ofc-border px-4 py-3 sm:px-5"
      aria-label="Pagination des avis"
    >
      <p className="text-sm text-ofc-ink-muted">
        Page {page} sur {pageCount} · {total} consultation{total > 1 ? 's' : ''}
      </p>
      <div className="flex items-center gap-2">
        {prevHref ? (
          <Link href={prevHref} className={linkClass} aria-label="Page précédente">
            Précédent
          </Link>
        ) : (
          <span className={disabledClass} aria-disabled="true">
            Précédent
          </span>
        )}
        {nextHref ? (
          <Link href={nextHref} className={linkClass} aria-label="Page suivante">
            Suivant
          </Link>
        ) : (
          <span className={disabledClass} aria-disabled="true">
            Suivant
          </span>
        )}
      </div>
    </nav>
  );
}
