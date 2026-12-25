'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ContactFormSection } from '@/components/contact/ContactFormSection';
import {
  profilContactPrefillMessage,
  profilContactRoleLabel,
  sanitizeContactDate,
  sanitizeContactFormation,
  sanitizeContactMetier,
  sanitizeContactObjet,
  sanitizeContactProfile,
  sanitizeContactSrc,
} from '@/lib/profils-contact-params';
import { formatSessionDateFr } from '@/lib/session-date-format';
import { buildSimulateurDevisPrefillMessage } from '@/lib/simulateur-cout/devis';
import {
  libelleSimulateurActivite,
  libelleSimulateurEffectifEntreprise,
  parseSimulateurActivite,
  parseSimulateurEffectifEntreprise,
} from '@/lib/simulateur-cout/opco-activite';

function ContactFormSectionInner({ density }: { density: 'default' | 'compact' }) {
  const searchParams = useSearchParams();
  const initialObjet = sanitizeContactObjet(searchParams.get('objet'));
  const formationHint = sanitizeContactFormation(searchParams.get('formation'));
  const sessionDate = sanitizeContactDate(searchParams.get('date'));
  const sessionDateLabel = sessionDate ? formatSessionDateFr(sessionDate) : null;
  const profile = sanitizeContactProfile(searchParams.get('profile'));
  const src = sanitizeContactSrc(searchParams.get('src'));
  const metierFromUrl = sanitizeContactMetier(searchParams.get('metier'));
  const initialMetier = metierFromUrl ?? (profile ? profilContactRoleLabel(profile) : null);
  const initialLocation = searchParams.get('location');
  const initialParticipants = searchParams.get('participants');
  const initialFormat = searchParams.get('format');
  const simulateurSlug = searchParams.get('simulateur');
  const simulateurDuree = searchParams.get('duree');
  const simulateurModalite = searchParams.get('modalite');
  const activite = parseSimulateurActivite(searchParams.get('activite'));
  const effectifEntreprise = parseSimulateurEffectifEntreprise(searchParams.get('effectif'));
  const fromSimulateur =
    searchParams.get('src') === 'simulateur-cout' &&
    Boolean(simulateurSlug || simulateurDuree || activite || effectifEntreprise);
  const modalitePrefill =
    simulateurModalite === 'intra' || initialFormat === 'intra'
      ? 'intra-entreprise'
      : simulateurModalite === 'collective' || initialFormat === 'inter'
        ? 'session collective'
        : null;
  const opcoPrefill = buildSimulateurDevisPrefillMessage({
    activiteLabel: activite ? libelleSimulateurActivite(activite) : null,
    effectifLabel: effectifEntreprise
      ? libelleSimulateurEffectifEntreprise(effectifEntreprise)
      : null,
  });

  const initialMessage = fromSimulateur
    ? [
        'Demande de devis issue du simulateur de coût de formation IA BTP.',
        formationHint ? `Formation : ${formationHint}` : null,
        simulateurDuree ? `Durée : ${simulateurDuree} h` : null,
        initialParticipants ? `Participants : ${initialParticipants}` : null,
        modalitePrefill ? `Modalité : ${modalitePrefill}` : null,
        opcoPrefill,
        'Le budget pédagogique sera recalculé à partir du catalogue. Cette estimation n’est pas un devis.',
      ]
        .filter(Boolean)
        .join('\n')
    : profile
      ? profilContactPrefillMessage(profile)
      : formationHint && sessionDateLabel
        ? `Inscription à la formation « ${formationHint} » — session du ${sessionDateLabel}.`
        : null;

  return (
    <ContactFormSection
      initialObjet={initialObjet}
      formationHint={formationHint}
      initialMetier={initialMetier}
      initialLocation={initialLocation}
      initialMessage={initialMessage}
      initialPeriod={sessionDateLabel}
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
