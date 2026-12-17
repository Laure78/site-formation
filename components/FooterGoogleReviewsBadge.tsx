import { ExternalLinkAnchor } from '@/components/ExternalLink';
import { GoogleGLogo } from '@/components/avis-clients/GoogleGLogo';
import { SCHEMA_GOOGLE_REVIEWS_VIEW_URL } from '@/lib/schema-constants';

/** Pastille Avis Google — footer maquette (sans note inventée). */
export function FooterGoogleReviewsBadge() {
  return (
    <ExternalLinkAnchor
      href={SCHEMA_GOOGLE_REVIEWS_VIEW_URL}
      title="Consulter les avis Google sur la fiche organisme de formation Laure Olivié"
      className="inline-flex max-w-full items-center gap-2.5 rounded-lg bg-white px-3 py-2 shadow-sm ring-1 ring-ofc-border transition hover:bg-ofc-accent-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ofc-accent"
    >
      <GoogleGLogo size={18} className="shrink-0" />
      <span className="min-w-0 text-left">
        <span className="block text-xs font-semibold leading-tight text-[#101936]">Avis Google</span>
        <span className="block text-[11px] leading-snug text-[#101936]/70">Consulter nos avis</span>
      </span>
    </ExternalLinkAnchor>
  );
}
