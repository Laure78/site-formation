import { Linkedin } from 'lucide-react';
import { ExternalLinkAnchor } from '@/components/ExternalLink';
import { LINKEDIN_PROFILE_URL } from '@/lib/linkedin-profile';
import { OFC_CTA_PRIMARY } from '@/lib/ofc-interaction-classes';

const LINKEDIN_ARIA_ICON =
  'Profil LinkedIn de Laure Olivié (nouvel onglet)' as const;

const LINKEDIN_BUTTON_LABEL = 'Voir mon profil LinkedIn' as const;

type LinkedInButtonProps = {
  /** `icon` : icône seule (footer) · `button` : CTA avec libellé */
  variant: 'icon' | 'button';
  className?: string;
};

/**
 * Lien profil LinkedIn Laure Olivié — charte OFC (#377CF3), pas le bleu LinkedIn.
 */
export function LinkedInButton({ variant, className = '' }: LinkedInButtonProps) {
  if (variant === 'icon') {
    return (
      <ExternalLinkAnchor
        href={LINKEDIN_PROFILE_URL}
        aria-label={LINKEDIN_ARIA_ICON}
        title={LINKEDIN_ARIA_ICON}
        className={[
          'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white/90',
          'ring-1 ring-white/12 bg-white/8 transition-colors',
          'hover:bg-white/14 hover:text-white',
          'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <Linkedin size={24} strokeWidth={1.75} aria-hidden />
      </ExternalLinkAnchor>
    );
  }

  return (
    <ExternalLinkAnchor
      href={LINKEDIN_PROFILE_URL}
      title={`${LINKEDIN_BUTTON_LABEL} (nouvel onglet)`}
      className={[
        OFC_CTA_PRIMARY,
        'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <Linkedin className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
      {LINKEDIN_BUTTON_LABEL}
      <span className="sr-only"> (nouvel onglet)</span>
    </ExternalLinkAnchor>
  );
}
