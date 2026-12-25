/**
 * Avis Google — source locale structurée pour `/avis-clients`.
 *
 * Renseigner uniquement des avis réels et vérifiables (citation fidèle, accord explicite).
 * Tant que le tableau est vide, la page s’appuie sur l’API Google Places si configurée
 * (`GOOGLE_PLACE_ID` + `GOOGLE_PLACES_API_KEY`), sinon affiche un message invitant
 * à consulter la fiche Google — sans inventer d’avis.
 *
 * @example
 * ```ts
 * {
 *   id: 'google-2026-03-15-martin-d',
 *   author: 'Marc Dupont',
 *   initials: 'MD',
 *   rating: 5,
 *   date: '15 mars 2026',
 *   text: 'Citation exacte de l’avis Google…',
 *   source: 'google',
 *   optionalCompany: 'Entreprise XYZ',
 *   optionalRole: 'Conducteur de travaux',
 * }
 * ```
 */

import { SCHEMA_GOOGLE_REVIEWS_VIEW_URL } from '@/lib/schema-constants';

export type GoogleReviewSource = 'google';

/** Thématique affichée sur la carte — doit refléter le contenu de l'avis. */
export type AvisClientTheme =
  | 'formation-ia-btp'
  | 'chatgpt-claude'
  | 'conduite-travaux'
  | 'dirigeant-pme'
  | 'charge-affaires'
  | 'bureau-etudes'
  | 'maitrise-oeuvre-amo'
  | 'gain-de-temps'
  | 'pedagogie'
  | 'autre';

export const AVIS_CLIENT_THEME_LABELS: Record<AvisClientTheme, string> = {
  'formation-ia-btp': 'Formation IA BTP',
  'chatgpt-claude': 'ChatGPT et Claude',
  'conduite-travaux': 'Conduite de travaux',
  'dirigeant-pme': 'Dirigeant PME',
  'charge-affaires': 'Chargé d\'affaires',
  'bureau-etudes': 'Bureau d\'études',
  'maitrise-oeuvre-amo': 'Maîtrise d\'œuvre / AMO',
  'gain-de-temps': 'Gain de temps',
  pedagogie: 'Qualité pédagogique',
  autre: 'Retour d\'expérience',
};

/**
 * `authorized` : republication validée (citation fidèle).
 * `pending_rights` : en attente — non rendu sur le site public.
 * `internal_only` : travail interne — non rendu.
 */
export type AvisClientPublicationStatus = 'authorized' | 'pending_rights' | 'internal_only';

export type GoogleReviewEntry = {
  id: string;
  author: string;
  initials: string;
  rating: number;
  date: string;
  text: string;
  source: GoogleReviewSource;
  optionalCompany?: string;
  optionalRole?: string;
  profilePhotoUrl?: string;
  authorUrl?: string;
  relativeTime?: string;
  theme?: AvisClientTheme;
  publicationStatus?: AvisClientPublicationStatus;
  /** Lien vers l'avis sur Google (si disponible). */
  sourceReviewUrl?: string;
  /** Capture WebP dans `public/images/avis-clients/` — ne pas dupliquer le texte sous l'image. */
  screenshotSrc?: string;
  screenshotAlt?: string;
  collectedAtIso?: string;
  /** Fragment fidèle de `text`, affiché uniquement sur l’accueil. */
  extraitAccueil?: string;
};

/** Avis Google saisis manuellement — ne pas inventer d’entrées. Import : `npm run import:google-reviews`. */
export const GOOGLE_REVIEWS: GoogleReviewEntry[] = [
  // BEGIN_GOOGLE_REVIEWS_CATALOG
  {
    id: "google-import-doriane-lalami-23-septembre-2026-0",
    author: "Doriane LALAMI",
    initials: "DL",
    rating: 5,
    date: "23 septembre 2026",
    text: "La formation sur l’IA que j'ai suivi avec Laure a été très intéressante et particulièrement bien menée, avec une dynamique rythmée qui a permis de maintenir notre attention tout au long de la matinée. Laure est une formatrice formidable : elle sait véritablement embarquer son auditoire dans un rythme qui donne envie de l’écouter et de la suivre. Elle favorise les échanges et la participation, tout en nous mettant en situation réelle grâce à des exercices réalisés en autonomie. Une formation vivante, concrète et enrichissante, qui donne envie d’aller plus loin dans la découverte et l’utilisation de l’IA. Merci Laure",
    extraitAccueil:
      "Une formation vivante, concrète et enrichissante, qui donne envie d’aller plus loin dans la découverte et l’utilisation de l’IA.",
    source: 'google',
    theme: "pedagogie",
    publicationStatus: "authorized",
    sourceReviewUrl: SCHEMA_GOOGLE_REVIEWS_VIEW_URL,
    collectedAtIso: "2026-12-05",
  },
  {
    id: "google-import-marc-gadby-16-septembre-2026-1",
    author: "Marc GADBY",
    initials: "MG",
    rating: 5,
    date: "16 septembre 2026",
    text: "Etant novice en la matière cette formation m'a permis d'aborder l'IA sur les outils principaux du marché CHATGPT CLAUDE GEMINI et comment en tirer partie pour mon usage professionnel et aussi finalement pour mon usage personnel.. je recommande fortement !",
    extraitAccueil:
      "cette formation m'a permis d'aborder l'IA sur les outils principaux du marché",
    source: 'google',
    optionalRole: "Menuiserie",
    theme: "chatgpt-claude",
    publicationStatus: "authorized",
    sourceReviewUrl: SCHEMA_GOOGLE_REVIEWS_VIEW_URL,
    collectedAtIso: "2026-12-05",
  },
  {
    id: "google-import-laurent-ideco-16-octobre-2025-2",
    author: "Laurent Ideco",
    initials: "LI",
    rating: 5,
    date: "16 octobre 2025",
    text: "Alors que dire sinon que Laure est très pro, les explications très claires et l'ambiance sympathique. Grand sujet que l'I.A traitée avec un grand spectre, mais formation avec beaucoup d'intérêt. Merci LAURE",
    source: 'google',
    theme: "formation-ia-btp",
    publicationStatus: "authorized",
    sourceReviewUrl: SCHEMA_GOOGLE_REVIEWS_VIEW_URL,
    collectedAtIso: "2026-12-05",
  },
  {
    id: "google-import-pascal-racordon-22-janvier-2025-3",
    author: "Pascal RACORDON",
    initials: "PR",
    rating: 5,
    date: "22 janvier 2025",
    text: "Je remercie Laure pour nous avoir accompagné mes collègues et moi sur l’utilisation, l’amélioration et l’optimisation des outils IA ainsi que pour nous en avoir fait découvrir de nouveaux. Merci aussi pour ce programme « sur mesure » adapté à notre organisme et ton travail en amont pour t’adapter à nos attentes et notre activité.",
    extraitAccueil:
      "Merci aussi pour ce programme « sur mesure » adapté à notre organisme et ton travail en amont pour t’adapter à nos attentes et notre activité.",
    source: 'google',
    theme: "formation-ia-btp",
    publicationStatus: "authorized",
    sourceReviewUrl: SCHEMA_GOOGLE_REVIEWS_VIEW_URL,
    collectedAtIso: "2026-12-05",
  },
  {
    id: "google-import-francis-7-janvier-2025-4",
    author: "Francis",
    initials: "FR",
    rating: 5,
    date: "7 janvier 2025",
    text: "En tant que responsable de formation chez Midrange Group, j’ai le plaisir de collaborer avec Laure Olivié pour animer une série d'ateliers dédiés à l’usage de l'intelligence artificielle, destinés aux TPE-PME (garagistes, cavistes, freelances informatiques, formateurs, artisans du BTP, etc.).. Ces accompagnements ont permis de rendre l'IA accessible à un public varié, souvent éloigné des technologies, et d'en démontrer l'utilité concrète dans leurs métiers respectifs. Laure a introduit le \"prompt engineering\" et l'IA générative de manière claire et concrète. Les participants ont pu expérimenter directement en lien avec leurs besoins professionnels. Que ce soit pour améliorer la gestion de leur activité, automatiser des tâches répétitives ou innover dans leur approche commerciale et marketing, chacun est reparti avec des idées pratiques à mettre en œuvre. L'approche pratique et interactive de Laure, combinée à des exemples adaptés à chaque métier, a permis aux participants de se projeter rapidement dans l'intégration de l'IA dans leur quotidien professionnel. Les retours ont été excellents, et nous allons continuer avec Laure pour d'autres formations. Je recommande Laure Olivié pour sa capacité à vulgariser des concepts complexes et à les rendre applicables, que ce soit pour des entreprises ou des indépendants cherchant à tirer parti des nouvelles technologies dans leur business.",
    source: 'google',
    optionalCompany: "Midrange Group",
    optionalRole: "Responsable de formation",
    theme: "formation-ia-btp",
    publicationStatus: "authorized",
    sourceReviewUrl: SCHEMA_GOOGLE_REVIEWS_VIEW_URL,
    collectedAtIso: "2026-12-05",
  },
  {
    id: "google-import-arame-b-22-novembre-2024-5",
    author: "Arame B",
    initials: "AB",
    rating: 5,
    date: "22 novembre 2024",
    text: "Laure est une excellente formatrice en IA, capable de transmettre des outils adaptés pour intégrer l’intelligence artificielle dans nos pratiques professionnelles. Sa pédagogie claire et pragmatique rend la formation à la fois agréable et enrichissante. Grâce à son approche, j’ai pu mieux comprendre et exploiter le potentiel des outils d’IA au quotidien.",
    source: 'google',
    theme: "pedagogie",
    publicationStatus: "authorized",
    sourceReviewUrl: SCHEMA_GOOGLE_REVIEWS_VIEW_URL,
    collectedAtIso: "2026-12-05",
  },
  {
    id: "google-import-annick-davignon-29-octobre-2024-6",
    author: "Annick Davignon",
    initials: "AD",
    rating: 5,
    date: "29 octobre 2024",
    text: "Excellente 🤩 formation-action avec Laure : concise, concrète et très bien animée pour s’emparer des IA dans notre quotidien pro 💪. Laure est efficace, dynamique et transmet son expertise avec comme ligne de mire de nous rendre immédiatement opérationnels ✔️… et c’est réussi 🤩 !",
    source: 'google',
    theme: "gain-de-temps",
    publicationStatus: "authorized",
    sourceReviewUrl: SCHEMA_GOOGLE_REVIEWS_VIEW_URL,
    collectedAtIso: "2026-12-05",
  },
  {
    id: "google-import-l-h-16-octobre-2024-7",
    author: "L H",
    initials: "LH",
    rating: 5,
    date: "16 octobre 2024",
    text: "Les formations suivies avec Laure ont été d’une grande qualité. Experte dans son domaine, elle sait rendre des sujets complexes comme l’IA et la communication digitale accessibles. Son professionnalisme, combiné à une approche pédagogique ludique, a rendu ces sessions non seulement enrichissantes, mais immédiatement applicables. Une expérience formatrice à recommander sans hésitation. Un grand MERCI Laure.",
    source: 'google',
    theme: "formation-ia-btp",
    publicationStatus: "authorized",
    sourceReviewUrl: SCHEMA_GOOGLE_REVIEWS_VIEW_URL,
    collectedAtIso: "2026-12-05",
  },
  // END_GOOGLE_REVIEWS_CATALOG
];

function isFilledReviewEntry(r: GoogleReviewEntry): boolean {
  return (
    r.id.trim().length > 0 &&
    r.author.trim().length > 0 &&
    r.initials.trim().length > 0 &&
    r.date.trim().length > 0 &&
    r.rating >= 1 &&
    r.rating <= 5 &&
    (r.text.trim().length > 0 || Boolean(r.screenshotSrc?.trim()))
  );
}

/** Entrées complètes (texte ou capture autorisée). */
export function getFilledGoogleReviews(
  list: readonly GoogleReviewEntry[] = GOOGLE_REVIEWS,
): GoogleReviewEntry[] {
  return list.filter(isFilledReviewEntry);
}

/** Uniquement les avis dont la republication est autorisée. */
export function getAuthorizedGoogleReviews(
  list: readonly GoogleReviewEntry[] = GOOGLE_REVIEWS,
): GoogleReviewEntry[] {
  return getFilledGoogleReviews(list).filter(
    (r) => !r.publicationStatus || r.publicationStatus === 'authorized',
  );
}

/** Ordre d’affichage des 3 avis d’accueil — IDs du catalogue, sans duplication. */
export const AVIS_ACCUEIL_IDS = [
  'google-import-marc-gadby-16-septembre-2026-1',
  'google-import-pascal-racordon-22-janvier-2025-3',
  'google-import-doriane-lalami-23-septembre-2026-0',
] as const;

/** 3 avis d’accueil : catalogue autorisé + extrait présent tel quel dans `text`. */
export function getAvisAccueilReviews(
  list: readonly GoogleReviewEntry[] = GOOGLE_REVIEWS,
): GoogleReviewEntry[] {
  const byId = new Map(getAuthorizedGoogleReviews(list).map((review) => [review.id, review]));
  return AVIS_ACCUEIL_IDS.flatMap((id) => {
    const review = byId.get(id);
    const extrait = review?.extraitAccueil?.trim() ?? '';
    if (!review || !extrait || !review.text.includes(extrait)) return [];
    return [review];
  });
}
