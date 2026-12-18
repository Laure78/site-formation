/**
 * Section accueil « Comment se déroule une formation ».
 * // À VALIDER PAR LAURE
 */

export const METHODE_SECTION = {
  // À VALIDER PAR LAURE
  eyebrow: 'Méthode',
  // À VALIDER PAR LAURE
  title: 'Comment se déroule une formation',
  // À VALIDER PAR LAURE
  steps: [
    {
      id: '01',
      title: 'Comprendre vos documents et vos métiers',
      body: 'Nous partons de vos dossiers réels — devis, DCE, comptes rendus — pour cadrer les usages utiles à votre équipe.',
    },
    {
      id: '02',
      title: 'Pratiquer en présentiel sur vos propres dossiers',
      body: 'En session, chaque participant travaille sur ses documents. ChatGPT et Claude, méthode CRAFT, relecture humaine systématique.',
    },
    {
      id: '03',
      title: 'Repartir avec vos prompts et vos méthodes',
      body: 'Vous repartez avec des prompts adaptés, une méthode claire et des exemples prêts à réutiliser au bureau ou sur chantier.',
    },
  ],
} as const;
