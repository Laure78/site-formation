/**
 * Fil d'Ariane unifié — chemins relatifs + libellés (layout global, compatible client).
 */
import { FORMATIONS_CATALOG_SCHEMA } from '@/lib/schema-course-formations';
import { FORMATION_CITIES } from '@/lib/formation-cities';
import { getParcoursBySlug } from '@/data/catalogue-2027';
import { autoBreadcrumbFromPathname } from '@/lib/auto-breadcrumb';
import { LINKS } from '@/lib/internal-links';
import { formationsData } from '@/src/data/formations';
import { TUTOS } from '@/lib/tutos';
import { DEPARTEMENT_PAGES } from '@/lib/departement-pages';
import { getFormationIaEntry } from '@/lib/seo-formation-ia-hub-data';

/** Libellés fil d’Ariane blog — slug conservé, libellé public sans jargon. */
const BLOG_CRUMB_LABELS: Record<string, string> = {
  'formation-ia-inter-intra-btp': 'Formation IA session collective ou intra BTP',
  'subrogation-constructys-financement-formation-ia-btp-2026':
    'Formation IA BTP et Constructys : avancer les frais, puis se faire rembourser',
  'ia-batiment-dirigeants-equipes':
    'IA dans le bâtiment : ce que les dirigeants ont à apprendre de leurs équipes',
};

/** Libellés courts fil d’Ariane — sans importer `lib/cas-clients` (bundle client). */
const CAS_CLIENTS_CRUMB_LABELS: Record<string, string> = {
  'ia-fonctions-support-etancheite': 'Étanchéité',
  'ia-maitrise-oeuvre-tce-agencement': 'Maîtrise d’œuvre TCE',
  'ia-moex-logements-collectifs': 'MOEX',
  'ia-appels-offres-monument-historique': 'Patrimoine MH',
  'ia-entreprise-maconnerie-essonne': 'Maçonnerie (91)',
  'ia-administratif-chantier-essonne': 'Administratif chantier',
  'ia-niveau-1-entreprise-val-d-oise': 'Bases IA (95)',
  'ia-menuiserie-charpente-cpb-ffb': 'Menuiserie / charpente',
  'ia-entreprises-batiment-ffb': 'Entreprises FFB',
};

export type BreadcrumbHrefCrumb = { label: string; href: string; link?: boolean };

const EXACT: Record<string, string> = {
  '/formation-ia-intra-entreprise-btp': 'Formation IA intra-entreprise BTP',
  '/simulateur-cout-formation-ia-btp': 'Simulateur de tarif',
  '/simulateur-roi-formation-ia-btp': 'Simulateur ROI',
  '/ressources/creer-skill-chatgpt-claude-btp': 'Créer un skill ChatGPT et Claude',
  '/formations/ia-batiment-travaux-publics': 'Formation IA BTP',
  '/formations/ia-appels-offre-btp': 'Formation IA appels d’offres BTP',
  '/formations/ia-conduite-travaux-suivi-chantier': "L'IA appliquée à la conduite de travaux",
  '/formations/agents-ia-autonomes-btp': 'Construire ses agents IA pour le BTP',
  '/formations/automatiser-ses-taches-ia-btp': 'Automatiser ses tâches avec l’IA dans le BTP',
  '/formations/developpement-web-ia-sans-coder': 'Créer et héberger une application métier BTP avec l’IA',
};

const FORMATION_PATH_EXTRA_TITLES: Record<string, string> = {
  '/formations/ia-btp-morangis': 'Formation IA pour le BTP à Morangis',
  '/formations/ia-btp-longjumeau': 'Formation IA pour les pros du BTP à Longjumeau',
  '/formations/ia-pme-btp': 'Déployer l’IA dans une PME BTP',
  '/formations/ia-etudes-prix-chiffrage-btp': 'IA études de prix et chiffrage BTP',
  '/formations/application-metier-btp-niveau-1': 'Créer sa première application métier BTP',
  '/formations/application-metier-btp-niveau-2': 'Application métier BTP connectée',
  '/formations/application-metier-btp-niveau-3': 'Application métier BTP avancée avec l’IA',
  '/formations/maitriser-claude-ai-btp': 'Maîtriser Claude pour le BTP',
};

const ETUDES_TITLES: Record<string, string> = {
  '/etudes-de-cas/ffb-csfe': 'Étude de cas FFB & CSFE — Étanchéité',
  '/etudes-de-cas/compte-rendu-vocal-chantier-btp': 'Étude de cas — CR vocal de chantier',
};

const RETOURS_FORMATIONS_TITLES: Record<string, string> = {
  [LINKS.retoursFormations]: 'Retours de formation',
  [LINKS.retoursFormationsEstpEdubim2026]:
    'ESTP — EduBIM 2026 : l’intelligence artificielle au service de la gestion de chantier',
};

const RESSOURCES_TITLES: Record<string, string> = {
  '/ressources': 'Ressources',
  '/ressources/tutos': 'Tutos PDF IA BTP',
  '/ressources/ia-btp': 'Hub ressources IA BTP',
  '/ressources/ia-btp/10-cas-usage-concrets': 'IA dans le BTP : 10 cas d’usage concrets (2026)',
  '/ressources/guide-conducteur-de-travaux': 'Guide conducteur de travaux — édition 2 (7 tutos)',
  '/ressources/guide-conducteur-de-travaux/merci': 'Confirmation — guide envoyé',
  '/ressources/guide-maitrise-oeuvre-ia': "Guide Maître d'Œuvre × IA",
  '/ressources/guide-assistants-travaux-ofc': 'Guide des Assistants Travaux — 12 missions IA',
  '/ressources/bibliotheque-prompts-btp-par-metier': 'Bibliothèque prompts IA BTP par métier',
  '/ressources/guide-claude-btp-ofc': 'Guide Claude BTP — Projets, Skills, MCP',
  '/ressources/guide-claude-btp': 'Le guide Claude BTP',
  '/ressources/guide-chatgpt-btp': 'Le guide ChatGPT BTP',
  '/ressources/guide-ia-btp': 'Guide IA BTP',
  '/ressources/guide-dirigeant-btp-ofc': 'Guide du dirigeant BTP — 6 leviers IA',
  '/ressources/guide-chef-de-chantier-ofc': 'Guide du chef de chantier — 6 skills Claude',
  '/ressources/guide-rh-btp-ia-ofc': 'Guide RH du BTP × IA — 18 cas d’usage',
  '/ressources/guide-charge-affaires-ofc': 'Guide chargé d’affaires BTP × IA — 12 cas Claude',
  '/ressources/guide-repondre-ao-btp-ofc-2026':
    'Répondre AO BTP — méthode en 5 étapes (éd. 2026)',
  '/ressources/tuto-skill-pic': 'Skill PIC',
  ...Object.fromEntries(TUTOS.map((t) => [`/ressources/${t.slug}`, t.shortTitle])),
};

const GEO_BTP_REGIONAL_TITLES: Record<string, string> = {
  '/formation-ia-btp-ile-de-france': 'Formation IA BTP Île-de-France',
  '/formation-ia-btp-nantes': 'Formation IA BTP Nantes',
  '/formation-ia-btp-rennes': 'Formation IA BTP Rennes',
  '/formation-ia-btp-bordeaux': 'Formation IA BTP Bordeaux',
  '/formation-ia-btp-lyon': 'Formation IA BTP Lyon',
};

/** Pages hors catalogues / géo / métier — libellés pour le fil global. */
const STATIC_PAGE_TITLES: Record<string, string> = {
  '/formation-ia-btp-paris': 'Formation IA BTP Paris',
  '/formation-ia-paris': 'Formation IA à Paris',
  '/formateur-ia-btp': 'Formateur IA BTP',
  '/partenaires': 'Partenaires',
  '/claude-ai-btp': 'Claude AI BTP',
  '/formations-linkedin-learning': 'Formations LinkedIn Learning',
  '/checklist-ia-btp': 'Checklist IA BTP',
  '/skills-claude-btp': 'Skills Claude pour le BTP',
  '/skills-chatgpt-btp': 'Skills ChatGPT pour le BTP',
  '/outils-ia-btp': 'Outils IA BTP',
  '/outils/cas-usage-ia-btp': "Cas d'usage IA par métier",
  '/outils/verification-dtu-bework': 'Prototype DTU × devis',
  '/ia-analyse-dce-btp': "Analyse DCE avec l'IA",
  '/ia-redaction-cctp': 'Rédiger un CCTP avec l’IA',
  '/ia-analyse-offres-moe': 'Analyser et comparer les offres (MOE)',
  '/ia-dpgf-quantitatifs': 'DPGF et quantitatifs avec l’IA',
  [LINKS.iaMemoireTechnique]: "Mémoire technique avec l'IA (guide)",
  '/ia-compte-rendu-chantier': 'Compte rendu de chantier avec l\'IA',
  '/ia-devis-batiment': 'IA devis bâtiment',
  '/diagnostic-ia-btp': 'Diagnostic IA BTP',
  '/prendre-rdv': 'Prendre RDV',
  '/simulateur-cout-formation-ia-btp': 'Simulateur de tarif',
  '/simulateur-roi-formation-ia-btp': 'Simulateur ROI',
  '/contact': 'Contact',
  '/a-propos': 'À propos',
  '/formateurs': 'Formateurs',
  '/financement-constructys-formation-ia-btp': 'Financement Constructys',
  '/qualiopi': 'Certification Qualiopi',
  '/mentions-legales': 'Mentions légales',
  '/conditions-utilisation-plugin': 'Conditions plugin ChatGPT',
  '/politique-confidentialite': 'Confidentialité',
  '/reglement-interieur': 'Règlement intérieur',
  '/livret-accueil-stagiaire': "Livret d'accueil du stagiaire",
  '/informations-reglementaires': 'Informations réglementaires',
  '/cgv': 'CGV',
  '/reclamations': 'Réclamations',
  '/accessibilite-handicap': 'Accessibilité & handicap',
  '/annuaire-handicap': 'Annuaire handicap',
  '/indicateurs-resultats': 'Indicateurs de résultats',
  '/avis-clients': 'Avis clients',
};

function buildGeoBtpDeptLabels(): Record<string, string> {
  const labels: Record<string, string> = {};
  for (const d of DEPARTEMENT_PAGES) {
    labels[d.path] = `${d.nom} (${d.code})`;
  }
  return labels;
}

const GEO_BTP_DEPT_LABELS = buildGeoBtpDeptLabels();

const METIER_TITLES: Record<string, string> = {
  '/formation-ia-intra-entreprise-btp': 'Formation IA intra-entreprise BTP',
  '/formation-ia-electricien-btp': 'Formation IA Électricien BTP',
  '/formation-ia-conducteur-de-travaux-btp': 'Formation IA Conducteur de travaux',
  '/formation-ia-metreur-economiste-construction': 'Formation IA métreur & économiste',
  '/formation-ia-macon-btp': 'Formation IA maçon — devis, DTU 20.1',
  '/formation-ia-gros-oeuvre-btp': 'Formation IA gros œuvre — DCE, planning',
  '/formation-ia-plombier-btp': 'Formation IA plomberie sanitaire',
  '/formation-ia-charpentier-btp': 'Formation IA Charpentier BTP',
  '/formation-ia-charpentier-menuisier-btp': 'Formation IA Charpentier & Menuisier bois',
  '/formation-ia-menuisier-btp': 'Formation IA menuiserie & agencement',
  '/formation-ia-couvreur-btp': 'Formation IA couvreur-zingueur',
  '/formation-ia-peintre-btp': 'Formation IA Peintre BTP',
  '/formation-ia-plaquiste-btp': 'Formation IA plâtrerie',
  '/formation-ia-carreleur-btp': 'Formation IA entreprise de carrelage',
  '/formation-ia-isolation-btp': 'Formation IA entreprise d’isolation',
  '/formation-ia-vitrier-btp': 'Formation IA Vitrier BTP',
  '/formation-ia-ferrailleur-btp': 'Formation IA ferrailleur BTP',
  [LINKS.formationAO]: "Formation IA appels d'offres BTP",
  '/formation-ia-dirigeant-btp': 'Formation IA direction d’entreprise BTP',
  '/formation-ia-dirigeant-pme-btp': 'Formation IA pour les PME du BTP',
  '/formation-ia-rh-responsable-formation-btp': 'Formation IA RH et responsable formation BTP',
  '/formation-ia-charge-affaires-btp': 'Formation IA chargé d\'affaires',
  '/formation-ia-assistante-administrative-btp': 'Formation IA assistante administrative & gestion BTP',
  '/formation-ia-assistante-travaux': 'Formation IA assistante travaux',
  '/formation-ia-travaux-publics': 'Formation IA travaux publics',
  '/formation-ia-bureau-etudes-btp': "Formation IA bureau d'études BTP",
  '/formation-ia-chef-chantier-tp': 'Formation IA chef de chantier TP',
  '/formation-ia-qse-prevention-btp': 'Formation IA QSE & prévention BTP',
  '/formation-ia-achats-approvisionnement-btp': 'Formation IA achats & approvisionnement BTP',
  '/formation-ia-genie-climatique-btp': 'Formation IA génie climatique / CVC',
  '/formation-ia-metallerie-serrurerie-btp': 'Formation IA métallerie & serrurerie',
  '/formation-ia-etancheur': 'Formation IA pour Étancheur',
  '/formation-ia-marche-public-travaux': 'Formation IA marché public de travaux',
  '/formation-ia-marche-public-etancheite': 'Formation IA marché public étanchéité',
};

function humanizeSegment(seg: string): string {
  const SMALL = new Set(['de', 'du', 'des', 'la', 'le', 'les', 'et', 'ou', 'à', 'en', 'un', 'une', 'd', 'l']);
  const words = seg.split('-').filter(Boolean);
  return words
    .map((w, i) => {
      const lower = w.toLowerCase();
      if (i > 0 && SMALL.has(lower)) return lower;
      if (lower === 'ia' || lower === 'btp' || lower === 'tp' || lower === 'ao' || lower === 'dce' || lower === 'cctp') {
        return lower.toUpperCase();
      }
      if (lower === 'idf') return 'IDF';
      return w.charAt(0).toUpperCase() + w.slice(1);
    })
    .join(' ');
}

function formationMetierTitle(pathNorm: string): string {
  if (METIER_TITLES[pathNorm]) return METIER_TITLES[pathNorm];
  const slug = pathNorm.replace(/^\/formation-ia-/, '');
  if (slug.endsWith('-btp')) {
    const metier = humanizeSegment(slug.replace(/-btp$/, ''));
    return `Formation IA ${metier} BTP`;
  }
  if (slug.endsWith('-tp')) {
    const metier = humanizeSegment(slug.replace(/-tp$/, ''));
    return `Formation IA ${metier} TP`;
  }
  return `Formation IA ${humanizeSegment(slug)}`;
}

function isFormationMetierLanding(pathNorm: string): boolean {
  if (!pathNorm.startsWith('/formation-ia-')) return false;
  if (pathNorm.startsWith('/formation-ia-btp')) return false;
  if (pathNorm.startsWith('/formation-ia/')) return false;
  return true;
}

function fromAuto(pathname: string): BreadcrumbHrefCrumb[] {
  return autoBreadcrumbFromPathname(pathname).map(({ name, path }) => ({
    label: name,
    href: path,
  }));
}

function formationLeafTitle(pathNorm: string): string {
  if (FORMATION_PATH_EXTRA_TITLES[pathNorm]) return FORMATION_PATH_EXTRA_TITLES[pathNorm];
  const fromCatalog = FORMATIONS_CATALOG_SCHEMA.find((e) => e.path === pathNorm);
  if (fromCatalog) return fromCatalog.name;
  const slug = pathNorm.replace(/^\/formations\//, '');
  const fromData = formationsData[slug as keyof typeof formationsData];
  if (fromData) return fromData.name;
  for (const city of Object.values(FORMATION_CITIES)) {
    if (city.path === pathNorm) {
      return `Formation IA pour le BTP à ${city.ville}`;
    }
  }
  return humanizeSegment(slug);
}

function blogTrail(pathNorm: string): BreadcrumbHrefCrumb[] {
  if (pathNorm === '/blog') {
    return [
      { label: 'Accueil', href: '/' },
      { label: 'Blog', href: '/blog' },
    ];
  }
  const articleMatch = pathNorm.match(/^\/blog\/([^/]+)$/);
  if (articleMatch && !['page', 'categorie'].includes(articleMatch[1])) {
    const slug = articleMatch[1];
    return [
      { label: 'Accueil', href: '/' },
      { label: 'Blog', href: '/blog' },
      { label: BLOG_CRUMB_LABELS[slug] ?? humanizeSegment(slug), href: pathNorm },
    ];
  }
  return fromAuto(pathNorm);
}

function formationsTrail(pathNorm: string): BreadcrumbHrefCrumb[] {
  if (pathNorm === '/formations') {
    return [
      { label: 'Accueil', href: '/' },
      { label: 'Catalogue de formations', href: '/formations' },
    ];
  }

  if (pathNorm === LINKS.parcoursMetiers) {
    return [
      { label: 'Accueil', href: '/' },
      { label: 'Formations', href: '/formations' },
      { label: 'Parcours métiers', href: LINKS.parcoursMetiers },
    ];
  }

  const parcoursMatch = pathNorm.match(/^\/formations\/parcours\/([^/]+)$/);
  if (parcoursMatch) {
    const parcours = getParcoursBySlug(parcoursMatch[1]);
    const title = parcours?.titre ?? humanizeSegment(parcoursMatch[1]);
    return [
      { label: 'Accueil', href: '/' },
      { label: 'Formations', href: '/formations' },
      { label: 'Parcours métiers', href: LINKS.parcoursMetiers },
      { label: title, href: pathNorm },
    ];
  }

  const title =
    EXACT[pathNorm] ??
    FORMATIONS_CATALOG_SCHEMA.find((e) => e.path === pathNorm)?.name ??
    formationLeafTitle(pathNorm);

  return [
    { label: 'Accueil', href: '/' },
    { label: 'Formations', href: '/formations' },
    { label: title, href: pathNorm },
  ];
}

function casClientsTrail(pathNorm: string): BreadcrumbHrefCrumb[] {
  const hub = { label: 'Cas clients', href: LINKS.casClients };
  if (pathNorm === LINKS.casClients) {
    return [{ label: 'Accueil', href: '/' }, hub];
  }
  const slug = pathNorm.split('/').pop() ?? '';
  const title = CAS_CLIENTS_CRUMB_LABELS[slug] ?? humanizeSegment(slug);
  return [{ label: 'Accueil', href: '/' }, hub, { label: title, href: pathNorm }];
}

function etudesTrail(pathNorm: string): BreadcrumbHrefCrumb[] {
  const hub = { label: 'Cas clients', href: LINKS.casClients };
  const title = ETUDES_TITLES[pathNorm] ?? humanizeSegment(pathNorm.split('/').pop() ?? '');
  return [{ label: 'Accueil', href: '/' }, hub, { label: title, href: pathNorm }];
}

function retoursFormationsTrail(pathNorm: string): BreadcrumbHrefCrumb[] {
  const hub = { label: 'Retours de formation', href: LINKS.retoursFormations };
  if (pathNorm === LINKS.retoursFormations) {
    return [{ label: 'Accueil', href: '/' }, hub];
  }
  const title =
    RETOURS_FORMATIONS_TITLES[pathNorm] ?? humanizeSegment(pathNorm.split('/').pop() ?? '');
  return [{ label: 'Accueil', href: '/' }, hub, { label: title, href: pathNorm }];
}

function formationIaHubTrail(pathNorm: string): BreadcrumbHrefCrumb[] | null {
  if (pathNorm === '/formation-ia') {
    return [
      { label: 'Accueil', href: '/' },
      { label: 'Formation IA appliquée au bâtiment (hub)', href: pathNorm },
    ];
  }

  const hubMatch = pathNorm.match(/^\/formation-ia\/([^/]+)$/);
  if (!hubMatch) return null;

  const entry = getFormationIaEntry(hubMatch[1]);
  if (!entry) return null;

  const leafLabel =
    entry.kind === 'metier' && entry.metier
      ? entry.metier.label
      : entry.kind === 'ville' && entry.ville
        ? entry.ville.label
        : humanizeSegment(hubMatch[1]);

  return [
    { label: 'Accueil', href: '/' },
    { label: 'Formation IA pour le BTP', href: '/formation-ia-btp' },
    { label: leafLabel, href: pathNorm },
  ];
}

function geoBtpRegionalTrail(pathNorm: string): BreadcrumbHrefCrumb[] | null {
  const title = GEO_BTP_REGIONAL_TITLES[pathNorm];
  if (!title) return null;

  return [
    { label: 'Accueil', href: '/' },
    { label: title, href: pathNorm },
  ];
}

function geoBtpDeptTrail(pathNorm: string): BreadcrumbHrefCrumb[] | null {
  const deptLabel = GEO_BTP_DEPT_LABELS[pathNorm];
  if (!deptLabel) return null;

  // Paris : libellé plus explicite que « Paris (75) »
  const leaf =
    pathNorm === '/formation-ia-btp-paris'
      ? 'Formation IA BTP Paris'
      : deptLabel;

  return [
    { label: 'Accueil', href: '/' },
    { label: 'Formations', href: '/formations' },
    { label: leaf, href: pathNorm },
  ];
}

const APPELS_OFFRES_TITLES: Record<string, string> = {
  '/appels-offres': 'Appels d’offres BTP',
  '/appels-offres/travaux': 'Travaux',
  '/appels-offres/architecture-ingenierie': 'Architecture et ingénierie',
  '/appels-offres/sources': 'Sources et licences',
  '/appels-offres/archives': 'Archives',
  '/appels-offres/barometre-ile-de-france': 'Baromètre Île-de-France',
};

/** Fil d’Ariane veille AO — Accueil › Ressources › Appels d’offres [› …]. */
function appelsOffresTrail(pathNorm: string): BreadcrumbHrefCrumb[] | null {
  if (!pathNorm.startsWith('/appels-offres')) return null;

  const ressources = { label: 'Ressources', href: LINKS.ressources };
  const hub = { label: 'Appels d’offres BTP', href: LINKS.appelsOffres };

  if (pathNorm === '/appels-offres') {
    return [{ label: 'Accueil', href: '/' }, ressources, hub];
  }

  const avisMatch = pathNorm.match(/^\/appels-offres\/avis\/([^/]+)$/);
  if (avisMatch) {
    return [
      { label: 'Accueil', href: '/' },
      ressources,
      hub,
      { label: 'Avis', href: pathNorm },
    ];
  }

  const travauxDept = pathNorm.match(/^\/appels-offres\/travaux\/([^/]+)$/);
  if (travauxDept) {
    return [
      { label: 'Accueil', href: '/' },
      ressources,
      hub,
      { label: 'Travaux', href: LINKS.appelsOffresTravaux },
      { label: humanizeSegment(travauxDept[1]), href: pathNorm },
    ];
  }

  const archiDept = pathNorm.match(/^\/appels-offres\/architecture-ingenierie\/([^/]+)$/);
  if (archiDept) {
    return [
      { label: 'Accueil', href: '/' },
      ressources,
      hub,
      { label: 'Architecture et ingénierie', href: LINKS.appelsOffresArchiInge },
      { label: humanizeSegment(archiDept[1]), href: pathNorm },
    ];
  }

  const title = APPELS_OFFRES_TITLES[pathNorm] ?? humanizeSegment(pathNorm.replace(/^\/appels-offres\//, ''));
  return [{ label: 'Accueil', href: '/' }, ressources, hub, { label: title, href: pathNorm }];
}

function ressourcesTrail(pathNorm: string): BreadcrumbHrefCrumb[] {
  const hub = { label: 'Ressources', href: '/ressources' };
  if (pathNorm === '/ressources') {
    return [{ label: 'Accueil', href: '/' }, hub];
  }
  if (pathNorm === '/ressources/guide-conducteur-de-travaux/merci') {
    return [
      { label: 'Accueil', href: '/' },
      hub,
      {
        label: RESSOURCES_TITLES['/ressources/guide-conducteur-de-travaux'],
        href: '/ressources/guide-conducteur-de-travaux',
      },
      { label: RESSOURCES_TITLES[pathNorm], href: pathNorm },
    ];
  }
  if (pathNorm === '/ressources/ia-btp/10-cas-usage-concrets') {
    return [
      { label: 'Accueil', href: '/' },
      hub,
      { label: RESSOURCES_TITLES['/ressources/ia-btp'], href: '/ressources/ia-btp' },
      { label: RESSOURCES_TITLES[pathNorm], href: pathNorm },
    ];
  }
  const title =
    RESSOURCES_TITLES[pathNorm] ??
    humanizeSegment(pathNorm.replace(/^\/ressources\//, '').replace(/\//g, ' '));
  return [{ label: 'Accueil', href: '/' }, hub, { label: title, href: pathNorm }];
}

/**
 * Construit le fil d'Ariane pour une URL interne (sans trailing slash).
 * Retourne [] sur l'accueil ou les zones admin.
 */
export function buildBreadcrumbTrail(pathname: string): BreadcrumbHrefCrumb[] {
  const pathNorm = (pathname || '/').replace(/\/$/, '') || '/';
  if (pathNorm === '/') return [];
  if (pathNorm.startsWith('/admin')) return [];
  if (pathNorm.startsWith('/demo/')) return [];
  if (pathNorm.startsWith('/outils/demo-')) return [];

  // Hub formateurs — traité en tête pour éviter un écart SSR / hydratation client.
  if (pathNorm === '/formateurs') {
    return [
      { label: 'Accueil', href: '/' },
      { label: 'À propos', href: '/a-propos' },
      { label: 'Formateurs', href: '/formateurs' },
    ];
  }

  if (pathNorm === LINKS.parcoursMetiers) {
    return formationsTrail(pathNorm);
  }

  if (pathNorm.startsWith('/formations')) {
    return formationsTrail(pathNorm);
  }

  if (pathNorm.startsWith('/blog')) {
    return blogTrail(pathNorm);
  }

  if (pathNorm.startsWith('/cas-clients')) {
    return casClientsTrail(pathNorm);
  }

  if (pathNorm.startsWith('/etudes-de-cas')) {
    return etudesTrail(pathNorm);
  }

  if (pathNorm.startsWith('/retours-formations')) {
    return retoursFormationsTrail(pathNorm);
  }

  if (pathNorm.startsWith('/ressources')) {
    return ressourcesTrail(pathNorm);
  }

  if (pathNorm === LINKS.diagnostic) {
    return [
      { label: 'Accueil', href: '/' },
      { label: 'Ressources', href: LINKS.ressources },
      { label: 'Diagnostic IA BTP', href: LINKS.diagnostic },
    ];
  }

  if (pathNorm === LINKS.simulateurRoiFormationIaBtp) {
    return [
      { label: 'Accueil', href: '/' },
      { label: 'Entreprises', href: LINKS.formationIaIntraEntrepriseBtp },
      { label: 'Simulateur ROI', href: LINKS.simulateurRoiFormationIaBtp },
    ];
  }

  const appelsOffres = appelsOffresTrail(pathNorm);
  if (appelsOffres) return appelsOffres;

  const geoRegional = geoBtpRegionalTrail(pathNorm);
  if (geoRegional) return geoRegional;

  const geoDept = geoBtpDeptTrail(pathNorm);
  if (geoDept) return geoDept;

  const formationIaHub = formationIaHubTrail(pathNorm);
  if (formationIaHub) return formationIaHub;

  if (isFormationMetierLanding(pathNorm)) {
    return [
      { label: 'Accueil', href: '/' },
      { label: 'Formations', href: '/formations' },
      { label: formationMetierTitle(pathNorm), href: pathNorm },
    ];
  }

  if (STATIC_PAGE_TITLES[pathNorm]) {
    // Pages outils imbriquées : Accueil › Outils IA BTP › …
    if (pathNorm.startsWith('/outils/') && pathNorm !== '/outils-ia-btp') {
      return [
        { label: 'Accueil', href: '/' },
        { label: 'Outils IA BTP', href: '/outils-ia-btp' },
        { label: STATIC_PAGE_TITLES[pathNorm], href: pathNorm },
      ];
    }
    return [
      { label: 'Accueil', href: '/' },
      { label: STATIC_PAGE_TITLES[pathNorm], href: pathNorm },
    ];
  }

  return fromAuto(pathNorm);
}
