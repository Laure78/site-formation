'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ContactFormSection } from '@/components/contact/ContactFormSection';

function ContactFormSectionInner({ density }: { density: 'default' | 'compact' }) {
  const searchParams = useSearchParams();
  const initialObjet = searchParams.get('objet');
  const formationHint = searchParams.get('formation');
  const initialMetier = searchParams.get('metier');
  const initialLocation = searchParams.get('location');
  const initialParticipants = searchParams.get('participants');
  const initialFormat = searchParams.get('format');
  const simulateurSlug = searchParams.get('simulateur');
  const simulateurDuree = searchParams.get('duree');
  const fromSimulateur = searchParams.get('src') === 'simulateur-cout' && Boolean(simulateurSlug);

  const initialMessage = fromSimulateur
    ? [
        'Demande de devis issue du simulateur de coût de formation IA BTP.',
        formationHint ? `Formation : ${formationHint}` : null,
        simulateurDuree ? `Durée : ${simulateurDuree} h` : null,
        initialParticipants ? `Participants : ${initialParticipants}` : null,
        initialFormat === 'intra'
          ? 'Modalité : intra-entreprise'
          : initialFormat === 'inter'
            ? 'Modalité : session collective'
            : null,
        'Le budget pédagogique sera recalculé à partir du catalogue. Cette estimation n’est pas un devis.',
      ]
        .filter(Boolean)
        .join('\n')
    : null;

  return (
    <ContactFormSection
      initialObjet={initialObjet}
      formationHint={formationHint}
      initialMetier={initialMetier}
      initialLocation={initialLocation}
      initialMessage={initialMessage}
      initialParticipants={initialParticipants}
      initialFormat={initialFormat}
      simulateurSlug={simulateurSlug}
      simulateurDuree={simulateurDuree}
      density={density}
    />
  );
}

/** Lit les query params contact côté client pour préserver le SSG de `/contact`. */
export function ContactFormSectionFromUrl({
  density = 'compact',
}: {
  density?: 'default' | 'compact';
}) {
  return (
    <Suspense fallback={<ContactFormSection density={density} />}>
      <ContactFormSectionInner density={density} />
    </Suspense>
  );
}
