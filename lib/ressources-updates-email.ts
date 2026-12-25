/** Opt-in « Recevoir les mises à jour par email » — hub `/ressources`. */

export const RESSOURCES_UPDATES_EMAIL_TAG = 'ressources-hub-updates' as const;

export const RESSOURCES_UPDATES_EMAIL_COPY = {
  title: 'Recevoir les mises à jour par email',
  lead: 'Le téléchargement reste libre. Laissez votre email si vous souhaitez être informé des prochaines versions de ces ressources.',
  emailLabel: 'Adresse email',
  consentLabel:
    'J’accepte de recevoir par email les mises à jour des ressources IA BTP de Laure Olivié. Je peux me désinscrire à tout moment.',
  privacyLinkLabel: 'Politique de confidentialité',
  submit: 'Recevoir les mises à jour',
  dismiss: 'Non merci',
  success: 'Merci. Vous recevrez les mises à jour par email.',
  errorGeneric: 'Enregistrement impossible pour le moment. Réessayez plus tard.',
} as const;
