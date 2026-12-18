#!/usr/bin/env node
/**
 * Contrôle éditorial des titles / descriptions des pages clés.
 * Google n’impose pas 150–160 caractères : on avertit hors 130–170, on n’échoue
 * que si le title dépasse 65 car. (suffixe compris) ou si la description est vide / > 180.
 *
 * Usage : node scripts/check-meta-lengths.mjs
 */

const BRAND_SUFFIX = ' | Laure Olivié';

/** Pages clés — segment title (sans suffixe) + description. */
const PAGES = [
  {
    path: '/',
    titleSegment: 'Laure Olivié | Organisme de formation IA BTP Qualiopi',
    titleAbsolute: true,
    description:
      'Formez vos équipes du bâtiment, des travaux publics et de la maîtrise d’œuvre à ChatGPT et Claude. Formations pratiques en présentiel Île-de-France, Qualiopi.',
  },
  {
    path: '/formation-ia-btp',
    titleSegment: 'Formation IA BTP et bâtiment | Laure Olivié',
    titleAbsolute: true,
    description:
      'Formation IA BTP : analyse de DCE, devis, CCTP et comptes rendus. Présentiel Île-de-France, Qualiopi. ChatGPT et Claude pour PME du bâtiment et TP.',
  },
  {
    path: '/formations',
    titleSegment: 'Catalogue des formations IA BTP | Laure Olivié',
    titleAbsolute: true,
    description:
      'Catalogue IA BTP : devis, AO et chantier, présentiel IDF. Qualiopi. Prise en charge OPCO/Constructys selon éligibilité. Réservez une visio gratuite.',
  },
  {
    path: '/formations/ia-batiment-travaux-publics',
    titleSegment: 'Formation IA BTP : devis et chantier',
    description:
      'Formation IA pour le BTP en 4 h : devis, emails, comptes rendus et DOE avec ChatGPT et Claude. Présentiel IDF, Qualiopi, financement OPCO selon éligibilité.',
  },
  {
    path: '/formations/ia-appels-offre-btp',
    titleSegment: 'Formation IA appels d\u2019offres BTP | DCE',
    description:
      'Formation IA appels d\u2019offres BTP : analyser un DCE, préparer le chiffrage et rédiger un mémoire technique avec l\u2019IA. 4 h présentiel Île-de-France, Qualiopi.',
  },
  {
    path: '/formations/ia-conduite-travaux-suivi-chantier',
    titleSegment: 'Formation IA conducteur de travaux (7 h)',
    description:
      'Formation IA conducteur de travaux (7 h) : CCTP, PPSPS, CR et DOE sur vos dossiers BTP. Présentiel IDF, Qualiopi, OPCO selon éligibilité.',
  },
  {
    path: '/formations/maitriser-claude-ai-btp',
    titleSegment: 'Formation Claude AI BTP | Projects & Cowork',
    description:
      'Formation Claude AI BTP : Projects, Cowork, Skills et connecteurs sur vos dossiers chantier. 4 h présentiel IDF, Qualiopi, financement OPCO selon éligibilité.',
  },
  {
    path: '/formation-ia-btp-ile-de-france',
    titleSegment: 'Formation IA BTP Île-de-France',
    description:
      'Formation IA pour le BTP en Île-de-France : devis, DCE et CR en présentiel. Qualiopi, financement OPCO possible selon éligibilité. Visio découverte 30 min.',
  },
  {
    path: '/ia-analyse-dce-btp',
    titleSegment: 'IA et analyse de DCE dans le BTP',
    description:
      'Analyse DCE (CCTP, CCAP, RC) avec l\u2019IA : méthode, vigilance et confidentialité. Formation IA pour le BTP en présentiel IDF, Qualiopi, OPCO selon éligibilité.',
  },
  {
    path: '/ia-memoire-technique-btp',
    titleSegment: 'Mémoire technique BTP avec l\u2019IA',
    description:
      'Rédigez un mémoire technique BTP gagnant avec l\u2019IA : plan, méthodologie, moyens et références structurés. Vous validez le contenu. Présentiel IDF. RDV gratuit.',
  },
  {
    path: '/ia-compte-rendu-chantier',
    titleSegment: 'Compte rendu de chantier avec l\u2019IA',
    description:
      'Rédigez vos comptes rendus de chantier avec l\u2019IA à partir de notes ou d\u2019une dictée : méthode et prompts BTP. Vous validez. Présentiel IDF. RDV gratuit.',
  },
  {
    path: '/ia-devis-batiment',
    titleSegment: 'Formation IA devis BTP — session présentiel',
    description:
      'Formation IA pour le BTP : automatisez vos devis bâtiment avec ChatGPT. Session présentiel IDF et templates. Financement OPCO possible selon éligibilité.',
  },
  {
    path: '/financement-constructys-formation-ia-btp',
    titleSegment: 'Formation IA BTP: prise en charge Constructys',
    description:
      'Formation IA pour les PME du BTP : barèmes Constructys, prise en charge selon éligibilité, démarches et reste à charge. Présentiel Île-de-France, Qualiopi.',
  },
  {
    path: '/a-propos',
    titleSegment: 'Laure Olivié | Formatrice IA spécialisée BTP',
    titleAbsolute: true,
    description:
      'Laure Olivié, formatrice IA spécialisée BTP : formation IA pour le BTP et formation IA bâtiment sur devis, chantiers et AO. Qualiopi, présentiel Île-de-France.',
  },
  {
    path: '/blog',
    titleSegment: 'Blog IA pour le BTP — guides et cas d\u2019usage',
    description:
      'Articles IA pour le BTP : devis, CCTP/DCE, appels d\u2019offres, ChatGPT, Constructys. 34 guides pratiques par Laure Olivié, Qualiopi, présentiel Île-de-France.',
  },
  {
    path: '/ressources',
    titleSegment: 'Ressources IA BTP : guides et tutos',
    description:
      'Guides, tutoriels et prompts IA gratuits pour le BTP : analyser un DCE, mémoire technique, devis, chantier et DOE. Ressources OFC Qualiopi Île-de-France.',
  },
  {
    path: '/formations/developpement-web-ia-sans-coder',
    titleSegment: 'Créer une application BTP IA sans coder',
    description:
      'Formation IA pour le BTP : concevoir, développer et déployer une application métier sans coder. Créez vos propres outils de gestion adaptés à votre entreprise.',
  },
  {
    path: '/formation-ia-electricien-btp',
    titleSegment: 'Formation IA électricien BTP · IDF',
    description:
      'Formation IA électricien BTP : devis, CONSUEL et mémoires AO. Présentiel Île-de-France, Qualiopi, financement OPCO selon éligibilité. Visio découverte gratuite.',
  },
];

const TITLE_MAX = 65;
const DESC_WARN_MIN = 130;
const DESC_WARN_MAX = 170;
const DESC_FAIL_MAX = 180;

let failures = 0;
let warnings = 0;

for (const page of PAGES) {
  const fullTitle = page.titleAbsolute
    ? page.titleSegment
    : `${page.titleSegment}${BRAND_SUFFIX}`;
  const titleLen = fullTitle.length;
  const descLen = page.description.length;

  const titleOk = titleLen <= TITLE_MAX;
  const descFail = !page.description.trim() || descLen > DESC_FAIL_MAX;
  const descWarn = descLen < DESC_WARN_MIN || descLen > DESC_WARN_MAX;

  if (!titleOk) {
    console.error(`❌ ${page.path} — title ${titleLen} car. (max ${TITLE_MAX}) : ${fullTitle}`);
    failures++;
  }
  if (descFail) {
    console.error(`❌ ${page.path} — description ${descLen} car. (vide ou > ${DESC_FAIL_MAX}) : ${page.description}`);
    failures++;
  } else if (descWarn) {
    console.warn(`⚠ ${page.path} — description ${descLen} car. (repère ${DESC_WARN_MIN}–${DESC_WARN_MAX})`);
    warnings++;
  }
  if (titleOk && !descFail && !descWarn) {
    console.log(`✅ ${page.path} — T=${titleLen} D=${descLen}`);
  }
}

if (failures > 0) {
  console.error(`\n${failures} erreur(s) détectée(s), ${warnings} avertissement(s).`);
  process.exit(1);
} else {
  console.log(`\n✅ Contrôle OK (title ≤ ${TITLE_MAX} ; descriptions : avertissement hors ${DESC_WARN_MIN}–${DESC_WARN_MAX}). ${warnings} avertissement(s).`);
}
