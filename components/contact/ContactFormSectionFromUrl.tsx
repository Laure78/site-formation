'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ContactFormSection } from '@/components/contact/ContactFormSection';
import {
  profilContactPrefillMessage,
  profilContactRoleLabel,
  sanitizeContactFormation,
  sanitizeContactMetier,
  sanitizeContactObjet,
  sanitizeContactProfile,
  sanitizeContactSrc,
} from '@/lib/profils-contact-params';

function ContactFormSectionInner({ density }: { density: 'default' | 'compact' }) {
  const searchParams = useSearchParams();
  const initialObjet = sanitizeContactObjet(searchParams.get('objet'));
  const formationHint = sanitizeContactFormation(searchParams.get('formation'));
  const profile = sanitizeContactProfile(searchParams.get('profile'));
  const src = sanitizeContactSrc(searchParams.get('src'));
  const metierFromUrl = sanitizeContactMetier(searchParams.get('metier'));
  const initialMetier = metierFromUrl ?? (profile ? profilContactRoleLabel(profile) : null);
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
    : profile
      ? profilContactPrefillMessage(profile)
      : null;

  return (
    <ContactFormSection
      initialObjet={initialObjet}
      formationHint={formationHint}
      initialMetier={initialMetier}
      initialLocation={initialLocation}
      initialMessage={initialMessage}
      initialProfile={profile}
      initialSrc={src}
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
