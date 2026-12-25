/**
 * Présentation UX du hub `/cas-clients` — cartes, filtres, trust bar.
 * Contenu factuel des fiches : `lib/cas-clients.ts` (9 cas anonymisés).
 */
import {
  CAS_CLIENTS,
  casClientPath,
  getCasClientsOrdered,
  type CasClientFiche,
  type CasClientResultatKind,
} from '@/lib/cas-clients';
import { PHOTOS } from '@/lib/photos';
import type { SitePhotoAsset } from '@/lib/photo-seo';

export type CasClientMetierFilter =
  | 'entreprise-btp'
  | 'maitrise-oeuvre'
  | 'moex'
  | 'fonctions-support'
  | 'patrimoine'
  | 'metiers-bois'
  | 'tous-corps-etat';

export type CasClientUsageFilter =
  | 'appels-offres'
  | 'devis'
  | 'cctp-dpgf'
  | 'comptes-rendus'
  | 'administratif'
  | 'documentation'
  | 'communication';

export type CasClientCardIcon =
  | 'building'
  | 'blueprint'
  | 'hardhat'
  | 'shield'
  | 'landmark'
  | 'clipboard'
  | 'users'
  | 'wood'
  | 'layers';

export type CasClientHubCardView = {
  slug: string;
  href: string;
  title: string;
  /** Secteur / métier court (badge). */
  secteur: string;
  /** Localisation vérifiée (ex. « Paris (75) ») — omise si non confirmée. */
  localisation?: string;
  /** Profil & contexte (1 phrase). */
  contexte: string;
  /** Première problématique. */
  problematique: string;
  /** Première solution. */
  solution: string;
  /** Premier résultat mesuré ou premier livrable (sans flèche). */
  resultat: string;
  resultatKind: CasClientResultatKind;
  /** Libellé carte : « Résultat mesuré » ou « Livrable obtenu ». */
  resultatLabel: 'Résultat mesuré' | 'Livrable obtenu';
  modalite: 'Intra' | 'Session';
  /** Durée confirmée uniquement — absente si non documentée. */
  dureeLabel?: string;
  /** Format affiché (hub.format). */
  formatLabel: string;
  formationHref: string;
  formationLabel: string;
  metiers: readonly CasClientMetierFilter[];
  usages: readonly CasClientUsageFilter[];
  photo: SitePhotoAsset;
  icon: CasClientCardIcon;
};

export const CAS_CLIENT_METIER_FILTERS: readonly {
  id: CasClientMetierFilter | 'tous';
  label: string;
}[] = [
  { id: 'tous', label: 'Tous' },
  { id: 'entreprise-btp', label: 'Entreprises BTP' },
  { id: 'maitrise-oeuvre', label: "Maîtrise d'œuvre" },
  { id: 'moex', label: 'MOEX' },
  { id: 'fonctions-support', label: 'Fonctions support' },
  { id: 'patrimoine', label: 'Patrimoine / MH' },
  { id: 'metiers-bois', label: 'Métiers du bois' },
  { id: 'tous-corps-etat', label: "Tous corps d'état" },
] as const;

/** Uniquement les usages présents sur au moins un cas publié. */
export const CAS_CLIENT_USAGE_FILTERS: readonly {
  id: CasClientUsageFilter | 'tous';
  label: string;
}[] = [
  { id: 'tous', label: 'Tous' },
  { id: 'appels-offres', label: "Appels d'offres" },
  { id: 'devis', label: 'Devis et chiffrage' },
  { id: 'cctp-dpgf', label: 'DCE, CCTP, CCAP et DPGF' },
  { id: 'comptes-rendus', label: 'Comptes rendus' },
  { id: 'administratif', label: 'Gestion administrative' },
  { id: 'documentation', label: 'DOE et documentation' },
  { id: 'communication', label: 'Communication' },
] as const;

/** Ordre grille = 9 cas. */
const HUB_CARD_ORDER: readonly string[] = [
  'ia-maitrise-oeuvre-tce-agencement',
  'ia-moex-logements-collectifs',
  'ia-fonctions-support-etancheite',
  'ia-appels-offres-monument-historique',
  'ia-entreprise-maconnerie-essonne',
  'ia-administratif-chantier-essonne',
  'ia-niveau-1-entreprise-val-d-oise',
  'ia-menuiserie-charpente-cpb-ffb',
  'ia-entreprises-batiment-ffb',
];

type CardPresentation = Omit<
  CasClientHubCardView,
  | 'slug'
  | 'href'
  | 'contexte'
  | 'problematique'
  | 'solution'
  | 'resultat'
  | 'resultatKind'
  | 'resultatLabel'
  | 'formatLabel'
  | 'formationHref'
  | 'formationLabel'
>;

const CARD_BY_SLUG: Record<string, CardPresentation> = {
  'ia-maitrise-oeuvre-tce-agencement': {
    title: "Maîtrise d'œuvre TCE & agencement tertiaire",
    secteur: "Maîtrise d'œuvre",
    localisation: 'Paris (75)',
    modalite: 'Intra',
    // Durée session non documentée sur la fiche — ne pas inventer.
    metiers: ['maitrise-oeuvre'],
    usages: ['cctp-dpgf', 'comptes-rendus', 'documentation'],
    photo: PHOTOS.casClientMoePlansBureau2026,
    icon: 'blueprint',
  },
  'ia-moex-logements-collectifs': {
    title: "Maîtrise d'œuvre d'exécution (MOEX) — logements collectifs",
    secteur: 'MOEX',
    localisation: 'Hauts-de-Seine (92)',
    modalite: 'Intra',
    dureeLabel: '4 h',
    metiers: ['moex', 'maitrise-oeuvre'],
    usages: ['appels-offres', 'cctp-dpgf', 'comptes-rendus', 'documentation'],
    photo: PHOTOS.casClientMoexLogements2026,
    icon: 'hardhat',
  },
  'ia-fonctions-support-etancheite': {
    title: 'Étanchéité et isolation de toitures-terrasses',
    secteur: 'Fonctions support',
    localisation: 'Seine-et-Marne (77)',
    modalite: 'Intra',
    dureeLabel: '7 h',
    metiers: ['fonctions-support', 'entreprise-btp'],
    usages: ['administratif', 'documentation'],
    photo: PHOTOS.casClientEtancheiteToiture2026,
    icon: 'shield',
  },
  'ia-appels-offres-monument-historique': {
    title: 'Restauration du patrimoine et monuments historiques',
    secteur: 'Patrimoine / MH',
    localisation: 'Paris (75)',
    modalite: 'Intra',
    dureeLabel: '4 h',
    metiers: ['patrimoine', 'entreprise-btp'],
    usages: ['appels-offres', 'devis', 'documentation'],
    photo: PHOTOS.casClientPatrimoineMh2026,
    icon: 'landmark',
  },
  'ia-entreprise-maconnerie-essonne': {
    title: 'Gros œuvre, maçonnerie générale et ravalement',
    secteur: 'Gros œuvre',
    localisation: 'Essonne (91)',
    modalite: 'Intra',
    dureeLabel: '2 sessions',
    metiers: ['entreprise-btp'],
    usages: ['devis', 'comptes-rendus', 'administratif'],
    photo: PHOTOS.casClientMaconnerieEssonne2026,
    icon: 'building',
  },
  'ia-administratif-chantier-essonne': {
    title: 'Entreprise BTP — administratif de chantier',
    secteur: 'Entreprise BTP',
    localisation: 'Essonne (91)',
    modalite: 'Intra',
    dureeLabel: '2 × 4 h',
    metiers: ['entreprise-btp'],
    usages: ['administratif', 'devis', 'comptes-rendus'],
    photo: PHOTOS.casClientAdminChantier2026,
    icon: 'clipboard',
  },
  'ia-niveau-1-entreprise-val-d-oise': {
    title: "Entreprise BTP — bases de l'IA",
    secteur: 'Entreprise BTP',
    localisation: "Val-d'Oise (95)",
    modalite: 'Intra',
    dureeLabel: '4 h',
    metiers: ['entreprise-btp'],
    usages: ['administratif', 'devis'],
    photo: PHOTOS.accueilCarteFormationsIa,
    icon: 'users',
  },
  'ia-menuiserie-charpente-cpb-ffb': {
    title: 'Menuiserie et charpente — CPB / FFB',
    secteur: 'Métiers du bois',
    modalite: 'Session',
    dureeLabel: '2 sessions',
    metiers: ['metiers-bois', 'tous-corps-etat', 'entreprise-btp'],
    usages: ['devis', 'documentation', 'administratif', 'communication'],
    photo: PHOTOS.casClientMenuiserieCharpente2026,
    icon: 'wood',
  },
  'ia-entreprises-batiment-ffb': {
    title: "Tous corps d'état — FFB",
    secteur: "Tous corps d'état",
    modalite: 'Session',
    dureeLabel: '4 h',
    metiers: ['tous-corps-etat', 'entreprise-btp'],
    usages: ['devis', 'administratif'],
    photo: PHOTOS.etudesCasHubFormationIaBtp2026,
    icon: 'layers',
  },
};

function sectionText(
  fiche: CasClientFiche,
  titles: readonly string[],
  kind: 'paragraph' | 'bullet' | 'any',
): string {
  const section = fiche.sections.find((s) => titles.includes(s.title));
  if (!section) return '';
  if (kind === 'paragraph' || kind === 'any') {
    const p = section.paragraphs?.[0]?.trim();
    if (p) return p;
  }
  if (kind === 'bullet' || kind === 'any') {
    const raw = section.bullets?.[0] ?? section.numbered?.[0] ?? '';
    return raw.replace(/^→\s*/, '').replace(/^\*\*/, '').trim();
  }
  return '';
}

/** Résumé court pour les cartes sans structure Profil / Problématique / Solution. */
function cardFallbackSummary(fiche: CasClientFiche): string {
  return fiche.hub.besoinPrincipal;
}

/** Extrait carte : 1ʳᵉ phrase, plafond lisible sans line-clamp CSS. */
function cardExcerpt(raw: string, max = 180): string {
  const clean = raw.replace(/\s+/g, ' ').trim();
  if (!clean) return '';
  const sentence = clean.match(/^(.+?[.!?])(?:\s|$)/);
  const candidate = (sentence?.[1] ?? clean).trim();
  if (candidate.length <= max) return candidate;
  const cut = candidate.slice(0, max);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}

function buildCard(fiche: CasClientFiche): CasClientHubCardView | null {
  const presentation = CARD_BY_SLUG[fiche.slug];
  if (!presentation) return null;
  const contexte = cardExcerpt(
    sectionText(fiche, ['Profil & Contexte', 'Le client et son besoin'], 'any') ||
      cardFallbackSummary(fiche),
  );
  const problematique = cardExcerpt(sectionText(fiche, ['Problématique'], 'bullet'));
  const solution = cardExcerpt(
    sectionText(fiche, ['Solution IA déployée', 'Le programme construit'], 'any'),
  );
  const resultatKind = fiche.resultatKind;
  const resultatLabel = resultatKind === 'mesure' ? 'Résultat mesuré' : 'Livrable obtenu';
  const resultat = cardExcerpt(
    sectionText(fiche, ['Résultat mesuré', 'Livrable obtenu', 'Résultats opérationnels'], 'bullet') ||
      (fiche.livrables[0] ?? '').replace(/\*\*/g, ''),
    160,
  );
  const formation = fiche.formationsLiees[0];
  return {
    slug: fiche.slug,
    href: casClientPath(fiche.slug),
    ...presentation,
    contexte,
    problematique,
    solution,
    resultat,
    resultatKind,
    resultatLabel,
    formatLabel: fiche.hub.format,
    formationHref: formation?.href ?? '',
    formationLabel: formation?.label ?? '',
  };
}

export function getCasClientHubCards(): CasClientHubCardView[] {
  const bySlug = new Map(
    CAS_CLIENTS.filter((f): f is CasClientFiche => Boolean(f?.slug)).map((f) => [f.slug, f]),
  );
  const ordered: CasClientHubCardView[] = [];
  for (const slug of HUB_CARD_ORDER) {
    const fiche = bySlug.get(slug);
    if (!fiche) continue;
    const card = buildCard(fiche);
    if (card) ordered.push(card);
  }
  for (const fiche of getCasClientsOrdered()) {
    if (ordered.some((c) => c.slug === fiche.slug)) continue;
    const card = buildCard(fiche);
    if (card) ordered.push(card);
  }
  return ordered;
}

/** Nombre de cas publiés sur le hub — source unique pour le bandeau de réassurance. */
export function getCasClientsHubCount(): number {
  return getCasClientHubCards().length;
}

export function filterCasClientHubCards(
  cards: readonly CasClientHubCardView[],
  metier: CasClientMetierFilter | 'tous',
  usage: CasClientUsageFilter | 'tous',
): CasClientHubCardView[] {
  return cards.filter((card) => {
    const metierOk = metier === 'tous' || card.metiers.includes(metier);
    const usageOk = usage === 'tous' || card.usages.includes(usage);
    return metierOk && usageOk;
  });
}

export type CasClientsTrustItem = {
  id: string;
  label: string;
  icon: 'layers' | 'hardhat' | 'badge' | 'map';
};

/** Bandeau de réassurance — le compteur suit la source de données. */
export function getCasClientsTrustItems(count = getCasClientsHubCount()): readonly CasClientsTrustItem[] {
  return [
    {
      id: 'count',
      label: `${count} cas clients anonymisés`,
      icon: 'layers',
    },
    {
      id: 'metiers',
      label: "Formations spécialisées BTP et maîtrise d'œuvre",
      icon: 'hardhat',
    },
    {
      id: 'qualiopi',
      label: 'Organisme certifié Qualiopi',
      icon: 'badge',
    },
    {
      id: 'presentiel',
      label: 'Formations en présentiel',
      icon: 'map',
    },
  ] as const;
}

/** @deprecated Préférer {@link getCasClientsTrustItems}. */
export const CAS_CLIENTS_TRUST_ITEMS = getCasClientsTrustItems(9);

export const CAS_CLIENTS_PEDAGOGY = [
  {
    id: 'docs',
    title: 'Documents professionnels',
    detail:
      'Ateliers sur devis, DCE, CCTP, DPGF, DOE, comptes rendus et courriers professionnels.',
    icon: 'file' as const,
  },
  {
    id: 'craft',
    title: 'Méthode CRAFT',
    detail: 'Contexte — Rôle — Action — Format — Ton.',
    icon: 'target' as const,
  },
  {
    id: 'livrables',
    title: 'Livrables réutilisables',
    detail: 'Prompts, modèles, gabarits et assistants IA adaptés aux tâches métier.',
    icon: 'layers' as const,
  },
  {
    id: 'humain',
    title: 'Validation humaine',
    detail: "L'IA prépare. Le professionnel contrôle, valide et signe.",
    icon: 'users' as const,
  },
] as const;
