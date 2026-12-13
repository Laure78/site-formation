/**
 * Campagne recrutement formateurs 2027 — module léger (Header / bandeau client).
 * Sans import tarifs / catalogue (évite le graphe client data/formations).
 * Contenu hero / candidature / FAQ : `lib/consultant-recruitment-content.ts`.
 */

/** Campagne recrutement formateurs catalogue 2027 — bandeau global + titres sections annonce. */
export const FORMATEUR_RECRUITMENT_2027_CAMPAIGN = {
  enabled: true,
  banner: {
    desktopMessage:
      'Recrutement 2027 — Vous connaissez le BTP et utilisez l’IA ? Devenez formateur indépendant en Île-de-France.',
    mobileMessage: 'Formateurs IA BTP : recrutement 2027',
    ctaLabel: 'Découvrir les missions',
  },
  sections: {
    missionsHeading: 'Les missions en bref',
    profilsHeading: 'Les profils recherchés',
    profilsHighlight: 'Au moins 2 ans d’expérience dans une entreprise du BTP sont obligatoires.',
    competencesHeading: 'Les compétences recherchées',
  },
} as const;
