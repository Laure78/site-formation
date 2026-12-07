'use client';

import Script from 'next/script';
import { ArrowRight } from 'lucide-react';
import { ACCUEIL_MAQUETTE_ICON_STROKE } from '@/components/landing/accueil/accueil-maquette-icons';
import { EXTERNAL_SITE_URLS } from '@/lib/external-site-urls';

const TALLY_EMBED_SRC = 'https://tally.so/widgets/embed.js';
const TALLY_PARCOURS_FORM_ID = '4a8xPo';

type WindowWithTally = Window & {
  Tally?: {
    openPopup: (formId: string, options?: Record<string, unknown>) => void;
  };
};

function isTallyEmbedReady(): boolean {
  if (typeof window === 'undefined') return false;
  return typeof (window as WindowWithTally).Tally?.openPopup === 'function';
}

type AccueilParcoursMetiersAlerteTallyProps = {
  className: string;
};

/** Bouton alerte ouverture parcours métiers — modal Tally, repli URL si embed indisponible. */
export function AccueilParcoursMetiersAlerteTally({ className }: AccueilParcoursMetiersAlerteTallyProps) {
  const fallbackUrl = EXTERNAL_SITE_URLS.parcoursMetiersAlerteOuverture;

  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    if (isTallyEmbedReady()) return;
    event.preventDefault();
    window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
  }

  return (
    <>
      <Script id="tally-embed-js" src={TALLY_EMBED_SRC} strategy="lazyOnload" />
      <button
        type="button"
        className={className}
        data-tally-open={TALLY_PARCOURS_FORM_ID}
        data-tally-layout="modal"
        data-tally-width="600"
        data-tally-emoji-animation="none"
        onClick={handleClick}
      >
        Être prévenu de l&apos;ouverture
        <ArrowRight className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
      </button>
    </>
  );
}