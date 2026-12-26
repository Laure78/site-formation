'use client';

import { requestCookieConsentDialog } from '@/lib/cookie-consent';

type FooterCookieButtonProps = {
  className?: string;
};

/** Rouvre le bandeau de consentement cookies (même mécanisme qu’avant la refonte). */
export function FooterCookieButton({ className }: FooterCookieButtonProps) {
  return (
    <button type="button" onClick={() => requestCookieConsentDialog()} className={className}>
      Gestion des cookies
    </button>
  );
}
