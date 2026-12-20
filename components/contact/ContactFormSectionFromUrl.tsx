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

  return (
    <ContactFormSection
      initialObjet={initialObjet}
      formationHint={formationHint}
      initialMetier={initialMetier}
      initialLocation={initialLocation}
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