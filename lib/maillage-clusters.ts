/**
 * Maillage interne par clusters (liens CONTEXTUELS — pas footer).
 * Chaque page d’un cluster reçoit 3–5 liens via `getClusterRelatedLinks(path)`.
 */
import { LINKS } from '@/lib/internal-links';
import {
  isParcoursMetiers2027Visible,
  isParcoursMetiersPublicHref,
} from '@/lib/parcours-metiers-2027-visibility';
import { CATALOGUE_DUREE_BASES_IA_ONLY, CATALOGUE_NIV_RANGE, FORMATIONS } from '@/data/formations';
import { getCatalogueFormationsCount } from '@/lib/formations-catalogue-display';
import { isFormationCataloguePublished } from '@/lib/formation-catalogue-visibility';
import { IDF_ZONE_INTERVENTION } from '@/lib/constants';

export type RelatedLinkItem = {
  href: string;
  /** Ancre descriptive riche en mots-clés (jamais « cliquez ici »). */
  label: string;
  description?: string;
};

export type MaillageClusterId =
  | 'geo'
  | 'metiers'
  | 'catalogue'
  | 'claude'
  | 'marche-public'
  | 'usage'
  | 'moe-amo';

type ClusterPageConfig = {
  cluster: MaillageClusterId;
  /** Titre de section (varié par type de page). */
  title: string;
  subtitle?: string;
  links: RelatedLinkItem[];
};

/** Adjacence IDF — voisins pour satellites géo. */
const GEO_NEIGHBORS: Record<string, string[]> = {
  'seine-et-marne-77': ['seine-saint-denis-93', 'val-de-marne-94'],
  'yvelines-78': ['essonne-91', 'hauts-de-seine-92'],
  'essonne-91': ['yvelines-78', 'val-de-marne-94'],
  'hauts-de-seine-92': ['paris', 'yvelines-78'],
  'seine-saint-denis-93': ['paris', 'val-de-marne-94'],
  'val-de-marne-94': ['paris', 'seine-saint-denis-93'],
  'val-doise-95': ['yvelines-78', 'hauts-de-seine-92'],
  paris: ['hauts-de-seine-92', 'seine-saint-denis-93', 'val-de-marne-94'],
};

const GEO_DEPT: Record<string, { href: string; short: string; long: string }> = {
  'seine-et-marne-77': {
    href: LINKS.formationIaBtpSeineEtMarne77,
    short: 'Seine-et-Marne (77)',
    long: 'Formation IA BTP en Seine-et-Marne (77)',
  },
  'yvelines-78': {
    href: LINKS.formationIaBtpYvelines78,
    short: 'Yvelines (78)',
    long: 'Formation IA pour le BTP dans les Yvelines (78)',
  },
  'essonne-91': {
    href: LINKS.formationIaBtpEssonne91,
    short: 'Essonne (91)',
    long: 'Formation IA BTP en Essonne (91)',
  },
  'hauts-de-seine-92': {
    href: LINKS.formationIaBtpHautsDeSeine92,
    short: 'Hauts-de-Seine (92)',
    long: 'Formation IA BTP dans les Hauts-de-Seine (92)',
  },
  'seine-saint-denis-93': {
    href: LINKS.formationIaBtpSeineSaintDenis93,
    short: 'Seine-Saint-Denis (93)',
    long: 'Formation IA BTP en Seine-Saint-Denis (93)',
  },
  'val-de-marne-94': {
    href: LINKS.formationIaBtpValDeMarne94,
    short: 'Val-de-Marne (94)',
    long: 'Formation IA BTP dans le Val-de-Marne (94)',
  },
  'val-doise-95': {
    href: LINKS.formationIaBtpValDoise95,
    short: "Val-d'Oise (95)",
    long: "Formation IA BTP dans le Val-d'Oise (95)",
  },
  paris: {
    href: LINKS.formationIaBtpParis,
    short: 'Paris (75)',
    long: 'Formation IA BTP à Paris (75)',
  },
};

/** Métier suggéré par département (1 lien satellite métier). */
const GEO_METIER_BY_DEPT: Record<string, RelatedLinkItem> = {
  'seine-et-marne-77': {
    href: LINKS.formationConducteurTravaux,
    label: 'Formation IA conducteur de travaux BTP',
    description: 'CR chantier, CCTP et pilotage — cas terrain franciliens.',
  },
  'yvelines-78': {
    href: LINKS.formationIaMaconBtp,
    label: 'Formation IA maçon & maçonnerie — gros œuvre',
    description: 'DTU 20.1, métré, devis — sessions présentiel IDF.',
  },
  'essonne-91': {
    href: LINKS.formationElectricienBtp,
    label: 'Formation IA électricien BTP',
    description: 'Devis tableautage, NF C 15-100, mémoires — Qualiopi.',
  },
  'hauts-de-seine-92': {
    href: LINKS.formationChargeAffairesBtp,
    label: "Formation IA chargé d'affaires BTP",
    description: 'Appels d’offres, DCE et suivi commercial.',
  },
  'seine-saint-denis-93': {
    href: LINKS.formationIaEtancheur,
    label: 'Formation IA étancheur BTP (partenariat CSFE)',
    description: 'Mémoires, DTU 43, CCTP étanchéité.',
  },
  'val-de-marne-94': {
    href: LINKS.formationPlombierBtp,
    label: 'Formation IA plomberie sanitaire',
    description: 'Devis sanitaire, DTU 60, dossiers aides.',
  },
  'val-doise-95': {
    href: LINKS.formationIaCharpentierMenuisierBtp,
    label: 'Formation IA charpentier & menuisier bois',
    description: 'DTU 31.1/31.2, agencement — métiers du bois.',
  },
  paris: {
    href: LINKS.formationIaDirigeantPmeBtp,
    label: 'Formation IA dirigeant PME BTP',
    description: 'ROI et déploiement IA pour décideurs du bâtiment.',
  },
};

function geoSlugFromPath(path: string): string | null {
  if (path === LINKS.formationIaBtpParis || path === '/formation-ia-btp-paris') return 'paris';
  const m = path.match(/\/formation-ia-btp-(.+)$/);
  return m ? m[1] : null;
}

function buildGeoSatelliteLinks(slug: string): RelatedLinkItem[] {
  const neighbors = (GEO_NEIGHBORS[slug] ?? []).slice(0, slug === 'paris' ? 3 : 2);
  const pillarAnchors = [
    'Formation IA BTP Île-de-France — vue régionale',
    'Sessions IA bâtiment en Île-de-France (présentiel)',
    'Programme formation IA pour le BTP en IDF',
  ];
  const pillarLabel = pillarAnchors[slug.length % pillarAnchors.length]!;
  const links: RelatedLinkItem[] = [
    {
      href: LINKS.formationIleDeFrance,
      label: pillarLabel,
      description: 'Pilier géo : formats intra / session collective, 8 départements, financement.',
    },
  ];
  if (slug === 'paris') {
    links.push({
      href: LINKS.formationIaParis,
      label: 'Formation IA à Paris — pilier présentiel BTP',
      description: `${CATALOGUE_DUREE_BASES_IA_ONLY} sur devis, DCE, mémoires et comptes rendus (Les bases de l’IA).`,
    });
  }
  for (const n of neighbors) {
    const d = GEO_DEPT[n];
    if (!d) continue;
    links.push({
      href: d.href,
      label: d.long,
      description: `Page locale ${d.short} — intra (dans vos locaux) ou en session collective.`,
    });
  }
  const metier = GEO_METIER_BY_DEPT[slug];
  if (metier) links.push(metier);
  return dedupeLinks(links).slice(0, 5);
}

function buildGeoPillarLinks(): RelatedLinkItem[] {
  const order = [
    'paris',
    'seine-et-marne-77',
    'yvelines-78',
    'essonne-91',
    'hauts-de-seine-92',
    'seine-saint-denis-93',
    'val-de-marne-94',
    'val-doise-95',
  ] as const;
  return order.map((slug, i) => {
    const d = GEO_DEPT[slug]!;
    const labels = [
      d.long,
      `Formation IA appliquée au bâtiment — ${d.short}`,
      `Sessions ChatGPT BTP ${d.short}`,
    ];
    return {
      href: d.href,
      label: labels[i % labels.length]!,
      description: `Landing locale ${d.short}.`,
    };
  });
}

/** Satellites métier prioritaires du cluster (hub `/formation-ia`). */
type MetierClusterEntry = {
  path: string;
  close: [string, string];
  catalogue: RelatedLinkItem;
  blog: RelatedLinkItem;
  hubAnchor: string;
};

const METIER_CLUSTER: Record<string, MetierClusterEntry> = {
  [LINKS.formationElectricienBtp]: {
    path: LINKS.formationElectricienBtp,
    close: [LINKS.formationPlombierBtp, LINKS.formationChargeAffairesBtp],
    catalogue: {
      href: LINKS.formationIaBtpNiveau1BatimentTp,
      label: 'Catalogue Les bases de l’IA — Les bases de l’IA pour les professionnels du BTP',
      description: `Session ${CATALOGUE_DUREE_BASES_IA_ONLY} devis, CR, emails — Qualiopi.`,
    },
    blog: {
      href: LINKS.blogChatgptBtp7LeviersProductivite2026,
      label: '7 leviers de productivité ChatGPT pour le BTP',
      description: 'Article blog — usages concrets ChatGPT au quotidien sur chantier et bureau.',
    },
    hubAnchor: 'Hub formation IA BTP — tous les métiers',
  },
  [LINKS.formationPlombierBtp]: {
    path: LINKS.formationPlombierBtp,
    close: [LINKS.formationElectricienBtp, LINKS.formationIaMaconBtp],
    catalogue: {
      href: LINKS.formationIaBtpNiveau1BatimentTp,
      label: 'Formation IA niveau 1 bâtiment & travaux publics',
      description: 'Bases ChatGPT pour plomberie et second œuvre.',
    },
    blog: {
      href: '/blog/ia-et-plombier-5-gains-de-temps-concrets',
      label: 'IA et plombier : 5 gains de temps sur le devis et le SAV',
    },
    hubAnchor: 'Parcourir les formations IA par métier BTP',
  },
  [LINKS.formationConducteurTravaux]: {
    path: LINKS.formationConducteurTravaux,
    close: [LINKS.formationChargeAffairesBtp, LINKS.formationIaMaconBtp],
    catalogue: {
      href: LINKS.formationConduiteTravauxSuiviChantier,
      label: 'Fiche catalogue IA conduite de travaux — conduite de travaux & suivi chantier',
      description: 'Skills Claude, CCTP, CR, réception.',
    },
    blog: {
      href: LINKS.blogGuideSkillIaConducteurTravaux,
      label: 'Guide skill IA conducteur de travaux BTP',
    },
    hubAnchor: 'Hub métiers — formation IA pour le BTP',
  },
  [LINKS.formationChargeAffairesBtp]: {
    path: LINKS.formationChargeAffairesBtp,
    close: [LINKS.formationConducteurTravaux, LINKS.formationIaDirigeantPmeBtp],
    catalogue: {
      href: LINKS.formationAO,
      label: 'Catalogue IA appels d’offres — IA appliquée aux appels d’offres BTP',
      description: 'DCE, mémoire technique, Claude Cowork.',
    },
    blog: {
      href: '/blog/ia-memoire-technique-appel-offres-guide-2026',
      label: 'Mémoire technique et IA : guide appels d’offres 2026',
    },
    hubAnchor: 'Toutes les pages métier formation IA BTP',
  },
  [LINKS.formationIaDirigeantPmeBtp]: {
    path: LINKS.formationIaDirigeantPmeBtp,
    close: [LINKS.formationChargeAffairesBtp, LINKS.formationConducteurTravaux],
    catalogue: {
      href: LINKS.formationIaBtpNiveau1BatimentTp,
      label: 'Session catalogue — Les bases de l’IA pour les professionnels du BTP (Les bases de l’IA)',
    },
    blog: {
      href: LINKS.blogFormationIaBtpGuide2026,
      label: 'Guide complet formation IA BTP 2026',
    },
    hubAnchor: 'Hub formation IA — métiers du bâtiment',
  },
  [LINKS.formationIaEtancheur]: {
    path: LINKS.formationIaEtancheur,
    close: [LINKS.formationIaCouvreurBtp, LINKS.formationIaMaconBtp],
    catalogue: {
      href: LINKS.formationIaBtpNiveau1BatimentTp,
      label: 'Programme Qualiopi IA bâtiment & TP (niveau 1)',
    },
    blog: {
      href: '/blog/ia-et-couvreur-5-gains-de-temps-concrets',
      label: 'IA et couvreur : gains de temps (interfaces étanchéité)',
    },
    hubAnchor: 'Hub IA BTP — métiers enveloppe et structure',
  },
  [LINKS.formationIaCouvreurBtp]: {
    path: LINKS.formationIaCouvreurBtp,
    close: [LINKS.formationIaEtancheur, LINKS.formationIaCharpentierMenuisierBtp],
    catalogue: {
      href: LINKS.formationIaBtpNiveau1BatimentTp,
      label: 'Programme Qualiopi IA bâtiment & TP (niveau 1)',
    },
    blog: {
      href: '/blog/ia-et-couvreur-5-gains-de-temps-concrets',
      label: 'IA et couvreur : 5 gains de temps concrets',
    },
    hubAnchor: 'Hub IA BTP — métiers enveloppe et toiture',
  },
  [LINKS.formationIaAssistanteBtp]: {
    path: LINKS.formationIaAssistanteBtp,
    close: [LINKS.formationIaAssistanteTravaux, LINKS.formationConducteurTravaux],
    catalogue: {
      href: LINKS.formationIaBtpNiveau1BatimentTp,
      label: 'Formation IA catalogue — administratif et chantier',
    },
    blog: {
      href: '/blog/automatiser-emails-clients-btp-ia',
      label: 'Automatiser les emails clients BTP avec l’IA',
    },
    hubAnchor: 'Hub formation IA pour les fonctions support BTP',
  },
  [LINKS.formationIaAssistanteTravaux]: {
    path: LINKS.formationIaAssistanteTravaux,
    close: [LINKS.formationIaAssistanteBtp, LINKS.formationConducteurTravaux],
    catalogue: {
      href: LINKS.formationConduiteTravauxSuiviChantier,
      label: 'Session catalogue — IA conduite de travaux & suivi chantier',
    },
    blog: {
      href: LINKS.guideAssistantsTravauxOfc,
      label: 'Guide des assistants travaux — 12 missions IA',
    },
    hubAnchor: 'Hub formation IA — suivi de marché et chantier',
  },
  [LINKS.formationIaCharpentierMenuisierBtp]: {
    path: LINKS.formationIaCharpentierMenuisierBtp,
    close: [LINKS.formationIaMaconBtp, LINKS.formationIaCouvreurBtp],
    catalogue: {
      href: LINKS.formationIaBtpNiveau1BatimentTp,
      label: 'formation IA appliquée au bâtiment',
    },
    blog: {
      href: '/blog/ia-et-charpentier-5-gains-de-temps-concrets',
      label: 'IA et charpentier : 5 gains de temps concrets',
    },
    hubAnchor: 'Hub métiers du bois et du bâtiment — formation IA',
  },
  [LINKS.formationIaMaconBtp]: {
    path: LINKS.formationIaMaconBtp,
    close: [LINKS.formationIaCharpentierMenuisierBtp, LINKS.formationConducteurTravaux],
    catalogue: {
      href: LINKS.formationIaBtpNiveau1BatimentTp,
      label: 'Fiche Les bases de l’IA — IA pour gros œuvre et second œuvre',
    },
    blog: {
      href: '/blog/ia-et-macon-5-gains-de-temps-concrets',
      label: 'IA et maçon : 5 gains de temps sur devis et CR',
    },
    hubAnchor: 'Formation IA BTP — hub par métier',
  },
  [LINKS.formationIaBureauEtudesBtp]: {
    path: LINKS.formationIaBureauEtudesBtp,
    close: [LINKS.formationIaMetreurEconomisteConstruction, LINKS.formationChargeAffairesBtp],
    catalogue: {
      href: LINKS.formationIaEtudesPrixChiffrageBtp,
      label: 'Programme IA études de prix et chiffrage BTP',
      description: 'Landing thématique — DPGF, métrés, contrôles.',
    },
    blog: {
      href: LINKS.iaAnalyseDce,
      label: 'Méthode : analyser un DCE avec l’IA',
    },
    hubAnchor: 'Hub formation IA BTP — métiers études & chantier',
  },
  [LINKS.formationIaQsePreventionBtp]: {
    path: LINKS.formationIaQsePreventionBtp,
    close: [LINKS.formationIaChefChantierTp, LINKS.formationIaAssistanteTravaux],
    catalogue: {
      href: LINKS.formationIaBtpNiveau1BatimentTp,
      label: 'Catalogue Les bases de l’IA — Les bases de l’IA pour les professionnels du BTP',
      description: `Session ${CATALOGUE_DUREE_BASES_IA_ONLY} — bases documentaires BTP.`,
    },
    blog: {
      href: LINKS.blogPpspsIa,
      label: 'Article — PPSPS et IA : méthode et précautions',
    },
    hubAnchor: 'Hub formation IA BTP — métiers chantier & QSE',
  },
  [LINKS.formationIaAchatsApprovisionnementBtp]: {
    path: LINKS.formationIaAchatsApprovisionnementBtp,
    close: [LINKS.formationChargeAffairesBtp, LINKS.formationIaChefChantierTp],
    catalogue: {
      href: LINKS.formationIaBtpNiveau1BatimentTp,
      label: 'Catalogue Les bases de l’IA — Les bases de l’IA pour les professionnels du BTP',
      description: `Session ${CATALOGUE_DUREE_BASES_IA_ONLY} — bases documentaires BTP.`,
    },
    blog: {
      href: LINKS.guideChargeAffairesOfc,
      label: 'Guide chargé d’affaires — 12 cas Claude',
    },
    hubAnchor: 'Hub formation IA BTP — achats, affaires & chantier',
  },
  [LINKS.formationIaGenieClimatiqueBtp]: {
    path: LINKS.formationIaGenieClimatiqueBtp,
    close: [LINKS.formationChargeAffairesBtp, LINKS.formationIaAssistanteTravaux],
    catalogue: {
      href: LINKS.formationConducteurTravaux,
      label: 'Formation IA conducteur de travaux BTP',
      description: 'CR, DOE, suivi — lots techniques.',
    },
    blog: {
      href: LINKS.iaAnalyseDce,
      label: 'Méthode : analyser un DCE avec l’IA',
    },
    hubAnchor: 'Hub formation IA BTP — lots techniques & CVC',
  },
  [LINKS.formationIaMetallerieSerrurerieBtp]: {
    path: LINKS.formationIaMetallerieSerrurerieBtp,
    close: [LINKS.formationChargeAffairesBtp, LINKS.formationIaMenuisierBtp],
    catalogue: {
      href: LINKS.formationConducteurTravaux,
      label: 'Formation IA conducteur de travaux BTP',
      description: 'CR, réception, suivi chantier.',
    },
    blog: {
      href: LINKS.iaDevis,
      label: 'IA pour les devis bâtiment — méthode',
    },
    hubAnchor: 'Hub formation IA BTP — second œuvre & métallerie',
  },
  [LINKS.formationIaIsolationBtp]: {
    path: LINKS.formationIaIsolationBtp,
    close: [LINKS.formationChargeAffairesBtp, LINKS.formationIaPeintreBatiment],
    catalogue: {
      href: LINKS.formationConducteurTravaux,
      label: 'Formation IA conducteur de travaux BTP',
      description: 'CR, DOE, suivi — dossiers chantier.',
    },
    blog: {
      href: LINKS.iaAnalyseDce,
      label: 'Méthode : analyser un DCE avec l’IA',
    },
    hubAnchor: 'Hub formation IA BTP — finitions & isolation',
  },
  [LINKS.formationIaMenuisierBtp]: {
    path: LINKS.formationIaMenuisierBtp,
    close: [LINKS.formationChargeAffairesBtp, LINKS.formationIaMetreurEconomisteConstruction],
    catalogue: {
      href: LINKS.formationIaEtudesPrixChiffrageBtp,
      label: 'Programme IA études de prix et chiffrage BTP',
      description: 'Métrés, DPGF, contrôles — complémentaire aux devis menuiserie.',
    },
    blog: {
      href: LINKS.iaCompteRenduChantier,
      label: 'Méthode : comptes rendus de chantier avec l’IA',
    },
    hubAnchor: 'Hub formation IA BTP — menuiserie & second œuvre',
  },
};

const METIER_LABELS: Record<string, string> = {
  [LINKS.formationElectricienBtp]: 'Formation IA électricien BTP',
  [LINKS.formationPlombierBtp]: 'Formation IA plomberie sanitaire',
  [LINKS.formationConducteurTravaux]: 'Formation IA conducteur de travaux',
  [LINKS.formationChargeAffairesBtp]: "Formation IA chargé d'affaires BTP",
  [LINKS.formationIaDirigeantPmeBtp]: 'Formation IA pour les PME du BTP — dirigeants et équipes',
  [LINKS.formationIaEtancheur]: 'Formation IA étancheur BTP',
  [LINKS.formationIaAssistanteBtp]: 'Formation IA assistante administrative & gestion BTP',
  [LINKS.formationIaAssistanteTravaux]: 'Formation IA assistante travaux BTP',
  [LINKS.formationIaCharpentierMenuisierBtp]: 'Formation IA charpentier & menuisier bois',
  [LINKS.formationIaMaconBtp]: 'Formation IA maçon & maçonnerie',
  [LINKS.formationIaCouvreurBtp]: 'Formation IA couvreur zingueur',
  [LINKS.formationIaBureauEtudesBtp]: "Formation IA bureau d'études BTP",
  [LINKS.formationIaMetreurEconomisteConstruction]: 'Formation IA métreur & économiste',
  [LINKS.formationIaChefChantierTp]: 'Formation IA chef de chantier TP',
  [LINKS.formationIaQsePreventionBtp]: 'Formation IA QSE & prévention BTP',
  [LINKS.formationIaAchatsApprovisionnementBtp]: 'Formation IA achats & approvisionnement BTP',
  [LINKS.formationIaGenieClimatiqueBtp]: 'Formation IA génie climatique / CVC',
  [LINKS.formationIaMetallerieSerrurerieBtp]: 'Formation IA métallerie & serrurerie',
  [LINKS.formationIaIsolationBtp]: 'Formation IA entreprise d’isolation',
  [LINKS.formationIaCarreleurBtp]: 'Formation IA entreprise de carrelage',
  [LINKS.formationIaPlatriste]: 'Formation IA plâtrerie',
  [LINKS.formationIaPeintreBatiment]: 'Formation IA peintre bâtiment',
  [LINKS.formationIaMenuisierBtp]: 'Formation IA pour les entreprises de menuiserie',
  [LINKS.formationIaTravauxPublics]: 'Formation IA travaux publics',
};

function buildMetierSatelliteLinks(path: string): RelatedLinkItem[] | null {
  // Alias historique CDT
  const resolved =
    path === '/formation-ia-conducteur-travaux' ? LINKS.formationConducteurTravaux : path;
  const entry = METIER_CLUSTER[resolved];
  if (!entry) return null;
  const [c1, c2] = entry.close;
  return dedupeLinks([
    {
      href: LINKS.formationIaHub,
      label: entry.hubAnchor,
      description: 'Point d’entrée métiers & zones IDF.',
    },
    {
      href: c1,
      label: METIER_LABELS[c1] ?? c1,
      description: 'Métier proche — même méthode Qualiopi.',
    },
    {
      href: c2,
      label: METIER_LABELS[c2] ?? c2,
      description: 'Autre métier du cluster formation IA BTP.',
    },
    entry.catalogue,
    entry.blog,
  ]).slice(0, 5);
}

function buildMetierHubLinks(): RelatedLinkItem[] {
  const keys = [
    LINKS.formationConducteurTravaux,
    LINKS.formationChargeAffairesBtp,
    LINKS.formationElectricienBtp,
    LINKS.formationPlombierBtp,
    LINKS.formationIaDirigeantPmeBtp,
    LINKS.formationIaEtancheur,
    LINKS.formationIaAssistanteBtp,
    LINKS.formationIaCharpentierMenuisierBtp,
    LINKS.formationIaMaconBtp,
  ] as const;
  return keys.slice(0, 5).map((href, i) => ({
    href,
    label: METIER_LABELS[href] ?? href,
    description: i === 0 ? 'Satellite prioritaire du hub métiers.' : 'Page métier formation IA BTP.',
  }));
}

type CatalogueCluster = {
  path: string;
  metier: RelatedLinkItem;
  geo: RelatedLinkItem;
  blog: RelatedLinkItem;
  catalogueAnchor: string;
};

const CATALOGUE_CLUSTER: CatalogueCluster[] = [
  {
    path: LINKS.formationIaBtpNiveau1BatimentTp,
    catalogueAnchor: 'Retour au catalogue des formations IA BTP',
    metier: {
      href: LINKS.formationConducteurTravaux,
      label: 'Page métier — conducteur de travaux & IA',
    },
    geo: {
      href: LINKS.formationIleDeFrance,
      label: 'Formation IA BTP en Île-de-France',
    },
    blog: {
      href: LINKS.blogFormationIaBtpGuide2026,
      label: 'Guide formation IA BTP 2026 (blog)',
    },
  },
  {
    path: LINKS.formationAO,
    catalogueAnchor: 'Catalogue Qualiopi — toutes les sessions IA BTP',
    metier: {
      href: LINKS.formationChargeAffairesBtp,
      label: "Formation IA chargé d'affaires — appels d’offres",
    },
    geo: {
      href: LINKS.formationIaBtpParis,
      label: 'Formation IA BTP à Paris (75)',
    },
    blog: {
      href: '/blog/ia-memoire-technique-appel-offres-guide-2026',
      label: 'Guide mémoire technique & appels d’offres IA',
    },
  },
  {
    path: LINKS.formationConduiteTravauxSuiviChantier,
    catalogueAnchor: 'Voir le catalogue complet des formations IA',
    metier: {
      href: LINKS.formationConducteurTravaux,
      label: 'Landing SEO — formation IA conducteur de travaux',
    },
    geo: {
      href: LINKS.formationIaBtpYvelines78,
      label: 'Formation IA BTP Yvelines (78) — session collective et intra IDF',
    },
    blog: {
      href: LINKS.blogCompteRenduChantierIa,
      label:
        'Compte-rendu de chantier et IA : comment automatiser vos CR pour gagner 5 h par semaine',
    },
  },
  {
    path: LINKS.formationMaitriserClaudeAiBtp,
    catalogueAnchor: `Catalogue formations — ${CATALOGUE_NIV_RANGE}`,
    metier: {
      href: LINKS.formationConducteurTravaux,
      label: 'Usages Claude pour conducteurs de travaux',
    },
    geo: {
      href: LINKS.formationIleDeFrance,
      label: 'Sessions Claude & ChatGPT en Île-de-France',
    },
    blog: {
      href: '/blog/cours-gratuits-claude-ai-conducteur-travaux-pme-btp',
      label: 'Cours Claude AI pour conducteurs de travaux (blog)',
    },
  },
  {
    path: LINKS.formationIaMaitriseOeuvre,
    catalogueAnchor: 'Retour au catalogue OFC — formations IA BTP',
    metier: {
      href: LINKS.parcoursMaitreOeuvre,
      label: 'Parcours IA maître d’œuvre · MOE',
      description: 'Initiation, MOE, Claude et assistants — modules 4 h, 7 h et 14 h.',
    },
    geo: {
      href: LINKS.formationIleDeFrance,
      label: 'Formation IA BTP en Île-de-France',
    },
    blog: {
      href: LINKS.blogIaMaitriseOeuvreUsages,
      label: 'IA maîtrise d’œuvre : 12 usages de PRO-DCE à AOR',
    },
  },
  {
    path: LINKS.formationIaAssistanceMaitriseOuvrage,
    catalogueAnchor: 'Retour au catalogue OFC — formations IA BTP',
    metier: {
      href: LINKS.parcoursAmoBtp,
      label: 'Parcours IA AMO BTP',
      description: 'Initiation, mission AMO et appels d’offres.',
    },
    geo: {
      href: LINKS.formationIaBtpParis,
      label: 'Formation IA bâtiment à Paris',
    },
    blog: {
      href: LINKS.blogIaAmoAssistantMaitriseOuvrage,
      label: 'IA et assistant maîtrise d’ouvrage (blog)',
    },
  },
  {
    path: LINKS.formationDeveloppementWebIaSansCoder,
    catalogueAnchor: 'Catalogue Qualiopi — toutes les sessions IA BTP',
    metier: {
      href: LINKS.parcoursDirigeantPmeBtp,
      label: 'Parcours Dirigeant de PME BTP',
    },
    geo: {
      href: LINKS.formationIleDeFrance,
      label: 'Formation IA BTP en Île-de-France',
    },
    blog: {
      href: LINKS.blogCharteIaBtp,
      label: 'Charte IA BTP — gouvernance et déploiement',
    },
  },
];

function buildCatalogueSatelliteLinks(path: string): RelatedLinkItem[] | null {
  const entry = CATALOGUE_CLUSTER.find((c) => c.path === path);
  if (!entry) return null;
  const links: RelatedLinkItem[] = [
    {
      href: LINKS.formations,
      label: entry.catalogueAnchor,
      description: 'Pilier catalogue — comparatif et tarifs.',
    },
    entry.metier,
    entry.geo,
    entry.blog,
  ];
  // Fiches Claude du catalogue : aussi vers le pilier outil
  if (path === LINKS.formationMaitriserClaudeAiBtp) {
    links.push({
      href: LINKS.claudeAiBtp,
      label: 'Guide Claude AI BTP — Chat, Cowork, Code',
      description: 'Différencier les intentions : guide vs sessions catalogue.',
    });
  }
  return dedupeLinks(links).slice(0, 5);
}

function buildCataloguePillarLinks(at: Date = new Date()): RelatedLinkItem[] {
  const labels: Record<string, string> = {
    [LINKS.formationIaBtpNiveau1BatimentTp]: 'Les bases de l’IA pour les professionnels du BTP',
    [LINKS.formationAO]: 'IA appliquée aux appels d’offres BTP',
    [LINKS.formationConduiteTravauxSuiviChantier]: 'Conduite de travaux & suivi chantier',
    [LINKS.formationMaitriserClaudeAiBtp]: 'Maîtriser Claude AI pour le BTP — Chat, Cowork & Code',
    [LINKS.formationIaMaitriseOeuvre]: 'IA pour la maîtrise d’œuvre',
    [LINKS.formationIaAssistanceMaitriseOuvrage]: 'IA assistance à maîtrise d’ouvrage',
    [LINKS.formationDeveloppementWebIaSansCoder]:
      'Créer et héberger une application métier BTP avec l’IA',
  };
  return CATALOGUE_CLUSTER.filter((c) => {
    if (c.path === LINKS.formationConduiteTravauxSuiviChantier) {
      return isFormationCataloguePublished('NIV-03', at);
    }
    return true;
  }).map((c) => ({
    href: c.path,
    label: labels[c.path] ?? c.path,
    description: 'Fiche programme Qualiopi du catalogue.',
  }));
}

const CLAUDE_PAGES = [
  LINKS.claudeAiBtp,
  LINKS.formationMaitriserClaudeAiBtp,
] as const;

function buildClaudeLinks(path: string): RelatedLinkItem[] {
  const guideAnchors = [
    'Guide Claude AI BTP — interfaces Chat, Cowork, Code',
    'Pilier Claude AI pour le BTP (méthode & usages)',
    'Claude AI & BTP — guide pratique Laure Olivié',
  ];
  const links: RelatedLinkItem[] = [];
  if (path !== LINKS.claudeAiBtp) {
    links.push({
      href: LINKS.claudeAiBtp,
      label: guideAnchors[path.length % guideAnchors.length]!,
      description: 'Pilier outil — différencier Chat, Cowork et Claude Code.',
    });
  } else {
    links.push({
      href: LINKS.formationMaitriserClaudeAiBtp,
      label: 'Fiche catalogue — Maîtriser Claude AI pour le BTP (Maîtriser Claude AI)',
    });
  }
  if (path !== LINKS.formationMaitriserClaudeAiBtp) {
    links.push({
      href: LINKS.formationMaitriserClaudeAiBtp,
      label: 'Maîtriser Claude AI BTP — session catalogue',
    });
  }
  links.push({
    href: LINKS.formations,
    label: 'Catalogue des formations IA (ChatGPT & Claude)',
  });
  links.push({
    href: LINKS.blogCoursGratuitsClaudeAiPmeBtp,
    label: 'Cours Claude AI pour conducteurs de travaux (blog)',
  });
  return dedupeLinks(links).slice(0, 5);
}

const MOE_AMO_CLUSTER_PATHS = new Set<string>([
  LINKS.formationIaMaitriseOeuvre,
  LINKS.formationIaAssistanceMaitriseOuvrage,
  LINKS.parcoursMaitreOeuvre,
  LINKS.parcoursAmoBtp,
]);

function buildMoeAmoClusterLinks(path: string): ClusterPageConfig | null {
  if (!MOE_AMO_CLUSTER_PATHS.has(path)) return null;

  const common: RelatedLinkItem[] = [
    {
      href: LINKS.formations,
      label: 'Catalogue des formations IA BTP',
      description: 'Toutes les fiches Qualiopi — MOE, AMO, appels d’offres.',
    },
    {
      href: LINKS.formationIleDeFrance,
      label: 'Formation IA BTP en Île-de-France',
      description: 'Présentiel uniquement — intra ou en session collective.',
    },
  ];

  const byPath: Record<string, RelatedLinkItem[]> = {
    [LINKS.formationIaMaitriseOeuvre]: [
      {
        href: LINKS.formationIaAssistanceMaitriseOuvrage,
        label: 'Formation IA AMO bâtiment',
        description: 'Côté maîtrise d’ouvrage — synthèses et consultations.',
      },
      {
        href: LINKS.parcoursMaitreOeuvre,
        label: 'Parcours IA maître d’œuvre · MOE',
        description: 'Bases IA, MOE, Claude et assistants — 16 h.',
      },
      {
        href: LINKS.blogIaMaitriseOeuvreUsages,
        label: '12 usages IA en maîtrise d’œuvre',
        description: 'Article — phases PRO-DCE à AOR.',
      },
      {
        href: LINKS.blogTutoSkillClaudeMaitriseOeuvre,
        label: 'Tuto Skill Claude pour la MOE',
        description: 'Lettres de commande et trames réutilisables.',
      },
    ],
    [LINKS.formationIaAssistanceMaitriseOuvrage]: [
      {
        href: LINKS.formationIaMaitriseOeuvre,
        label: 'Formation IA maîtrise d’œuvre',
        description: 'Côté MOE — CR, OS, avenants, réception.',
      },
      {
        href: LINKS.parcoursAmoBtp,
        label: 'Parcours IA AMO BTP',
        description: 'Initiation, AMO et appels d’offres — 12 h.',
      },
      {
        href: LINKS.formationAO,
        label: 'Formation IA appels d’offres BTP',
        description: 'Analyse DCE et structuration de réponse.',
      },
      {
        href: LINKS.blogTutoDepouillementOffresIa,
        label: 'Tutoriel dépouillement des offres',
        description: 'Comparer les offres rendues avec l’IA.',
      },
    ],
    [LINKS.parcoursMaitreOeuvre]: [
      {
        href: LINKS.formationIaMaitriseOeuvre,
        label: 'Module MOE du parcours (IA maîtrise d’œuvre)',
        description: 'Fiche catalogue Qualiopi — 7 h, 310 € HT/participant.',
      },
      {
        href: LINKS.formationMaitriserClaudeAiBtp,
        label: 'Maîtriser Claude AI pour le BTP',
        description: 'Étape 3 du parcours — Projects et Skills.',
      },
      {
        href: LINKS.formationAssistantsIaPersonnalisesBtp,
        label: 'Assistants IA personnalisés BTP',
        description: 'Étape 4 — industrialiser les usages documentaires.',
      },
      {
        href: LINKS.blogIaMaitriseOeuvreUsages,
        label: 'Usages IA par phase de mission MOE',
        description: 'Lecture complémentaire avant le parcours.',
      },
    ],
    [LINKS.parcoursAmoBtp]: [
      {
        href: LINKS.formationIaAssistanceMaitriseOuvrage,
        label: 'Module AMO du parcours (IA assistance à maîtrise d’ouvrage)',
        description: 'Fiche catalogue — assistance à maîtrise d’ouvrage.',
      },
      {
        href: LINKS.formationAO,
        label: 'Formation IA appels d’offres BTP',
        description: 'Étape 3 du parcours — analyse DCE.',
      },
      {
        href: LINKS.blogIaAmoAssistantMaitriseOuvrage,
        label: 'IA pour assistants maîtrise d’ouvrage',
        description: 'Cas AMO et limites de confidentialité.',
      },
      {
        href: LINKS.iaAnalyseDce,
        label: 'Méthode — analyser un DCE avec l’IA',
        description: 'Page transactionnelle avant la session IA appels d’offres.',
      },
    ],
  };

  const specific = byPath[path] ?? [];
  const links = dedupeLinks([...specific, ...common]).slice(0, 5);
  if (links.length < 3) return null;

  return {
    cluster: 'moe-amo',
    title: 'Cluster maîtrise d’œuvre · AMO',
    subtitle: 'Fiches formation, parcours modulaires et articles du même périmètre — présentiel IDF.',
    links,
  };
}

function dedupeLinks(links: RelatedLinkItem[]): RelatedLinkItem[] {
  const pool = isParcoursMetiers2027Visible()
    ? links
    : links.filter((l) => !isParcoursMetiersPublicHref(l.href));
  const seen = new Set<string>();
  const out: RelatedLinkItem[] = [];
  for (const l of pool) {
    const key = l.href.replace(/\/$/, '') || '/';
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(l);
  }
  return out;
}

/** Cluster commande publique — pilier + lots (RelatedLinks : liens hors ceux déjà inline). */
function buildMarchePublicClusterLinks(path: string): RelatedLinkItem[] | null {
  const pillar = LINKS.formationIaMarchePublicTravaux;
  const lotEtancheite = LINKS.formationIaMarchePublicEtancheite;
  if (path !== pillar && path !== lotEtancheite) return null;

  const pool: RelatedLinkItem[] = [
    {
      href: LINKS.formationChargeAffairesBtp,
      label: "Formation IA chargé d'affaires BTP",
      description: 'Quotidien AO / suivi commercial — complément métier.',
    },
    {
      href: LINKS.iaAnalyseDce,
      label: 'Analyser un DCE avec l’IA',
      description: 'Méthode transactionnelle CCTP, CCAP, RC.',
    },
    {
      href: LINKS.iaMemoireTechnique,
      label: 'Rédiger un mémoire technique avec l’IA',
      description: 'Structure et relecture — hors fiche catalogue.',
    },
    {
      href: LINKS.formationIleDeFrance,
      label: 'Formation IA BTP en Île-de-France',
      description: `Hub géo — présentiel ${IDF_ZONE_INTERVENTION}.`,
    },
    {
      href: LINKS.blogIaMemoireTechniqueAppelOffresGuide2026,
      label: 'Guide mémoire technique & appels d’offres 2026',
      description: 'Article blog — méthode en 5 étapes.',
    },
  ];

  if (path === pillar) {
    return dedupeLinks(pool).slice(0, 5);
  }

  // Lot : compléter si besoin (pilier / AO / métier exclus via excludeHrefs page)
  return dedupeLinks([
    {
      href: LINKS.formationIaCouvreurBtp,
      label: 'Formation IA couvreur BTP',
      description: 'Interfaces couverture / étanchéité — angle quotidien.',
    },
    ...pool,
  ]).slice(0, 5);
}

function finalizeClusterForParcoursVisibility(
  config: ClusterPageConfig | null,
): ClusterPageConfig | null {
  if (!config) return null;
  const links = isParcoursMetiers2027Visible()
    ? config.links
    : config.links.filter((l) => !isParcoursMetiersPublicHref(l.href));
  if (links.length < 3) return null;
  return { ...config, links };
}

/**
 * Retourne le bloc de maillage cluster pour une URL, ou `null` si hors cluster.
 */
function resolveClusterRelatedLinks(path: string): ClusterPageConfig | null {
  const normalized = path.replace(/\/$/, '') || '/';

  if (!isParcoursMetiers2027Visible()) {
    if (normalized === LINKS.parcoursMetiers) return null;
    if (normalized.startsWith(`${LINKS.formations}/parcours/`)) return null;
  }

  // --- Géo ---
  if (normalized === LINKS.formationIleDeFrance) {
    return {
      cluster: 'geo',
      title: 'Formations IA BTP par département en Île-de-France',
      subtitle: `Pilier géo : accédez aux landings locales (${IDF_ZONE_INTERVENTION}).`,
      links: buildGeoPillarLinks(),
    };
  }
  if (normalized === LINKS.formationIaParis) {
    return {
      cluster: 'geo',
      title: 'Continuer autour de la formation IA à Paris',
      subtitle: 'Pilier régional, départements voisins et pages métier proches.',
      links: dedupeLinks([
        {
          href: LINKS.formationIleDeFrance,
          label: 'Formation IA BTP Île-de-France — vue régionale',
          description: 'Pilier géo : formats intra / session collective, 8 départements.',
        },
        {
          href: LINKS.formationParis,
          label: 'Formation IA BTP Paris (75)',
          description: 'Landing locale intramuros — sessions présentiel.',
        },
        {
          href: LINKS.formationIaBtpHautsDeSeine92,
          label: 'Formation IA BTP Hauts-de-Seine (92)',
          description: 'Département voisin — intra (dans vos locaux) ou en session collective.',
        },
        {
          href: LINKS.formationIaBtpSeineSaintDenis93,
          label: 'Formation IA BTP Seine-Saint-Denis (93)',
          description: 'Landing locale 93 — présentiel BTP.',
        },
        {
          href: LINKS.formationIaBtpValDeMarne94,
          label: 'Formation IA BTP Val-de-Marne (94)',
          description: 'Landing locale 94 — présentiel BTP.',
        },
        {
          href: LINKS.formations,
          label: 'Catalogue formations IA pour le BTP',
          description: `Programmes Qualiopi ${CATALOGUE_DUREE_BASES_IA_ONLY} (Les bases de l’IA) — devis, DCE, CR.`,
        },
        {
          href: LINKS.formateurIaBtp,
          label: 'Formatrice IA spécialisée BTP',
          description: 'Parcours et preuves EEAT de Laure Olivié.',
        },
        {
          href: LINKS.formationConducteurTravaux,
          label: 'Formation IA conducteur de travaux BTP',
          description: 'Page métier — CR, PPSPS, suivi chantier.',
        },
      ]).slice(0, 8),
    };
  }
  const geoSlug = geoSlugFromPath(normalized);
  if (geoSlug && GEO_DEPT[geoSlug]) {
    return {
      cluster: 'geo',
      title: 'Continuer dans le cluster Île-de-France',
      subtitle: 'Pilier régional, départements voisins et une page métier adaptée à votre bassin.',
      links: buildGeoSatelliteLinks(geoSlug),
    };
  }

  // --- Métiers ---
  if (normalized === LINKS.formationIaHub) {
    return {
      cluster: 'metiers',
      title: 'Formations IA par métier du BTP',
      subtitle: 'Hub métiers : pages satellites Qualiopi (électricité, chantier, direction…).',
      links: buildMetierHubLinks(),
    };
  }
  const metierLinks = buildMetierSatelliteLinks(normalized);
  if (metierLinks) {
    return {
      cluster: 'metiers',
      title: 'Maillage métiers — formation IA BTP',
      subtitle: 'Hub métiers, métiers proches, fiche catalogue et article de blog du même thème.',
      links: metierLinks,
    };
  }
  // Fallback satellites métier hors table dédiée
  if (
    /^\/formation-ia-.+-btp$/.test(normalized) ||
    normalized === LINKS.formationIaEtancheur ||
    normalized === LINKS.formateurIaBtp
  ) {
    return {
      cluster: 'metiers',
      title: 'Maillage métiers — formation IA BTP',
      subtitle: 'Hub métiers, pages proches et catalogue Qualiopi.',
      links: dedupeLinks([
        {
          href: LINKS.formationIaHub,
          label: 'Hub formation IA BTP — métiers & Île-de-France',
        },
        {
          href: LINKS.formationConducteurTravaux,
          label: 'Formation IA conducteur de travaux BTP',
        },
        {
          href: LINKS.formationChargeAffairesBtp,
          label: "Formation IA chargé d'affaires BTP",
        },
        {
          href: LINKS.formationIaBtpNiveau1BatimentTp,
          label: 'Catalogue Les bases de l’IA — Les bases de l’IA pour les professionnels du BTP',
        },
        {
          href: LINKS.blogFormationIaBtpGuide2026,
          label: 'Guide formation IA BTP 2026 (blog)',
        },
      ]).slice(0, 5),
    };
  }

  // --- Hub ressources gratuites ---
  if (normalized === LINKS.ressources || normalized === LINKS.ressourcesTutos) {
    return {
      cluster: 'usage',
      title: 'Du guide à la formation Qualiopi',
      subtitle: 'Méthodes transactionnelles, parcours métiers et catalogue en présentiel Île-de-France.',
      links: dedupeLinks([
        {
          href: LINKS.ressourcesTutos,
          label: 'Index des tutos PDF IA BTP',
          description: 'DCE, chantier, mémoire technique — téléchargements gratuits.',
        },
        {
          href: LINKS.iaAnalyseDce,
          label: 'Analyser un DCE avec l’IA',
          description: 'Page méthode — CCTP, CCAP, RC et grille GO/NO GO.',
        },
        {
          href: LINKS.iaDevis,
          label: 'IA pour devis et chiffrage bâtiment',
          description: 'Structurer devis et notes de visite avec validation humaine.',
        },
        {
          href: LINKS.parcoursMetiers,
          label: 'Parcours métiers — choisir selon ma fonction',
          description: 'Parcours modulaires dont MOE, AMO et conducteur de travaux.',
        },
        {
          href: LINKS.formations,
          label: 'Catalogue des formations IA BTP',
          description: 'Sessions Qualiopi — comparatif et tarifs.',
        },
        {
          href: LINKS.financement,
          label: 'Financement Constructys',
          description: 'Prise en charge possible selon éligibilité OPCO.',
        },
      ]).slice(0, 6),
    };
  }

  // --- Hub parcours métiers ---
  if (normalized === LINKS.parcoursMetiers) {
    return {
      cluster: 'catalogue',
      title: 'Passer du parcours au programme ou à la pratique',
      subtitle:
        'Catalogue Qualiopi, méthodes transactionnelles (DCE, CR, devis) et financement selon éligibilité.',
      links: dedupeLinks([
        {
          href: LINKS.formations,
          label: 'Catalogue complet des formations IA BTP',
          description: 'Fiches programme, tarifs et sessions collectives.',
        },
        {
          href: LINKS.parcoursChargeAffairesBtp,
          label: 'Parcours Chargé d’affaires BTP',
          description: 'Chiffrage, appels d’offres et suivi d’affaire.',
        },
        {
          href: LINKS.parcoursConducteurDeTravaux,
          label: 'Parcours Conducteur de travaux',
          description: 'De la passation à la réception — modules + IA.',
        },
        {
          href: LINKS.parcoursMaitreOeuvre,
          label: 'Parcours IA maître d’œuvre · MOE',
          description: 'Initiation, MOE, Claude et assistants — 4 modules.',
        },
        {
          href: LINKS.parcoursAmoBtp,
          label: 'Parcours IA AMO BTP',
          description: 'Initiation, AMO et appels d’offres.',
        },
        {
          href: LINKS.iaAnalyseDce,
          label: 'Analyser un DCE avec l’IA',
          description: 'Méthode CCTP, CCAP, RC — avant la session IA appels d’offres.',
        },
        {
          href: LINKS.iaCompteRenduChantier,
          label: 'Comptes rendus de chantier avec l’IA',
          description: 'Skill PDF et bonnes pratiques terrain.',
        },
        {
          href: LINKS.financement,
          label: 'Financement Constructys — formation IA BTP',
          description: 'Prise en charge possible selon éligibilité OPCO.',
        },
      ]).slice(0, 6),
    };
  }

  if (normalized === LINKS.formationIaBtp) {
    return {
      cluster: 'moe-amo',
      title: 'Montée en compétences MOE et AMO',
      subtitle: 'Sessions catalogue et parcours modulaires — présentiel IDF (session collective et intra) · intra métropoles sur demande.',
      links: dedupeLinks([
        {
          href: LINKS.formationIaMaitriseOeuvre,
          label: 'Formation IA maîtres d’œuvre et MOE',
          description: 'CR, OS, avenants, situations — validation humaine.',
        },
        {
          href: LINKS.formationIaAssistanceMaitriseOuvrage,
          label: 'Formation IA assistance maîtrise d’ouvrage (AMO)',
          description: 'Synthèses MOA, consultations et suivi de dossiers.',
        },
        {
          href: LINKS.parcoursMaitreOeuvre,
          label: 'Parcours IA maître d’œuvre',
          description: 'Trois modules (4 h + 7 h + 14 h) — parcours 1 080 € HT.',
        },
        {
          href: LINKS.parcoursAmoBtp,
          label: 'Parcours IA AMO BTP',
          description: 'Initiation, AMO et analyse d’appels d’offres.',
        },
        {
          href: LINKS.formations,
          label: 'Catalogue complet des formations',
          description: 'Comparer durées et tarifs HT / participant.',
        },
      ]).slice(0, 5),
    };
  }

  const moeAmoCluster = buildMoeAmoClusterLinks(normalized);
  if (moeAmoCluster) return moeAmoCluster;

  // --- Catalogue ---
  if (normalized === LINKS.formations) {
    const count = getCatalogueFormationsCount();
    return {
      cluster: 'catalogue',
      title: 'Parcours du catalogue Qualiopi',
      subtitle: `${count} fiches programme — ${FORMATIONS[0].code} à ${FORMATIONS[FORMATIONS.length - 1].code}`,
      links: buildCataloguePillarLinks(),
    };
  }
  const catLinks = buildCatalogueSatelliteLinks(normalized);
  if (catLinks) {
    return {
      cluster: 'catalogue',
      title: 'Autour de cette formation catalogue',
      subtitle: 'Catalogue, page métier, zone IDF et lecture blog complémentaire.',
      links: catLinks,
    };
  }

  // --- Claude ---
  if (CLAUDE_PAGES.includes(normalized as (typeof CLAUDE_PAGES)[number])) {
    return {
      cluster: 'claude',
      title:
        normalized === LINKS.claudeAiBtp
          ? 'Formations et landings Claude AI BTP'
          : 'Cluster Claude AI — guide et formations',
      subtitle:
        normalized === LINKS.claudeAiBtp
          ? 'Différenciez les intentions : guide, landings et fiches catalogue Claude.'
          : 'Toutes les pages Claude renvoient vers le guide pilier /claude-ai-btp.',
      links: buildClaudeLinks(normalized),
    };
  }

  // --- Marché public de travaux ---
  const marchePublicLinks = buildMarchePublicClusterLinks(normalized);
  if (marchePublicLinks) {
    return {
      cluster: 'marche-public',
      title: 'Cluster marché public de travaux',
      subtitle: 'Pilier commande publique, lots, fiche IA appels d’offres et méthodes DCE / mémoire.',
      links: marchePublicLinks,
    };
  }

  // --- Pages usage (méthodes transactionnelles : DCE, CR, mémoire, devis) ---
  const usageCluster = buildUsageTaskPageCluster(normalized);
  if (usageCluster) return usageCluster;

  return null;
}

/** Pages « comment faire » — formation catalogue, parcours, tutos, financement. */
function buildUsageTaskPageCluster(path: string): ClusterPageConfig | null {
  const byPath: Record<string, Omit<ClusterPageConfig, 'cluster'>> = {
    [LINKS.iaAnalyseDce]: {
      title: 'Se former sur l’analyse de DCE avec l’IA',
      subtitle:
        'Formation Qualiopi, veille marchés publics, tutoriel PDF et financement OPCO selon éligibilité.',
      links: dedupeLinks([
        {
          href: LINKS.formationAO,
          label: 'Formation IA appels d’offres BTP',
          description: 'DCE, checklist et mémoire technique — session catalogue IA appels d’offres.',
        },
        {
          href: LINKS.appelsOffres,
          label: 'Veille appels d’offres BTP',
          description: 'Marchés publics travaux et maîtrise d’œuvre — gratuit, mis à jour 2×/jour.',
        },
        {
          href: LINKS.formationIaAssistanceMaitriseOuvrage,
          label: 'Formation IA AMO bâtiment',
          description: 'Comparer et synthétiser les offres côté maîtrise d’ouvrage.',
        },
        {
          href: LINKS.parcoursAmoBtp,
          label: 'Parcours IA AMO BTP',
          description: 'Initiation, mission AMO et appels d’offres.',
        },
        {
          href: LINKS.parcoursChargeAffairesBtp,
          label: 'Parcours Chargé d’affaires BTP',
          description: 'Chiffrage, AO et suivi d’affaire — modules métier + IA.',
        },
        {
          href: LINKS.tutoAnalyseDce,
          label: 'Tutoriel PDF — analyser un DCE',
          description: 'Méthode pas à pas CCTP, CCAP et pièces jointes.',
        },
        {
          href: LINKS.guideRepondreAoBtpOfc2026,
          label: 'Guide AO BTP 2026 (PDF gratuit)',
          description: 'Version 4 — 24 pages, 6 prompts, Claude et ChatGPT, méthode en 5 étapes.',
        },
        {
          href: LINKS.iaMemoireTechnique,
          label: 'Rédiger un mémoire technique avec l’IA',
          description: 'Enchaîner après l’analyse DCE — structure et relecture.',
        },
        {
          href: LINKS.financement,
          label: 'Financement Constructys — formation IA BTP',
          description: 'Prise en charge possible selon éligibilité — dossier et convention.',
        },
      ]),
    },
    [LINKS.iaMemoireTechnique]: {
      title: 'Formations et ressources — mémoire technique BTP',
      subtitle: 'Catalogue appels d’offres, veille marchés publics et méthode DCE.',
      links: dedupeLinks([
        {
          href: LINKS.formationAO,
          label: 'Formation IA appels d’offres BTP',
          description: 'Atelier mémoire technique et DCE en présentiel Île-de-France.',
        },
        {
          href: LINKS.appelsOffres,
          label: 'Veille appels d’offres BTP',
          description: 'Repérer les consultations en cours avant de rédiger le mémoire.',
        },
        {
          href: LINKS.iaAnalyseDce,
          label: 'Analyser un DCE avec l’IA',
          description: 'Étape amont — CCTP, CCAP, RC et grille GO/NO GO.',
        },
        {
          href: LINKS.parcoursChargeAffairesBtp,
          label: 'Parcours Chargé d’affaires BTP',
          description: 'Modules chiffrage, AO et suivi d’affaire.',
        },
        {
          href: LINKS.guideRepondreAoBtpOfc2026,
          label: 'Guide répondre aux AO BTP (2026)',
          description: 'PDF v4 — 24 pages, 6 prompts, Claude et ChatGPT, méthode en 5 étapes OFC.',
        },
        {
          href: LINKS.formationIaIntraEntrepriseBtp,
          label: 'Formation IA intra-entreprise BTP',
          description: 'Former toute une équipe sur vos dossiers réels.',
        },
      ]),
    },
    [LINKS.iaCompteRenduChantier]: {
      title: 'Se former sur les comptes rendus de chantier avec l’IA',
      subtitle: 'Parcours conducteur, formation conduite de travaux et tutoriels terrain.',
      links: dedupeLinks([
        {
          href: LINKS.formationConduiteTravauxSuiviChantier,
          label: 'Formation IA conduite de travaux et suivi chantier',
          description: 'CR, CCTP, PPSPS — session catalogue IA conduite de travaux.',
        },
        {
          href: LINKS.formationIaMaitriseOeuvre,
          label: 'Formation IA maîtrise d’œuvre',
          description: 'CR, OS et réserves côté MOE.',
        },
        {
          href: LINKS.parcoursMaitreOeuvre,
          label: 'Parcours IA maître d’œuvre',
          description: 'Module MOE + Claude + assistants.',
        },
        {
          href: LINKS.parcoursConducteurDeTravaux,
          label: 'Parcours Conducteur de travaux',
          description: 'De la passation à la réception — modules + usages IA.',
        },
        {
          href: LINKS.tutoCrChantier,
          label: 'Tutoriel — compte rendu de chantier',
          description: 'Skill PDF pour structurer vos CR avec l’IA.',
        },
        {
          href: LINKS.guideConducteurTravauxIaBtp,
          label: 'Guide PDF conducteur de travaux',
          description: 'Guide PDF édition 2 — 7 tutos Claude, ressource gratuite.',
        },
        {
          href: LINKS.financement,
          label: 'Financement des formations IA BTP',
          description: 'Constructys — selon éligibilité de votre entreprise.',
        },
      ]),
    },
    [LINKS.iaDevis]: {
      title: 'Formations IA — devis et chiffrage bâtiment',
      subtitle: 'Catalogue, parcours dirigeant ou chargé d’affaires, tutoriel skill devis.',
      links: dedupeLinks([
        {
          href: LINKS.formationIaEtudesPrixChiffrageBtp,
          label: 'Formation IA études de prix et chiffrage BTP',
          description: 'Landing thématique — DPGF, métrés, contrôles.',
        },
        {
          href: LINKS.formationIaBtpNiveau1BatimentTp,
          label: 'Les bases de l’IA pour les professionnels du BTP',
          description: 'Devis, emails, CR — session 4 h Qualiopi (Les bases de l’IA).',
        },
        {
          href: LINKS.parcoursDirigeantPmeBtp,
          label: 'Parcours Dirigeant de PME BTP',
          description: 'Pilotage des marges et contrôle des devis avant envoi.',
        },
        {
          href: LINKS.tutoSkillChiffrageDevisOfc,
          label: 'Tutoriel — skill chiffrage de devis',
          description: 'Préparer un chiffrage assisté avec validation humaine.',
        },
        {
          href: LINKS.financement,
          label: 'Financement OPCO',
          description: 'Prise en charge possible selon éligibilité.',
        },
      ]),
    },
  };

  const cfg = byPath[path];
  if (!cfg || cfg.links.length < 3) return null;
  return { cluster: 'usage', ...cfg };
}

export function getClusterRelatedLinks(path: string): ClusterPageConfig | null {
  return finalizeClusterForParcoursVisibility(resolveClusterRelatedLinks(path));
}

/** Hrefs déjà utilisés sur la page — à exclure des autres blocs de liens. */
export function getClusterRelatedHrefs(path: string): string[] {
  return getClusterRelatedLinks(path)?.links.map((l) => l.href) ?? [];
}
