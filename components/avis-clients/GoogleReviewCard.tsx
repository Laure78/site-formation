'use client';

import { useCallback, useId, useState } from 'react';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import type { GoogleReviewEntry } from '@/data/googleReviews';
import { AVIS_CLIENT_THEME_LABELS } from '@/data/googleReviews';
import { AvisClientScreenshotLightbox } from '@/components/avis-clients/AvisClientScreenshotLightbox';
import { OFC_CARD } from '@/lib/ofc-interaction-classes';
import { StarRating } from '@/components/avis-clients/StarRating';
import { GoogleGLogo } from '@/components/avis-clients/GoogleGLogo';
import { resolveGoogleReviewSourceLink } from '@/lib/avis-clients-review-links';
import { clampPhotoAlt } from '@/lib/image-alt';

type GoogleReviewCardProps = {
  review: GoogleReviewEntry;
};

/** Carte témoignage — texte HTML ou capture (pas les deux visuellement). */
export function GoogleReviewCard({ review }: GoogleReviewCardProps) {
  const [expanded, setExpanded] = useState(false);
  const textId = useId();
  const subtitle = [review.optionalRole, review.optionalCompany].filter(Boolean).join(' — ');
  const dateLabel = review.relativeTime?.trim() || review.date;
  const hasScreenshot = Boolean(review.screenshotSrc?.trim());
  const textContent = review.text.trim();
  const showText = textContent.length > 0 && !hasScreenshot;
  const isLong = textContent.length > 280;
  const { href: sourceHref, label: sourceLinkLabel } = resolveGoogleReviewSourceLink(review);
  const themeLabel = review.theme ? AVIS_CLIENT_THEME_LABELS[review.theme] : null;

  const toggle = useCallback(() => setExpanded((v) => !v), []);

  return (
    <article
      className={`${OFC_CARD} flex h-full flex-col border border-slate-200/90 bg-white p-6 shadow-[0_4px_20px_rgba(15,23,42,0.04)] transition hover:border-[#377CF3]/25 hover:shadow-[0_8px_28px_rgba(55,124,243,0.08)]`}
    >
      <header className="flex items-start gap-4">
        {review.profilePhotoUrl ? (
          <Image
            src={review.profilePhotoUrl}
            alt={clampPhotoAlt(`Portrait Google — ${review.author}`)}
            width={48}
            height={48}
            className="h-12 w-12 shrink-0 rounded-full object-cover"
            unoptimized
          />
        ) : (
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-sm font-bold text-[var(--accent)]"
            aria-hidden="true"
          >
            {review.initials}
          </div>
        )}
        <div className="min-w-0 flex-1">
          {review.authorUrl ? (
            <a
              href={review.authorUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Profil Google de ${review.author} (ouvre un nouvel onglet)`}
              className="font-semibold text-slate-900 hover:text-[var(--accent)]"
            >
              {review.author}
            </a>
          ) : (
            <p className="font-semibold text-slate-900">{review.author}</p>
          )}
          {subtitle ? <p className="mt-0.5 text-sm text-slate-600">{subtitle}</p> : null}
          {dateLabel ? <p className="mt-1 text-xs text-slate-500">{dateLabel}</p> : null}
        </div>
      </header>

      {themeLabel ? (
        <p className="mt-4">
          <span className="inline-block rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">
            {themeLabel}
          </span>
        </p>
      ) : null}

      <StarRating rating={review.rating} size={16} className="mt-4" />

      {hasScreenshot && review.screenshotSrc ? (
        <div className="mt-4 flex-1">
          <AvisClientScreenshotLightbox
            src={review.screenshotSrc}
            alt={
              review.screenshotAlt?.trim() ||
              clampPhotoAlt(`Capture d'avis Google — ${review.author}`)
            }
          />
        </div>
      ) : null}

      {showText ? (
        <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-700 md:text-base">
          <p
            id={textId}
            className={
              expanded || !isLong ? undefined : 'line-clamp-[5] [overflow-wrap:anywhere]'
            }
          >
            {review.text}
          </p>
          {isLong ? (
            <button
              type="button"
              onClick={toggle}
              className="mt-2 text-sm font-semibold text-[var(--accent)] hover:underline"
              aria-expanded={expanded}
              aria-controls={textId}
            >
              {expanded ? 'Réduire' : 'Lire la suite'}
            </button>
          ) : null}
        </blockquote>
      ) : null}

      <footer className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
        <div className="flex items-center gap-2">
          <GoogleGLogo size={14} />
          <p className="text-xs font-medium text-slate-500">Avis Google</p>
        </div>
        <a
          href={sourceHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
        >
          {sourceLinkLabel}
          <ExternalLink size={12} aria-hidden />
        </a>
      </footer>
    </article>
  );
}