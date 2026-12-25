'use client';

import { CtaDevis } from '@/components/CtaDevis';
import { CtaVisio } from '@/components/CtaVisio';
import { trackProfilEvent } from '@/lib/ga4-profils';

type ProfilConversionCtasProps = {
  devisHref: string;
  bookingSrc: string;
  profile: string;
  src: string;
};

/** CTA canoniques devis / RDV + événements profil. */
export function ProfilConversionCtas({
  devisHref,
  bookingSrc,
  profile,
  src,
}: ProfilConversionCtasProps) {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <CtaDevis
        href={devisHref}
        onClick={() =>
          trackProfilEvent('profile_quote_click', { profile, src, cta: 'devis' })
        }
      />
      <CtaVisio
        src={bookingSrc}
        variant="secondary"
        onClick={() =>
          trackProfilEvent('profile_booking_click', { profile, src, cta: 'rdv' })
        }
      />
    </div>
  );
}
