'use client';

import { useId, useState } from 'react';

const MARQUEE_ITEMS = [
  'Devis',
  'DCE',
  'Mémoire technique',
  'Comptes rendus',
  "Appels d'offres",
  'Qualiopi',
  'Constructys',
] as const;

function MarqueeGroup() {
  return (
    <div className="blog-index__marquee-group">
      {MARQUEE_ITEMS.map((item, index) => (
        <span key={`${item}-${index}`} className="blog-index__marquee-item">
          {item}
          <span className="blog-index__marquee-sep" aria-hidden="true">
            ·
          </span>
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  const [paused, setPaused] = useState(false);
  const labelId = useId();

  return (
    <div
      className={`blog-index__marquee${paused ? ' is-paused' : ''}`}
      role="region"
      aria-labelledby={labelId}
    >
      <p id={labelId} className="sr-only">
        Thématiques du blog : Devis, DCE, mémoire technique, comptes rendus, appels d&apos;offres,
        Qualiopi, Constructys
      </p>
      <div className="blog-index__marquee-track-wrap">
        <div className="blog-index__marquee-track" aria-hidden="true">
          <MarqueeGroup />
          <MarqueeGroup />
        </div>
      </div>
      <button
        type="button"
        className="blog-index__marquee-btn"
        aria-label={paused ? 'Reprendre le défilement' : 'Mettre en pause le défilement'}
        aria-pressed={paused}
        onClick={() => setPaused((v) => !v)}
      >
        {paused ? (
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
            <path fill="currentColor" d="M3 1.5v9l7.5-4.5L3 1.5z" />
          </svg>
        ) : (
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
            <rect x="2" y="1.5" width="2.5" height="9" rx="0.5" fill="currentColor" />
            <rect x="7.5" y="1.5" width="2.5" height="9" rx="0.5" fill="currentColor" />
          </svg>
        )}
      </button>
    </div>
  );
}
