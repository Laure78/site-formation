/**
 * Pages locales « formation IA pour le BTP » par département d’Île-de-France (+77).
 * Contenus longs (SEO) — maillage : LINKS dans le composant.
 */
import { CATALOGUE_NIV_RANGE } from '@/data/formations';
import type { FormationIaBtpDeptLandingConfig } from '@/components/formation-ia-btp/FormationIaBtpDepartementLanding';
import type { FAQItem } from '@/lib/faq';
import { LINKS } from '@/lib/internal-links';
import { buildDeptMetaDescription } from '@/lib/meta-description';
import { buildIdfDeptPageTitle } from '@/lib/seo-geo-keywords';
import {
  deptDe,
  deptLocatif,
  deptWithArticle,
  getDeptGrammar,
  type DeptGrammar,
} from '@/lib/formation-ia-btp-dept-grammar';
import { DEPARTEMENT_PAGE_PATHS, TEMOIGNAGES_REGION_IDF } from '@/lib/departement-pages';
import { FINANCEMENT_FORMULATION_PRUDENTE } from '@/lib/financement-copy';
import { MARQUE_COMMERCIALE } from '@/lib/marque-identite';
import { libelleGrilleDureesCatalogue } from '@/lib/catalogue-duree-copy';
/** Titre + citations région — même jeu que `TemoignagesRegion` (pas de localisation inventée). */
const TEMOIGNAGES_REGION_BLOCK = {
  temoignagesTitle: 'Témoignages de professionnels en Île-de-France',
  temoignages: TEMOIGNAGES_REGION_IDF.map((t) => ({ text: t.text, attribution: t.attribution })),
} as const;

/** Marque commerciale — textes promotionnels départements. */
const MARQUE = MARQUE_COMMERCIALE;
const GRILLE_DUREES_CATALOGUE = libelleGrilleDureesCatalogue();
function capitalizeLocatif(grammar: DeptGrammar): string {
  const loc = deptLocatif(grammar);
  return loc.charAt(0).toUpperCase() + loc.slice(1);
}

/** 2 questions géo complémentaires — évite le copier-coller identique sur tous les départements. */
const DEPT_GEO_FAQ_EXTRA: Record<string, FAQItem[]> = {
  '78': [
    {
      q: 'Quelle formation IA choisir pour une PME yvelinoise qui débute ?',
      a: `Les bases de l’IA (4 h) pour devis, emails et CR — puis IA appels d’offres (7 h) si les appels d’offres dominent. Orientation : <a href="${LINKS.formations}">catalogue formations</a> ou <a href="${LINKS.prendreRdv}">rendez-vous découverte</a>.`,
    },
    {
      q: 'Les frais de déplacement sont-ils facturés en intra dans les Yvelines ?',
      a: 'Précisés au devis après le rendez-vous découverte — rien n’est engagé sans convention signée.',
    },
  ],
  '91': [
    {
      q: 'Une entreprise du plateau de Saclay peut-elle former plusieurs métiers le même jour ?',
      a: `Les modules catalogue durent 4 h (niveau 1), 7 h (niveau 2) ou 14 h sur 2 jours (niveau 3) selon la fiche. Deux sessions sur deux thèmes (ex. devis Les bases de l’IA puis appels d’offres IA appels d’offres) sont possibles la même semaine selon disponibilités — voir <a href="${LINKS.formationAO}">formation appels d’offres</a> (7 h).`,
    },
    {
      q: 'Combien de temps à l’avance réserver une date en Essonne ?',
      a: `Agendas intra souvent complets 3 à 6 semaines en IDF. Urgence : le signaler lors de la <a href="${LINKS.prendreRdv}">rendez-vous découverte</a>.`,
    },
  ],
  '92': [
    {
      q: 'Proposez-vous des sessions pour équipes tertiaires / MOE dans le 92 ?',
      a: `Oui — parcours MOE et IA appels d’offres selon le besoin : <a href="${LINKS.formationIaMaitriseOeuvre}">formation IA maîtrise d’œuvre</a>.`,
    },
    {
      q: 'Peut-on travailler sur un DCE tertiaire dense pendant la session ?',
      a: 'Oui, en intra sur dossiers anonymisés : synthèse CCTP, trame mémoire, liste de questions MOE — relecture humaine obligatoire.',
    },
  ],
  '93': [
    {
      q: 'La formation convient-elle aux marchés publics type Grand Paris ?',
      a: `Oui pour structurer la lecture DCE et le brouillon de mémoire — pas pour chiffrer à votre place. Programme : <a href="${LINKS.formationAO}">IA appels d’offres appels d’offres</a>.`,
    },
    {
      q: 'Peut-on former une équipe gros œuvre / TP en intra à Saint-Denis ou Montreuil ?',
      a: 'Oui, en intra dans vos locaux : exercices sur vos CR, courriers et extraits CCTP réels.',
    },
  ],
  '94': [
    {
      q: 'Un conducteur de travaux du Val-de-Marne peut-il cibler CR et réception ?',
      a: `Oui — voir <a href="${LINKS.formationConducteurTravaux}">formation IA conducteur de travaux</a> et fiche <a href="${LINKS.formationConduiteTravauxSuiviChantier}">IA conduite de travaux</a>.`,
    },
    {
      q: 'Faut-il réserver longtemps à l’avance pour une intra en 94 ?',
      a: `Comptez souvent 3 à 6 semaines pour caler une intra IDF. Contact : <a href="${LINKS.prendreRdv}">rendez-vous découverte gratuit</a>.`,
    },
  ],
  '95': [
    {
      q: 'Une TPE du Val-d’Oise sans assistant administratif peut-elle suivre la formation ?',
      a: `Oui — Les bases de l’IA vise devis, relances et courriers. Complément : <a href="${LINKS.iaDevis}">méthode IA devis bâtiment</a>.`,
    },
    {
      q: 'Interventions possibles entre Cergy et le secteur Roissy ?',
      a: 'Oui en intra ; les créneaux et la logistique sont cadrés au devis (déplacement inclus IDF, sans surprise avant convention).',
    },
  ],
};

function faqGeoBase(grammar: DeptGrammar, code: string, villes: string): FAQItem[] {
  const d = `${grammar.nom} (${code})`;
  const locatif = deptLocatif(grammar);
  const core: FAQItem[] = [
    {
      q: `Intervenez-vous dans tout le département ${d} ?`,
      a: `Oui. Intra (dans vos locaux) ou en session collective ${locatif}, selon calendrier. Siège à Paris (75012) — déplacements vers ${villes} courants. Zones éloignées : journée bloquée ou demi-journées.`,
    },
    {
      q: 'Comment se déroule une session intra-entreprise pour mon équipe ?',
      a: `Session réservée à votre entreprise (durée selon fiche : 4 h, 7 h ou 14 h), sur vos devis, CCTP et courriers — format fréquent des PME du ${code}.`,
    },
    {
      q: 'Les formations ont-elles lieu en présentiel dans le département ?',
      a: 'Présentiel en Île-de-France — intra ou en session collective. Exercices sur vos documents réels (devis, CCTP, courriers).',
    },
    {
      q: 'Le financement Constructys s’applique-t-il aux entreprises du département ?',
      a: `${FINANCEMENT_FORMULATION_PRUDENTE} Barème national — le département ne change pas les règles. Guide : <a href="${LINKS.financement}">financement Constructys formation IA BTP</a>.`,
    },
    {
      q: 'Combien de temps à l’avance réserver une date ?',
      a: `Agendas intra souvent pleins 3 à 6 semaines à l'avance en IDF. Date urgente ? Indiquez-le lors de la <a href="${LINKS.prendreRdv}">rendez-vous découverte</a>.`,
    },
  ];
  return [...core, ...(DEPT_GEO_FAQ_EXTRA[code] ?? [])];
}

const CAS_USAGE_FORMATION_BTP: string[] = [
  'Structurer devis et relances à partir de notes terrain — chiffrage définitif en interne.',
  'Accélérer CR et synthèses hebdo chantier — relecture avant envoi.',
  'Brouillons mémoires techniques et réponses marchés — questions MOE listées depuis le CCTP.',
  'Courriers récurrents (fournisseurs, ST) au ton homogène.',
  'Tableaux de suivi reformulés à partir de vos données — sans données perso non anonymisées.',
];

const DEPLACEMENT_DEPUIS_SIEGE = `Siège à Paris (75012) : déplacement inclus au devis pour intra IDF. Créneaux souvent calés sous 3 à 6 semaines. Paris (75012) permet des déplacements réalistes vers les principaux bassins franciliens.`;

function ffbCasClient(deptCode: string): string {
  const idf = `Interventions FFB Île-de-France et retours terrain franciliens — exemples adaptés à votre secteur.`;
  const idfEst = `Échanges FFB IDF Est (77) : exemples PME, marchés publics locaux.`;
  const grandParis = `Échanges FFB Grand Paris : PME, grands marchés, rénovation urbaine.`;
  if (deptCode === '77') return idfEst;
  if (deptCode === '92' || deptCode === '93' || deptCode === '94') return grandParis;
  return idf;
}

/** Yvelines (78) — contenu détaillé (pilote SEO). */
export const FORMATION_IA_BTP_YVELINES_78: FormationIaBtpDeptLandingConfig = {
  path: '/formation-ia-btp-yvelines-78',
  h1: 'Des sessions IA dans les Yvelines. Un présentiel pour vos équipes.',
  metaTitle: buildIdfDeptPageTitle('Yvelines', '78'),
  metaDescription: buildDeptMetaDescription('Yvelines', '78', 'Versailles, SQY, Trappes'),
  keywords: [
    'formation IA appliquée au bâtiment Yvelines',
    'formation ChatGPT 78',
    'Qualiopi Yvelines',
    'Constructys formation IA',
    'formation IA Versailles',
    'formation IA Paris 12e',
  ],
  departementNom: 'Yvelines',
  nom: 'Yvelines',
  article: 'les',
  prepositionLocative: 'dans les',
  deptCode: '78',
  badgeLine: 'Yvelines (78) · Présentiel en Île-de-France · Qualiopi',
  cities: [
    'Versailles',
    'Saint-Quentin-en-Yvelines',
    'Mantes-la-Jolie',
    'Poissy',
    'Trappes',
    'Saint-Germain-en-Laye',
  ],
  courseName: 'Formation IA pour le BTP Yvelines (78) — Qualiopi, financement possible selon éligibilité',
  courseDescription: `${MARQUE} : formation IA et ChatGPT pour entreprises du BTP dans les Yvelines (78). Catalogue ${GRILLE_DUREES_CATALOGUE} — présentiel Île-de-France. Organisme certifié Qualiopi, financement possible selon éligibilité. Versailles, Mantes, SQY, Trappes.`,
  serviceName: `Accompagnement formation IA pour les pros du BTP — département des Yvelines (78)`,
  serviceDescription: `Prestation de formation professionnelle en intelligence artificielle appliquée au bâtiment et aux travaux publics pour les entreprises implantées dans le département des Yvelines (78) : interventions intra-entreprise, calendrier Île-de-France, organisme certifié Qualiopi.`,
  areaServedCourse: [
    'Yvelines',
    'Versailles',
    'Trappes',
    'Saint-Germain-en-Laye',
    'Mantes-la-Jolie',
    'Île-de-France',
    'France',
  ],
  areaServedService: ['Yvelines', 'Île-de-France', 'France'],
  problemTitle: 'Pourquoi le BTP des Yvelines (78) manque de temps — pas d’outils',
  problemBody: [
    `Yvelines denses (Versailles, SQY, Mantes) et périurbaines (Rambouillet) : délais serrés, concurrence sur les offres, admin qui s'accumule entre chantier et bureau.`,
    `L'efficacité se joue aussi sur les documents — devis, CR, CCTP, mémoires. Sans méthode, copier-coller et modèles Word vieillissants coûtent des heures chaque semaine.`,
    `L'IA accélère mise en forme et structuration — si vous savez quoi demander et quoi ne jamais soumettre tel quel. Sans formation Qualiopi : risque d'automatisation naïve et de fuite de données.`,
    `Les dirigeants du 78 veulent un gain mesurable sur l'admin, pas une transformation de trois ans. Objectif ${MARQUE} : sessions courtes selon fiche (${GRILLE_DUREES_CATALOGUE}), livrables utilisables dès le lendemain.`,
  ],
  solutionTitle: 'Formation IA BTP Qualiopi, centrée sur vos documents',
  solutionBody: [
    `Catalogue ${GRILLE_DUREES_CATALOGUE} — présentiel en intra (dans vos locaux) ou en session collective IDF. Alternance démo, exercice guidé, pratique sur vos devis, courriers et CR. Siège à Paris (75012) : logistique simple pour Versailles, Poissy, Mantes.`,
    `Financement Constructys possible selon éligibilité — plafonds nationaux, pièces pédagogiques cohérentes Qualiopi fournies pour le dossier OPCO.`,
    `Montée progressive : courriers et relances d'abord, puis DCE et mémoires quand l'équipe maîtrise la relecture humaine.`,
    `Directions multi-chantiers : volet standardisation des consignes — mêmes prompts CR, mêmes grilles de relecture.`,
  ],
  villesTitle: 'Villes et bassins des Yvelines couverts (liste indicative)',
  villesIntro: `Intra chez vous ou sur site. Villes et bassins fréquents dans le 78 — liste non exhaustive. Échange 15 min pour confirmer faisabilité.`,
  villesFooter: [
    `Versailles, SQY, Vélizy : exemples adaptés tertiaire, rénovation, réseaux ou gros œuvre — pas de one size fits all.`,
    `Entreprises actives aussi à Paris ou en petite couronne : voir la fiche formation IA Paris du catalogue.`,
  ],
  programmeTitle: 'Aperçu niveau 1 — 4 h',
  programmeBody: [
    `Consignes claires pour un premier jet exploitable (devis, mail, CR) — itération et relecture humaine systématique.`,
    `Bibliothèque de prompts réutilisables, vocabulaire CCTP et bordereaux.`,
    `Limites : données perso, clauses confidentielles — comportements selon outil grand public ou espace pro.`,
    `Feuille de route semaine suivante : tâches prioritaires et documents pilotes pour tester sans disperser l'équipe.`,
  ],
  temoignagesTitle: TEMOIGNAGES_REGION_BLOCK.temoignagesTitle,
  temoignages: [...TEMOIGNAGES_REGION_BLOCK.temoignages],
  financeTitle: 'Financement et Qualiopi : ce qui s’applique aux entreprises du 78',
  financeBody: [
    `Constructys : prise en charge possible selon éligibilité et plafonds nationaux. Qualiopi facilite la cohérence des pièces attendues.`,
    `Barèmes et étapes : guide financement sur le site (TVA intra / session collective centralisée). Questions de faisabilité avant signature du devis.`,
    `Yvelines comme ailleurs : cadre certifié + vos documents + mise en œuvre progressive = adoption sécurisée.`,
  ],
  tissuBtpLocal: [
    `Yvelines : PME bâtiment, second œuvre et TP — Versailles, SQY, corridor Mantes, périphérie Poissy. Marchés exigeants, documentation lourde (mémoires, CR, AO).`,
    `Sessions ${MARQUE} : exercices devis, CCTP, courriers — ChatGPT et Claude AI, cadre Qualiopi, relecture humaine et confidentialité.`,
  ],
  casUsageStandard: CAS_USAGE_FORMATION_BTP,
  deplacementDepuisSiege: DEPLACEMENT_DEPUIS_SIEGE,
  casClientFfb: ffbCasClient('78'),
  faq: faqGeoBase(
    getDeptGrammar('78'),
    '78',
    'Versailles, Trappes, Mantes-la-Jolie, Saint-Germain-en-Laye, Rambouillet',
  ),
};

function buildDeptConfig(opts: {
  path: string;
  deptCode: string;
  departementNom: string;
  chefLieuAgglo: string;
  triVillesMeta: string;
  keywords: string[];
  badgeLine: string;
  cities: string[];
  chefLieu: string;
  perimetre: string;
  axes: string;
  temoignageZone: string;
  tissuBtpLocal: string[];
}): FormationIaBtpDeptLandingConfig {
  const { deptCode, departementNom } = opts;
  const grammar = getDeptGrammar(deptCode, departementNom);
  const d = `${grammar.nom} (${deptCode})`;
  const locatif = deptLocatif(grammar);
  const de = deptDe(grammar);
  const avecArticle = deptWithArticle(grammar);
  const locatifCap = capitalizeLocatif(grammar);
  const h1 = `Des sessions IA ${locatif}. Un présentiel pour vos équipes.`;
  const metaTitle = buildIdfDeptPageTitle(grammar.nom, deptCode);
  const metaDescription = buildDeptMetaDescription(grammar.nom, deptCode, opts.triVillesMeta);
  const courseName = `Formation IA pour les pros du BTP ${d} — Qualiopi, financement possible selon éligibilité`;
  return {
    path: opts.path,
    h1,
    metaTitle,
    metaDescription,
    keywords: opts.keywords,
    departementNom: grammar.nom,
    nom: grammar.nom,
    article: grammar.article,
    prepositionLocative: grammar.prepositionLocative,
    deptCode,
    badgeLine: opts.badgeLine,
    cities: opts.cities,
    courseName,
    courseDescription: `${MARQUE} : formation IA et ChatGPT pour le BTP ${locatif} (${deptCode}). Catalogue ${GRILLE_DUREES_CATALOGUE} — présentiel Île-de-France. Qualiopi, financement possible selon éligibilité. ${opts.perimetre}`,
    serviceName: `Accompagnement formation IA appliquée au bâtiment — département ${d}`,
    serviceDescription: `Formation professionnelle en intelligence artificielle appliquée au bâtiment et aux travaux publics pour les entreprises ${de} (${deptCode}) : intra-entreprise, calendrier Île-de-France, organisme certifié Qualiopi.`,
    areaServedCourse: [grammar.nom, opts.chefLieu, 'Île-de-France', 'France'],
    areaServedService: [grammar.nom, 'Île-de-France', 'France'],
    problemTitle: `BTP ${deptCode} : productivité attendue, temps admin réel`,
    problemBody: [
      `${locatifCap} (${deptCode}), entreprises bâtiment, second œuvre et TP : chantiers exigeants, délais courts autour de ${opts.chefLieu} et axes ${opts.axes}. Relances, CR et dossiers AO s'accumulent.`,
      `Plus le carnet est chargé, moins il reste de temps pour formaliser offres et échanges. L'IA réduit ce décalage — avec prompts CCTP, relecture obligatoire et règles sur données sensibles.`,
      `Support et conducteurs manquent de méthode partagée. Une intra ${opts.temoignageZone} aligne réflexes, prompts et garde-fous.`,
      `Financement Constructys : règles nationales au ${deptCode} — programme clair, objectifs mesurables, convention conforme Qualiopi.`,
    ],
    solutionTitle: `Formation IA BTP ${deptCode} : résultats opérationnels`,
    solutionBody: [
      `${MARQUE} pour ${avecArticle} (${deptCode}) : sessions catalogue (${GRILLE_DUREES_CATALOGUE}), vos documents réels, zéro jargon startup. Devis, mails, synthèses, brouillons mémoires — itérations guidées.`,
      `Siège à Paris (75012) : déplacements IDF réalistes ${opts.temoignageZone}. Présentiel en intra (dans vos locaux) ou en session collective uniquement.`,
      `Catalogue Les bases de l’IA (bases), IA appels d’offres (appels d'offres), IA conduite de travaux (conduite de travaux), Maîtriser Claude AI (Maîtriser Claude AI) et IA maîtrise d’œuvre (maîtres d'œuvre). Programmes PDF sur chaque fiche.`,
      `Repartez avec modèles réutilisables et feuille de route 15 jours — quoi tester, quoi mesurer, comment partager en équipe.`,
    ],
    villesTitle: `Villes et bassins d'emploi ${de} (${deptCode}) (indicatif)`,
    villesIntro: `Intra dans vos locaux ou en session collective. Villes représentatives ${de} (${deptCode}) — liste non exhaustive. Court échange pour confirmer logistique.`,
    villesFooter: [
      `Enjeux locaux : ${opts.perimetre}. Exemples d'atelier adaptés à votre mix public/privé.`,
      `Vue régionale : page formation IA Île-de-France et catalogue des formations.`,
    ],
    programmeTitle: 'Aperçu niveau 1 — 4 h',
    programmeBody: [
      `Usages IA BTP : ce qui s'automatise, ce qui ne s'automatise pas — relecture humaine.`,
      `Ateliers sur vos documents : courriers, CR, extraits CCTP — garde-fous confidentialité.`,
      `Mini-bibliothèque de prompts métier, vocabulaire de vos lots.`,
      `Plan d'action 15 jours : priorités, indicateurs simples, partage interne des prompts.`,
    ],
    temoignagesTitle: TEMOIGNAGES_REGION_BLOCK.temoignagesTitle,
    temoignages: [...TEMOIGNAGES_REGION_BLOCK.temoignages],
    financeTitle: `Financement Constructys et Qualiopi — entreprises du ${deptCode}`,
    financeBody: [
      `Constructys : prise en charge possible selon règles en vigueur. Qualiopi — programme, objectifs, durée, public.`,
      `Plafonds nationaux — votre OPCO ou RH confirme le montant. Devis et convention clairs avant engagement.`,
      `Guide financement sur le site : liens utiles et TVA intra / session collective.`,
    ],
    tissuBtpLocal: opts.tissuBtpLocal,
    casUsageStandard: CAS_USAGE_FORMATION_BTP,
    deplacementDepuisSiege: DEPLACEMENT_DEPUIS_SIEGE,
    casClientFfb: ffbCasClient(deptCode),
    faq: faqGeoBase(grammar, deptCode, opts.cities.slice(0, 4).join(', ')),
  };
}

/** FAQ Seine-et-Marne (77) — nuance étendue ouest / est du département. */
function faqSeineEtMarne77(): FAQItem[] {
  const base = faqGeoBase(getDeptGrammar('77'), '77', 'Melun, Meaux, Marne-la-Vallée, Chelles');
  return base.map((item, index) => {
    if (index === 0) {
      return {
        ...item,
        a: `Oui. Intra dans vos locaux ou en session collective en Seine-et-Marne (77), selon calendrier. Siège à Paris (75012) : l'ouest du 77 (Marne-la-Vallée, Sénart, Melun, Meaux) est en général accessible sous 30 à 45 min ; l'est du département (Provins, Coulommiers, Fontainebleau, Nemours) mobilise plutôt une journée bloquée ou des demi-journées.`,
      };
    }
    return item;
  }).concat([
    {
      q: 'Peut-on enchaîner devis et appels d’offres sur deux demi-journées en Seine-et-Marne ?',
      a: `Chaque formation du catalogue a sa durée (4 h, 7 h ou 14 h selon la fiche). Deux modules la même semaine sont possibles selon disponibilités — voir <a href="${LINKS.formations}">catalogue</a>.`,
    },
    {
      q: 'Le 77 étant étendu, comment cadrer les déplacements vers l’est du département ?',
      a: 'Provins, Coulommiers ou Fontainebleau mobilisent plutôt une journée bloquée ou des demi-journées — calé ensemble au devis, sans frais cachés.',
    },
  ]);
}

const DEPLACEMENT_DEPUIS_SIEGE_77 = `Siège à Paris (75012) : déplacement inclus au devis pour intra IDF, créneaux souvent calés sous 3 à 6 semaines. L'ouest du 77 (Marne-la-Vallée, Sénart, Melun) : logistique courante ; l'est (Provins, Coulommiers, Fontainebleau) : journée dédiée ou demi-journées à cadrer ensemble.`;

/** Seine-et-Marne (77) — contenu localisé (SEO Marne-la-Vallée, Melun, Meaux). */
export const FORMATION_IA_BTP_SEINE_ET_MARNE_77: FormationIaBtpDeptLandingConfig = {
  path: '/formation-ia-btp-seine-et-marne-77',
  h1: 'Des sessions IA en Seine-et-Marne. Un présentiel pour vos équipes.',
  metaTitle: buildIdfDeptPageTitle('Seine-et-Marne', '77'),
  metaDescription: buildDeptMetaDescription('Seine-et-Marne', '77', 'Melun, Meaux'),
  keywords: [
    'formation IA appliquée au bâtiment 77',
    'formation ChatGPT Seine-et-Marne',
    'Qualiopi 77',
    'formation IA Meaux',
    'formation IA Melun',
    'formation IA Marne-la-Vallée',
  ],
  departementNom: 'Seine-et-Marne',
  nom: 'Seine-et-Marne',
  article: 'la',
  prepositionLocative: 'en',
  deptCode: '77',
  badgeLine: 'Seine-et-Marne (77) · Présentiel en Île-de-France · Qualiopi',
  cities: [
    'Melun',
    'Meaux',
    'Chelles',
    'Pontault-Combault',
    'Champs-sur-Marne (Cité Descartes — ville durable / génie urbain)',
    'Savigny-le-Temple (Sénart)',
    'Bussy-Saint-Georges (Marne-la-Vallée)',
  ],
  courseName:
    'Formation IA pour le BTP Seine-et-Marne (77) — Qualiopi, financement possible selon éligibilité',
  courseDescription: `${MARQUE} : formation IA et ChatGPT pour entreprises du BTP en Seine-et-Marne (77). Catalogue ${GRILLE_DUREES_CATALOGUE} — présentiel Île-de-France. Melun, Meaux, Marne-la-Vallée, Sénart. Qualiopi, financement possible selon éligibilité.`,
  serviceName: 'Accompagnement formation IA appliquée au bâtiment — département Seine-et-Marne (77)',
  serviceDescription:
    'Formation professionnelle en intelligence artificielle appliquée au bâtiment et aux travaux publics pour les entreprises de la Seine-et-Marne (77) : intra-entreprise, calendrier Île-de-France, organisme certifié Qualiopi.',
  areaServedCourse: [
    'Seine-et-Marne',
    'Melun',
    'Meaux',
    'Marne-la-Vallée',
    'Île-de-France',
    'France',
  ],
  areaServedService: ['Seine-et-Marne', 'Île-de-France', 'France'],
  problemTitle: 'BTP 77 : productivité attendue, temps admin réel',
  problemBody: [
    `Entreprises bâtiment, second œuvre et TP du 77 : forte activité autour de Marne-la-Vallée / Val d'Europe (tertiaire, logements, équipements), de la ville nouvelle de Sénart (logistique, zones d'activités) et des bassins de Melun Val de Seine et du Pays de Meaux. Axes A4, A5, A6, Francilienne (N104), RER A / D / E. Relances, CR et dossiers d'appels d'offres s'accumulent.`,
    `Plus le carnet est chargé, moins il reste de temps pour formaliser offres et échanges. L'IA réduit ce décalage — avec prompts CCTP, relecture obligatoire et règles sur données sensibles.`,
    `Support et conducteurs manquent de méthode partagée. Une intra en Seine-et-Marne aligne réflexes, prompts et garde-fous pour les équipes support et les conducteurs de travaux.`,
    `Financement Constructys : règles nationales — programme clair, objectifs mesurables, convention conforme Qualiopi.`,
  ],
  solutionTitle: 'Formation IA BTP 77 : résultats opérationnels',
  solutionBody: [
    `${MARQUE} pour la Seine-et-Marne : sessions catalogue (${GRILLE_DUREES_CATALOGUE}), vos documents réels, zéro jargon startup. Devis, mails, synthèses, brouillons de mémoires — itérations guidées.`,
    `Siège à Paris (75012) : déplacements réalistes vers l'ouest du 77 (Marne-la-Vallée, Sénart, Melun) ; pour l'est (Provins, Coulommiers, Fontainebleau), journée bloquée ou demi-journées. Présentiel en intra (dans vos locaux) ou en session collective uniquement.`,
    `Catalogue Les bases de l’IA (bases), IA appels d’offres (appels d'offres), IA conduite de travaux (conduite de travaux). Programmes PDF sur chaque fiche.`,
    `Repartez avec modèles réutilisables et feuille de route 15 jours — quoi tester, quoi mesurer, comment partager en équipe.`,
  ],
  villesTitle: "Villes et bassins d'emploi de la Seine-et-Marne (77) (indicatif)",
  villesIntro:
    'Intra dans vos locaux ou en session collective. Villes et bassins fréquents dans le 77 — liste non exhaustive. Échange 15 min pour confirmer faisabilité et logistique.',
  villesFooter: [
    `Enjeux locaux : pôle de Marne-la-Vallée / Val d'Europe, logistique de Sénart, rénovation énergétique, logements collectifs, marchés publics des intercommunalités (Melun Val de Seine, Marne et Gondoire, Paris-Vallée de la Marne, Grand Paris Sud). Ateliers adaptés à votre mix public / privé.`,
    `Vue régionale : page formation IA Île-de-France et catalogue des formations.`,
  ],
  programmeTitle: 'Aperçu niveau 1 — 4 h',
  programmeBody: [
    `Usages IA BTP : ce qui s'automatise, ce qui ne s'automatise pas — relecture humaine systématique.`,
    `Ateliers sur vos documents : courriers, CR, extraits CCTP — garde-fous confidentialité.`,
    `Mini-bibliothèque de prompts métier, vocabulaire de vos lots.`,
    `Plan d'action 15 jours : priorités, indicateurs simples, partage interne des prompts.`,
  ],
  temoignagesTitle: TEMOIGNAGES_REGION_BLOCK.temoignagesTitle,
  temoignages: [...TEMOIGNAGES_REGION_BLOCK.temoignages],
  financeTitle: 'Financement Constructys et Qualiopi — entreprises du 77',
  financeBody: [
    `Constructys : prise en charge possible selon règles en vigueur. Qualiopi — programme, objectifs, durée, public.`,
    `Plafonds nationaux — votre OPCO ou RH confirme le montant. Devis et convention clairs avant engagement.`,
    `Guide financement sur le site : liens utiles et TVA intra / session collective.`,
  ],
  tissuBtpLocal: [
    `Seine-et-Marne : le plus vaste département francilien, à deux visages — ouest urbain dense (Marne-la-Vallée, Sénart, Melun, Meaux) et est plus rural (Provins, Coulommiers, Nemours, Fontainebleau). Neuf, rénovation, logements collectifs, logistique et marchés publics intercommunaux.`,
    `Sessions ${MARQUE} : catalogue ${GRILLE_DUREES_CATALOGUE}, Qualiopi, ChatGPT / Claude AI — validation humaine systématique, présentiel en Île-de-France.`,
  ],
  casUsageStandard: CAS_USAGE_FORMATION_BTP,
  deplacementDepuisSiege: DEPLACEMENT_DEPUIS_SIEGE_77,
  casClientFfb:
    'Échanges FFB Grand Paris / FFB Seine-et-Marne — PME, marchés publics intercommunaux, rénovation.',
  faq: faqSeineEtMarne77(),
};

/** Essonne (91) */
export const FORMATION_IA_BTP_ESSONNE_91 = buildDeptConfig({
  path: '/formation-ia-btp-essonne-91',
  deptCode: '91',
  departementNom: 'Essonne',
  chefLieuAgglo: 'Évry-Courcouronnes',
  triVillesMeta: 'Évry-Courcouronnes, Massy et Palaiseau',
  keywords: [
    'formation IA pour le BTP 91',
    'formation ChatGPT Essonne',
    'Qualiopi 91',
    'formation IA Massy',
    'formation IA Évry',
  ],
  badgeLine: 'Essonne (91) · Île-de-France · Qualiopi',
  cities: ['Évry-Courcouronnes', 'Massy', 'Palaiseau', 'Corbeil-Essonnes', 'Yerres', 'Draveil', 'Savigny-sur-Orge'],
  chefLieu: 'Évry-Courcouronnes',
  perimetre:
    'Silicon Valley française, pôles universitaires, tissu de PME industrielles et de sous-traitance BTP',
  axes: 'A6, Francilienne sud, liaison Massy–Évry',
  temoignageZone: 'en Essonne',
  tissuBtpLocal: [
    `Essonne : Massy, Palaiseau, Évry, Corbeil — ingénierie, PME bâtiment, rénovation et neuf.`,
    `Formations ${MARQUE} sur vos documents — ChatGPT/Claude AI, Qualiopi, relecture humaine.`,
  ],
});

/** Hauts-de-Seine (92) */
export const FORMATION_IA_BTP_HAUTS_DE_SEINE_92 = buildDeptConfig({
  path: '/formation-ia-btp-hauts-de-seine-92',
  deptCode: '92',
  departementNom: 'Hauts-de-Seine',
  chefLieuAgglo: 'Nanterre',
  triVillesMeta: 'Nanterre, Boulogne-Billancourt et Issy-les-Moulineaux',
  keywords: [
    'formation IA pour les pros du BTP 92',
    'formation ChatGPT Hauts-de-Seine',
    'Qualiopi 92',
    'formation IA Nanterre',
    'formation IA Boulogne',
  ],
  badgeLine: 'Hauts-de-Seine (92) · Île-de-France · Qualiopi',
  cities: [
    'Nanterre',
    'Boulogne-Billancourt',
    'Issy-les-Moulineaux',
    'Courbevoie',
    'Levallois-Perret',
    'Colombes',
    'Asnières-sur-Seine',
  ],
  chefLieu: 'Nanterre',
  perimetre:
    'tissu dense de PME du bâtiment, proximité La Défense et Paris, forte demande sur mémoires techniques et délais courts',
  axes: 'A86, A15, boulevard périphérique ouest',
  temoignageZone: 'dans les Hauts-de-Seine',
  tissuBtpLocal: [
    `Hauts-de-Seine : La Défense, Nanterre, Boulogne — grands marchés tertiaires, rénovation, PME de proximité.`,
    `Sessions ${MARQUE} : ${GRILLE_DUREES_CATALOGUE}, vos modèles, ChatGPT/Claude AI — Qualiopi et confidentialité.`,
  ],
});

/** Seine-Saint-Denis (93) */
export const FORMATION_IA_BTP_SEINE_SAINT_DENIS_93 = buildDeptConfig({
  path: '/formation-ia-btp-seine-saint-denis-93',
  deptCode: '93',
  departementNom: 'Seine-Saint-Denis',
  chefLieuAgglo: 'Bobigny',
  triVillesMeta: 'Bobigny, Saint-Denis et Montreuil',
  keywords: [
    'formation IA appliquée au bâtiment 93',
    'formation ChatGPT Seine-Saint-Denis',
    'Qualiopi 93',
    'formation IA Saint-Denis',
    'formation IA Montreuil',
  ],
  badgeLine: 'Seine-Saint-Denis (93) · Île-de-France · Qualiopi',
  cities: ['Bobigny', 'Saint-Denis', 'Montreuil', 'Aubervilliers', 'Pantin', 'Drancy', 'Noisy-le-Grand'],
  chefLieu: 'Bobigny',
  perimetre:
    'Grand Paris, nombreux marchés publics de collectivités, entreprises de travaux et second œuvre très présentes',
  axes: 'A1, A3, Francilienne nord-est',
  temoignageZone: 'en Seine-Saint-Denis',
  tissuBtpLocal: [
    `Seine-Saint-Denis : Grand Paris, marchés publics, rénovation — gros œuvre, réseaux, second œuvre.`,
    `Formations ${MARQUE} : brouillons IA, validation métier systématique — cadre Qualiopi.`,
  ],
});

/** Val-de-Marne (94) */
export const FORMATION_IA_BTP_VAL_DE_MARNE_94 = buildDeptConfig({
  path: '/formation-ia-btp-val-de-marne-94',
  deptCode: '94',
  departementNom: 'Val-de-Marne',
  chefLieuAgglo: 'Créteil',
  triVillesMeta: 'Créteil, Vincennes et Vitry-sur-Seine',
  keywords: [
    'formation IA pour le BTP 94',
    'formation ChatGPT Val-de-Marne',
    'Qualiopi 94',
    'formation IA Créteil',
    'formation IA Vitry',
  ],
  badgeLine: 'Val-de-Marne (94) · Île-de-France · Qualiopi',
  cities: [
    'Créteil',
    'Vincennes',
    'Vitry-sur-Seine',
    'Fontenay-sous-Bois',
    'Saint-Maur-des-Fossés',
    'Champigny-sur-Marne',
    'Ivry-sur-Seine',
  ],
  chefLieu: 'Créteil',
  perimetre:
    'lisière parisienne, rénovation urbaine, marchés mixtes public-privé, PME et professionnels du BTP très sollicités',
  axes: 'A4, A86, boulevard périphérique sud-est',
  temoignageZone: 'dans le Val-de-Marne',
  tissuBtpLocal: [
    `Val-de-Marne : ceinture parisienne dense — rénovation, neuf, site occupé, marchés publics locaux.`,
    `Sessions ${MARQUE} : catalogue ${GRILLE_DUREES_CATALOGUE}, Qualiopi, ChatGPT/Claude AI — validation humaine systématique.`,
  ],
});

/** Val-d’Oise (95) */
export const FORMATION_IA_BTP_VAL_DOISE_95 = buildDeptConfig({
  path: '/formation-ia-btp-val-doise-95',
  deptCode: '95',
  departementNom: "Val-d'Oise",
  chefLieuAgglo: 'Cergy',
  triVillesMeta: 'Cergy, Pontoise et Argenteuil',
  keywords: [
    "formation IA pour les pros du BTP 95",
    "formation ChatGPT Val-d'Oise",
    'Qualiopi 95',
    'formation IA Cergy',
    'formation IA Argenteuil',
  ],
  badgeLine: "Val-d'Oise (95) · Île-de-France · Qualiopi",
  cities: ['Cergy', 'Pontoise', 'Argenteuil', 'Sarcelles', 'Garges-lès-Gonesse', 'Franconville', 'Ermont'],
  chefLieu: 'Cergy-Pontoise',
  perimetre:
    'pôles de Cergy et d’Argenteuil, tissu de PME du bâtiment et de professionnels du BTP, liaison avec le Grand Roissy et le nord francilien',
  axes: 'A15, A115, Francilienne nord',
  temoignageZone: "dans le Val-d'Oise",
  tissuBtpLocal: [
    `Val-d'Oise : Cergy, Argenteuil, Roissy — PME bâtiment, tertiaire, logements et équipements.`,
    `Formations ${MARQUE} : mise en forme accélérée, Qualiopi, déplacements depuis Paris (75012) maîtrisés.`,
  ],
});

/** URLs des 8 landings SEO « formation IA BTP » par département (sitemap, contrôle maillage). */
export const FORMATION_IA_BTP_DEPT_LANDING_PATHS = [
  ...DEPARTEMENT_PAGE_PATHS,
] as const;
