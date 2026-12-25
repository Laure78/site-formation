'use client';

import { ContactForm } from '@/components/contact/ContactForm';

type Props = {
  initialObjet?: string | null;
  formationHint?: string | null;
  initialMetier?: string | null;
  initialLocation?: string | null;
  initialMessage?: string | null;
  initialPeriod?: string | null;
  initialParticipants?: string | null;
  initialFormat?: string | null;
  simulateurSlug?: string | null;
  simulateurDuree?: string | null;
  initialProfile?: string | null;
  initialSrc?: string | null;
  /** Mise en page compacte — page Contact au-dessus du fold. */
  density?: 'default' | 'compact';
};

/** Formulaire contact — props serveur, sans Suspense / useSearchParams. */
export function ContactFormSection({
  initialObjet,
  formationHint,
  initialMetier,
  initialLocation,
  initialMessage,
  initialPeriod,
  initialParticipants,
  initialFormat,
  simulateurSlug,
  simulateurDuree,
  initialProfile,
  initialSrc,
  density = 'default',
}: Props) {
  const key = `${initialObjet ?? 'devis'}-${formationHint ?? ''}-${initialMetier ?? ''}-${initialLocation ?? ''}-${simulateurSlug ?? ''}-${initialParticipants ?? ''}-${initialProfile ?? ''}-${initialMessage ?? ''}-${initialPeriod ?? ''}`;
  return (
    <ContactForm
      key={key}
      initialObjet={initialObjet}
      formationHint={formationHint}
      initialMetier={initialMetier}
      initialLocation={initialLocation}
      initialMessage={initialMessage}
      initialPeriod={initialPeriod}
      initialParticipants={initialParticipants}
      initialFormat={initialFormat}
      simulateurSlug={simulateurSlug}
      simulateurDuree={simulateurDuree}
      initialProfile={initialProfile}
      initialSrc={initialSrc}
      density={density}
    />
  );
}
