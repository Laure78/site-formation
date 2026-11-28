/**
 * Bibliothèque P01–P10 — guides conducteur de travaux V9 (identique Claude / ChatGPT).
 * Texte aligné sur le guide PDF V9 (28/11/2026) — page « 10 prompts chantier ».
 */
export type GuideConducteurPrompt = {
  readonly code: string;
  readonly titre: string;
  readonly texte: string;
};

export const GUIDE_CONDUCTEUR_PROMPTS: readonly GuideConducteurPrompt[] = [
  {
    code: 'P01',
    titre: 'CR de chantier',
    texte:
      'Rédige le CR n° [x] du chantier [nom] à partir de mes notes jointes : présents, avancement par lot, observations, tableau des actions (responsable, échéance). N\'invente rien, écris « À confirmer » si besoin.',
  },
  {
    code: 'P02',
    titre: 'Constat de retard',
    texte:
      'Rédige un courrier de constat de retard à [entreprise] pour le lot [x] : engagement initial [date], constat daté, impact sur les lots suivants, planning de rattrapage sous 48 h. Ton ferme, 1 page.',
  },
  {
    code: 'P03',
    titre: 'Réponse à un riverain',
    texte:
      'Réponds à cette réclamation de riverain (bruit, poussière) : remerciement, mesures prises, horaires du chantier, contact direct. Ton courtois et rassurant, 10 lignes max.',
  },
  {
    code: 'P04',
    titre: 'Synthèse de CCTP',
    texte:
      "Synthétise ce CCTP en 1 page : contraintes d'exécution, points d'arrêt, essais, documents à fournir, pièges pour le chantier. Cite l'article pour chaque point.",
  },
  {
    code: 'P05',
    titre: 'Préparer la réunion de chantier',
    texte:
      "À partir du dernier CR joint, prépare l'ordre du jour de la réunion du [date] : points non soldés par entreprise, décisions à prendre, documents à demander.",
  },
  {
    code: 'P06',
    titre: 'Comparer des devis',
    texte:
      "Compare ces 3 devis de [location d'échafaudage] en tableau : prix, durée, montage/démontage, transport, assurances, exclusions. Signale ce qui manque pour comparer à périmètre égal.",
  },
  {
    code: 'P07',
    titre: 'Trame de PPSPS',
    texte:
      'Prépare la trame du PPSPS du chantier [nom] à partir de la fiche chantier jointe : intervenants, phasage, risques par tâche, mesures de prévention. Laisse en [À compléter] ce que tu ne sais pas.',
  },
  {
    code: 'P08',
    titre: 'Suivi des réserves',
    texte:
      'Transforme ce PV de réception en tableau de suivi des réserves : n°, localisation, lot, description, entreprise, date limite, statut. Puis rédige le mail de relance par entreprise.',
  },
  {
    code: 'P09',
    titre: 'Relance DOE',
    texte:
      "Rédige un mail de relance aux entreprises qui n'ont pas remis leur DOE : liste des pièces manquantes par lot (tableau joint), date limite [date], rappel de la retenue de garantie. Ton professionnel.",
  },
  {
    code: 'P10',
    titre: 'Accueil sécurité',
    texte:
      "Prépare 8 slides d'accueil sécurité pour le chantier [nom] : règles du site, EPI, circulation, zones interdites, urgences, contacts. Phrases courtes, lisibles par des compagnons.",
  },
] as const;