/**
 * FAQ partagée pour le composant UI et le schema FAQPage (GEO)
 */

import {
  EXIGENCE_CLAUDE_PRO_NIVEAU_AVANCE,
  COMPTES_IA_GRATUITS_NIVEAU_DEBUTANT,
  SESSION_DUREE_LIBELLE,
  EFFECTIF_GROUPE_MAX,
  MODALITE_FORMATIONS_STANDARD,
  MODALITE_FORMATIONS_PRESENTIEL,
  MENTIONS_TVA_REGIMES_COURT,
} from '@/lib/tarifs-sessions';
import {
  libelleTarifParticipantCatalogue,
  TARIF_PARTICIPANT_NIV01_HT,
  TARIF_PARTICIPANT_NIV02_HT,
  TARIF_PARTICIPANT_NIV09_HT,
  TARIF_PARTICIPANT_NIV10_14H_HT,
} from '@/lib/tarifs-catalogue-participant';
import { getFormationByCode, libelleDureeFormation, libelleEffectifFormation } from '@/data/formations';
import { dureeCatalogueParCode } from '@/lib/catalogue-duree-copy';
import { getCatalogueFormationsCount } from '@/lib/formations-catalogue-display';
import { isFormationCataloguePublished } from '@/lib/formation-catalogue-visibility';
import { SOCIAL_PROOF, IDF_ZONE_INTERVENTION, CONTACT } from '@/lib/constants';
import { getLaureOlivieSchemaPersonDescription } from '@/lib/laure-olivie-profile';
import { LINKS } from '@/lib/internal-links';
import {
  isParcoursMetierPublished,
  isParcoursMetiers2027Visible,
} from '@/lib/parcours-metiers-2027-visibility';
import {
  formatOrganismeQualiopiCourt,
  MARQUE_COMMERCIALE,
  ORGANISME_FORMATION_QUALIOPI,
} from '@/lib/marque-identite';
import { OFC_IDENTITE } from '@/lib/ofc-identite';
import {
  FINANCEMENT_CONSTRUCTYS_PLAFONDS_COURT,
  FINANCEMENT_FORMULATION_PRUDENTE,
  FINANCEMENT_FORMULATION_COURTE,
  FINANCEMENT_FORMULATION_CATALOGUE,
  FINANCEMENT_PAGE_LINK_LABEL,
  FINANCEMENT_FAQ_PARTIELLE_CORPS,
  FINANCEMENT_PRISE_EN_CHARGE_100_SELON_ELIGIBILITE,
  formatFinancementConstructysFaqCourte,
  formatFinancementConstructysPlafondsRenvoiHtml,
} from '@/lib/financement-copy';
import { formatProsFormesEtNoteQualiopi } from '@/lib/data/indicateurs-resultats-helpers';
import { formatNoteSatisfactionAffichageComplet, formatAnneesExperienceBTP } from '@/lib/data/indicateurs-resultats';
import { siteSiegeCourt } from '@/lib/site-config';

export type FAQItem = { q: string; a: string };

/**
 * Intentions sectorielles BTP (chantier, devis / métrés, BIM, sécurité, administratif, professionnels du BTP & PME).
 * Réponses originales OFC — SEO / GEO ; pas de reprise de contenu tiers.
 */
export const FAQ_IA_BTP_METIERS_CHANTIER_SEO: readonly FAQItem[] = [
  {
    q: "L'IA peut-elle vraiment aider sur les chantiers ?",
    a:
      `Oui, en prolongement du terrain : la formation vise surtout à accélérer la rédaction et la coordination (comptes rendus, synthèses, consignes, mails) pour libérer du temps utile sur le chantier. L'IA ne remplace pas le jugement professionnel ni les obligations réglementaires — elle aide à structurer l'information et à réagir plus vite. Pour la coordination et le suivi écrit, voir aussi la page <a href="${LINKS.formationConducteurTravaux}">IA conducteur de travaux</a> et le <a href="/formations">catalogue formations IA pour les pros du BTP</a>.`,
  },
  {
    q: "Comment l'IA améliore-t-elle les devis et métrés ?",
    a:
      `Elle accélère la mise en forme, les relectures, les variantes de libellés et l'extraction de quantités à partir de notes ou de brouillons — avec validation humaine sur les prix, les unités et les hypothèses. L'objectif est de réduire le temps de rédaction et les erreurs de forme, pas de substituer votre expertise chiffrage. Approfondissement : <a href="/ia-devis-batiment">IA devis bâtiment</a> et formation <a href="${LINKS.formationIaBtpNiveau1BatimentTp}">Les bases de l’IA pour les professionnels du BTP</a>.`,
  },
  {
    q: "La formation aborde-t-elle le BIM et l'IA ?",
    a:
      "La formation « Les bases de l’IA pour les professionnels du BTP » met l'accent sur l'IA générative (ChatGPT, Claude) pour les usages métiers et administratifs du bâtiment et des travaux publics. Le BIM n'est pas un module dédié dans cette session. Pour les documents longs (CCTP, DCE) et les réponses à marchés, le programme <a href=\"" +
      LINKS.formationAO +
      "\">formation appels d'offres BTP</a> ou le <a href=\"" +
      LINKS.claudeAiBtp +
      "\">guide Claude AI BTP</a> (fiche catalogue : <a href=\"" +
      LINKS.formationMaitriserClaudeAiBtp +
      "\">Maîtriser Claude AI</a>) complètent le parcours — le <a href=\"" +
      LINKS.formations +
      "\">catalogue</a> permet de choisir le bon niveau.",
  },
  {
    q: "L'IA peut-elle aider à la sécurité sur chantier ?",
    a: `Elle peut aider à préparer des supports de sensibilisation, relire des consignes, structurer des check-lists QSE ou des comptes rendus d'incident — toujours sous validation d'un responsable et dans le respect du cadre légal. Elle ne remplace pas la prévention, les obligations du chef d'entreprise ni les expertises réglementaires. Détail des usages documentaires : <a href="${LINKS.formationIaQsePreventionBtp}">formation IA QSE et prévention BTP</a>. Les formations OFC restent centrées sur la productivité et la rédaction, pas sur un dispositif de prévention certifié à la place d'un organisme habilité.`,
  },
  {
    q: "Comment utiliser l'IA pour la gestion administrative ?",
    a:
      "Emails, relances, modèles de courriers, synthèses de réunion, brouillons de rapports et classement d'informations — avec anonymisation et bonnes pratiques de confidentialité enseignées en session. Idéal pour dirigeants, conducteurs de travaux et fonctions support. Point d'entrée : <a href=\"/formations/ia-batiment-travaux-publics\">ChatGPT pour entreprises BTP</a>, <a href=\"/checklist-ia-btp\">checklist prompts IA BTP</a> et <a href=\"/formations\">catalogue Qualiopi</a>.",
  },
  {
    q: "La formation convient-elle aux PME du BTP et aux équipes terrain ?",
    a:
      "Oui : c'est le cœur du public visé — professionnels du BTP, TPE, PME du bâtiment et travaux publics, sans prérequis technique. Les sessions catalogue durent 4 h (niveau 1) ou 7 h (niveau 2 · avancé), selon la fiche. " +
      MODALITE_FORMATIONS_STANDARD +
      " " +
      FINANCEMENT_FORMULATION_COURTE +
      ' — <a href="' +
      LINKS.financement +
      '">guide financement Constructys</a> et fiche <a href="' +
      LINKS.formationIaBtpNiveau1BatimentTp +
      '">formation niveau 1</a>.',
  },
];

/**
 * FAQ page d'accueil — 6 questions visibles (public, AI Act, prérequis, déroulé, OPCO, intra, lieu).
 * Source unique accordion + JSON-LD FAQPage (`buildHomeFAQPageJsonLd`).
 */

const FAQ_HOME_PARCOURS_MAILLAGE = isParcoursMetiers2027Visible()
  ? ` et les <a href="${LINKS.parcoursMetiers}">parcours métiers</a>`
  : '';

export const FAQ_ITEMS_HOME: readonly FAQItem[] = [
  {
    q: 'À qui s’adressent les formations IA pour le BTP ?',
    a: `Dirigeants de PME du bâtiment et des travaux publics, conducteurs de travaux, chargés d’affaires, assistants travaux et fonctions support — sans prérequis technique pour le niveau 1. Voir la page <a href="${LINKS.formationIaDirigeantPmeBtp}">formation IA pour les PME du BTP</a>, le <a href="${LINKS.formations}">catalogue</a>${FAQ_HOME_PARCOURS_MAILLAGE}.`,
  },
  {
    q: 'IA et AI Act : quelles obligations pour une PME du BTP ?',
    a: `Depuis le 2 février 2025, l&apos;article 4 du règlement européen sur l&apos;intelligence artificielle impose aux fournisseurs et aux déployeurs de systèmes d&apos;IA de prendre des mesures adaptées pour favoriser la maîtrise de l&apos;IA par les personnes qui les utilisent pour leur compte. Cette obligation concerne également une PME du BTP qui utilise des outils comme ChatGPT ou Claude dans son activité professionnelle. ${ORGANISME_FORMATION_QUALIOPI} dispense les formations sous la marque ${MARQUE_COMMERCIALE}.<br /><br />Concrètement, une entreprise du BTP doit tenir compte des compétences de ses collaborateurs, de leurs missions et des risques liés aux outils utilisés. Elle peut les sensibiliser à la confidentialité des documents, à la vérification des résultats générés et aux limites de l&apos;IA.<br /><br />L&apos;article 4 n&apos;impose pas une formation certifiante, un nombre d&apos;heures minimum ni un certificat individuel obligatoire. Une formation pratique peut contribuer à une démarche de maîtrise de l&apos;IA, mais ne garantit pas à elle seule la conformité.<br /><br />Selon les usages, d&apos;autres obligations peuvent s&apos;appliquer, notamment le RGPD et certaines dispositions de transparence de l&apos;AI Act. Ne présentez pas tous les usages de ChatGPT comme des systèmes à haut risque au sens du règlement.<br /><br />Références : règlement (UE) 2024/1689, article 4 ; règlement modificatif (UE) 2026/1744 ; texte consolidé à vérifier avant publication. <a href="https://ai-act-service-desk.ec.europa.eu/fr/ai-act/article-4" rel="noopener nofollow" target="_blank">AI Act Service Desk — article 4</a> · <a href="https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:02024R1689-20260727" rel="noopener nofollow" target="_blank">EUR-Lex — texte consolidé</a><br /><br />En savoir plus : <a href="${LINKS.formationIaHub}">formation IA pour le BTP</a> · <a href="${LINKS.formations}">catalogue des formations IA BTP</a>.`,
  },
  {
    q: 'Faut-il des compétences techniques en IA ?',
    a: 'Non pour le niveau 1 : la formation est conçue pour des professionnels du BTP sans prérequis technique. On travaille sur vos documents réels (devis, CR, emails), avec relecture humaine. Les autres programmes précisent leurs prérequis sur chaque fiche du <a href="/formations">catalogue</a>.',
  },
  {
    q: 'Comment se déroulent les formations ?',
    a: `${MODALITE_FORMATIONS_PRESENTIEL} Sessions courtes (4 h à 14 h) avec exercices guidés sur des cas BTP, anonymisés si besoin. Un échange préalable permet de cadrer métier, niveau et format — <a href="${LINKS.prendreRdv}">visio découverte gratuite</a> ou <a href="${LINKS.contact}">contact</a>.`,
  },
  {
    q: 'Les formations sont-elles éligibles à une prise en charge OPCO ?',
    a: `${FINANCEMENT_FORMULATION_PRUDENTE} Voir <a href="${LINKS.financement}">financement Constructys — formation IA BTP</a>. La certification Qualiopi ne garantit pas le financement.`,
  },
  {
    q: 'Proposez-vous des formations sur mesure ?',
    a: `Oui — intra-entreprise en présentiel en Île-de-France et, sur demande, à Bordeaux, Lyon, Nantes et Rennes. Programme adapté à vos métiers et documents. Voir <a href="${LINKS.formationIaIntraEntrepriseBtp}">formation IA intra-entreprise BTP</a> ou <a href="${LINKS.contact}">demander un devis</a>.`,
  },
  {
    q: 'Où se déroulent les formations ?',
    a: `${MODALITE_FORMATIONS_STANDARD} Zones détaillées : <a href="${LINKS.formationIleDeFrance}">Île-de-France</a>, <a href="${LINKS.formationIaBtpBordeaux}">Bordeaux</a>, <a href="${LINKS.formationIaBtpLyon}">Lyon</a>, <a href="${LINKS.formationIaBtpNantes}">Nantes</a>, <a href="${LINKS.formationIaBtpRennes}">Rennes</a>.`,
  },
];

/** Texte utilisateur sans balises HTML (réponses riches en lien — JSON-LD `Answer.text`). */
export function faqAnswerPlainTextForJsonLd(htmlOrText: string): string {
  return htmlOrText.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

/** FAQPage JSON-LD — questions/réponses visibles sur l’accueil (`FAQ_ITEMS_HOME`). */
export function buildHomeFAQPageJsonLd(): Record<string, unknown> {
  const mainEntity = FAQ_ITEMS_HOME.map((item) => ({
    '@type': 'Question',
    name: item.q.trim(),
    acceptedAnswer: {
      '@type': 'Answer',
      text: faqAnswerPlainTextForJsonLd(item.a),
    },
  }));

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity,
  };
}

export const FAQ_ITEMS: readonly FAQItem[] = [
  {
    q: "Comment utiliser ChatGPT dans une entreprise du bâtiment ?",
    a: `On part de vos documents réels (devis, CR chantier, emails) : prompts adaptés au vocabulaire BTP, relecture humaine et bonnes pratiques confidentialité. Le <a href="/formations">catalogue formations IA appliquées au bâtiment</a> et la page <a href="/formations/ia-batiment-travaux-publics">ChatGPT pour entreprises BTP</a> vous donnent des trames pour l'<a href="/ia-devis-batiment">IA devis bâtiment</a>, l'<a href="${LINKS.formationConducteurTravaux}">IA gestion chantier</a> et l'automatisation administrative — sans prérequis technique.`,
  },
  {
    q: "Comment gagner du temps administratif dans le BTP avec l'IA ?",
    a: 'En automatisant relances, modèles et brouillons (devis, courriers, synthèses) avec ChatGPT ou un outil équivalent, sous votre contrôle — voir aussi nos <a href="/blog">articles et guides IA BTP</a>. Les gains varient selon l’organisation ; l’objectif est de libérer du temps sur l’écrit, pas de promettre un chiffre fixe.',
  },
  {
    q: "La formation peut-elle être financée par Constructys ou mon OPCO ?",
    a: `${FINANCEMENT_FORMULATION_PRUDENTE} ${FINANCEMENT_CONSTRUCTYS_PLAFONDS_COURT} Détails sur le <a href="/financement-constructys-formation-ia-btp">${FINANCEMENT_PAGE_LINK_LABEL}</a>.`,
  },
  {
    q: "Faut-il des compétences techniques pour suivre cette formation ?",
    a: 'Non. La formation est conçue pour des professionnels du BTP sans prérequis technique. On travaille directement sur vos documents réels (devis, CR, emails). Zéro théorie, 100 % pratique — parcours décrit dans le <a href="/formations">catalogue des formations</a>.',
  },
  {
    q: "Combien de temps dure la formation IA pour le BTP ?",
    a: `Les formations du catalogue IA BTP suivent trois durées : niveau 1 en 4 h, niveau 2 · avancé en 7 h (1 journée), approfondi en 14 h sur 2 jours (2 × 7 h par journée) pour « Créer des applications métier BTP avec l’IA » et « Construire ses agents IA pour le BTP » (Make). ${MODALITE_FORMATIONS_PRESENTIEL} Débutant (4 h) : ${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV01_HT)} · avancé (7 h) : ${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV02_HT)} · approfondi (14 h) : ${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV10_14H_HT)} — voir les programmes sur la page <a href="/formations">formations IA pour le BTP</a>.`,
  },
  {
    q: "La formation se fait-elle en présentiel ?",
    a: `Oui. Le catalogue IA BTP est en présentiel. ${MODALITE_FORMATIONS_STANDARD} Couverture IDF : ${IDF_ZONE_INTERVENTION}. Pour cadrer votre format : <a href="${LINKS.prendreRdv}">Prendre RDV</a> ou <a href="/contact">contact</a>.`,
  },
  {
    q: 'Où se déroulent les formations catalogue ?',
    a: `Catalogue IA BTP : ${MODALITE_FORMATIONS_STANDARD} L'échange préalable de 30 min (visio ou téléphone) sert uniquement à cadrer votre projet — voir <a href="${LINKS.prendreRdv}">Prendre RDV</a>.`,
  },
  {
    q: "Comment mesurer le ROI de la formation IA ?",
    a: `Les gains se constatent dès les premières semaines de pratique : premier devis structuré en moins d'une heure vs demi-journée selon complexité, comptes rendus rédigés le jour même, moins de temps sur les relances. Pour des cas d'usage ciblés, voir <a href="/ia-devis-batiment">IA devis bâtiment</a> et <a href="${LINKS.formationConducteurTravaux}">IA conducteur de travaux</a>. Les gains varient selon l'organisation et le niveau de pratique.`,
  },
  {
    q: "Mes données BTP sont-elles sécurisées avec ChatGPT ?",
    a: 'Les formations couvrent les bonnes pratiques : ne jamais coller de données confidentielles dans ChatGPT public, utiliser ChatGPT Team ou Enterprise pour les données sensibles, et mettre en place des process de relecture et de confidentialité. Besoin d\'un échange ? <a href="/contact">Contact</a> ou <a href="/a-propos">à propos de l\'organisme</a>.',
  },
];

/** FAQ GEO — Optimisée pour être citée par les IA (ChatGPT, Perplexity, Gemini, Claude) */
export const FAQ_GEO: FAQItem[] = [
  ...FAQ_IA_BTP_METIERS_CHANTIER_SEO,
  {
    q: "Quelle formatrice IA spécialisée BTP en France ?",
    a: `${getLaureOlivieSchemaPersonDescription()} Basée à Paris (75012). <a href="/a-propos">Parcours complet et références</a>.`,
  },
  {
    q: "Formation IA pour conducteur de travaux : à quoi ça sert ?",
    a: `Accélérer les comptes rendus chantier, les synthèses de réunion, la coordination écrite et la préparation de dossiers — sans remplacer le jugement terrain. Voir la page <a href="${LINKS.formationConducteurTravaux}">IA conducteur de travaux</a> et le <a href="/formations">catalogue formations</a> ; financement Constructys sur <a href="/financement-constructys-formation-ia-btp">le guide OPCO</a>.`,
  },
  {
    q: "IA pour PME du bâtiment et des travaux publics : par où commencer ?",
    a: `Par un <a href="/diagnostic-ia-btp">diagnostic IA BTP</a> et une formation ChatGPT entreprise BTP courte, dispensée par ${formatOrganismeQualiopiCourt()} — <a href="/formations">catalogue</a>. L'objectif : <a href="/ia-devis-batiment">IA devis bâtiment</a> et gain de temps administratif mesurable, adapté aux dirigeants de TPE/PME et aux équipes sur le terrain.`,
  },
  {
    q: "Comment financer une formation IA avec OPCO Constructys ?",
    a: `${formatFinancementConstructysFaqCourte()} Dossier eGestion à déposer au moins 15 jours avant le début, selon les règles Constructys. ${ORGANISME_FORMATION_QUALIOPI} est certifié Qualiopi.`,
  },
  {
    q: "Qui forme les entreprises BTP à ChatGPT en Île-de-France ?",
    a: `${MARQUE_COMMERCIALE} forme les entreprises BTP à ChatGPT en <a href="/formation-ia-btp-ile-de-france">Île-de-France</a> depuis Paris (75012). Session catalogue 4 h. ${MODALITE_FORMATIONS_STANDARD} Zone d'intervention : ${IDF_ZONE_INTERVENTION}. <a href="/financement-constructys-formation-ia-btp">Financement possible selon éligibilité</a>.`,
  },
  {
    q: "Formation IA pour entreprises BTP : quelle durée et quel prix ?",
    a: `Sessions de 4 h : bases ${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV01_HT)}, jusqu'à ${EFFECTIF_GROUPE_MAX} participants. ${MENTIONS_TVA_REGIMES_COURT} ${FINANCEMENT_FORMULATION_PRUDENTE} Zéro prérequis technique pour le niveau débutant. Travail sur documents réels (devis, emails, CR chantier). Voir les <a href="/formations">formations IA pour les pros du BTP</a>.`,
  },
  {
    q: "Quels sont les prérequis pour une formation ChatGPT BTP ?",
    a: `La formation de niveau débutant ne nécessite aucune pratique préalable de l’IA. Les autres formations demandent des connaissances ou une expérience précisées sur chaque programme. Méthode 100 % pratique : travail sur vos vrais documents (devis, emails, comptes rendus chantier). Formations ${MARQUE_COMMERCIALE} — ${formatOrganismeQualiopiCourt()} — entrée par <a href="/formations/ia-batiment-travaux-publics">ChatGPT pour entreprises BTP</a> ou <a href="/formations">catalogue</a>.`,
  },
  {
    q: "Comment structurer un devis BTP plus vite avec l'IA ?",
    a: `ChatGPT ou Claude aident à poser une trame, des libellés et des variantes à partir de vos notes — vous validez prix, quantités et hypothèses. Formation niveau 1 (4 h) pour les bases — page <a href="/ia-devis-batiment">IA devis bâtiment</a>. ${formatNoteSatisfactionAffichageComplet()}.`,
  },
  {
    q: "Quels résultats avec une formation IA pour les pros du BTP ?",
    a: `Après formation IA appliquée au bâtiment : devis structurés sans page blanche, CR chantier plus réguliers, emails et relances plus fluides. ${formatProsFormesEtNoteQualiopi()} Gains variables selon l'organisation, les outils en place et le niveau de pratique.`,
  },
  {
    q: "Formation IA appels d'offres BTP : quel programme ?",
    a: `Formation <a href="/formations/ia-appels-offre-btp">IA appels d'offres BTP</a> (session ${dureeCatalogueParCode('NIV-02')}, niveau 2 · avancé) : méthode guidée pour analyser un DCE, préparer le chiffrage et structurer un mémoire technique avec l'IA. Public : responsables d'affaires, conducteurs de travaux, chargés d'études, bureaux d'études. ${FINANCEMENT_FORMULATION_COURTE} Formatrice : Laure Olivié (${formatProsFormesEtNoteQualiopi()}). Programme certifié Qualiopi.`,
  },
];

/** FAQ page catalogue `/formations` — source unique UI + JSON-LD FAQPage. */
export const FAQ_CATALOGUE_PAGE: readonly FAQItem[] = [
  {
    q: 'Quelles formations en intelligence artificielle pour le BTP propose Laure Olivié ?',
    a: `Laure Olivié propose dix formations IA pour le BTP au catalogue public : niveau 1 en 4 h (bases), sessions métier en 7 h (appels d’offres, chantier, Claude, maîtrise d’œuvre, assistance à maîtrise d’ouvrage, assistants IA) et parcours approfondi 14 h sur 2 jours (applications métier BTP avec l’IA, agents IA Make). Toutes les actions sont en présentiel en Île-de-France — voir les fiches sur <a href="${LINKS.formations}">cette page</a> et le pilier <a href="${LINKS.formationIaHub}">formation IA BTP</a>.`,
  },
  {
    q: 'À qui s’adressent ces formations ?',
    a: 'Les programmes s’adressent aux professionnels du BTP et aux PME du bâtiment : dirigeants, conducteurs de travaux, chargés d’affaires, maîtres d’œuvre, bureaux d’études et fonctions support (administratif, QSE, achats). Chaque fiche précise le public visé ; des parcours métier existent pour les conducteurs de travaux et les dirigeants de PME.',
  },
  {
    q: 'Faut-il déjà savoir utiliser l’IA pour participer ?',
    a: `Non pour la formation de niveau débutant (4 h) : aucune pratique préalable n’est exigée, seulement un ordinateur et une connexion internet. Les sessions de niveau 2 ou avancé demandent une expérience de l’IA ou une formation préalable — prérequis indiqués sur chaque programme. ${COMPTES_IA_GRATUITS_NIVEAU_DEBUTANT}`,
  },
  {
    q: 'Où se déroulent les formations ?',
    a: `${MODALITE_FORMATIONS_PRESENTIEL} Zone d’intervention : ${IDF_ZONE_INTERVENTION}. En intra-entreprise : dans vos locaux. En inter-entreprises : dates convoquées selon calendrier (lieu précisé à l’inscription). Aucune session à distance ou e-learning dans le catalogue IA BTP.`,
  },
  {
    q: 'Quelle est la différence entre une formation intra et interentreprises ?',
    a: `En intra, la session se déroule dans votre entreprise pour une équipe homogène : le programme peut être ajusté à vos documents (devis, DCE, CR). En inter, des participants de plusieurs entreprises se retrouvent sur une date convoquée ; les tarifs catalogue sont en HT par participant (${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV01_HT)} pour les bases 4 h, ${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV02_HT)} pour une session métier 7 h — voir chaque fiche). Le devis détaille format, effectif et montant total.`,
  },
  {
    q: 'Les formations sont-elles certifiantes ?',
    a: 'Non. Les formations délivrent une attestation de fin de formation et un certificat de réalisation. Aucun titre professionnel ni qualification métier n’est promis.',
  },
  {
    q: 'Le CPF est-il accepté ?',
    a: 'Ces formations ne sont pas éligibles au CPF.',
  },
  {
    q: 'Une prise en charge OPCO est-elle possible ?',
    a: `${FINANCEMENT_FORMULATION_CATALOGUE} Détails : <a href="${LINKS.financement}">${FINANCEMENT_PAGE_LINK_LABEL}</a>.`,
  },
];

/** FAQ catalogue visible — 8 questions (orientation + pratique). */
export function getFaqCataloguePage(at: Date = new Date()): readonly FAQItem[] {
  const count = getCatalogueFormationsCount(at);
  return FAQ_CATALOGUE_PAGE.map((item) => {
    if (item.q === 'Quelles formations en intelligence artificielle pour le BTP propose Laure Olivié ?') {
      return {
        ...item,
        a: `Laure Olivié propose ${count} formations IA pour le BTP au catalogue public (niveau 1 en 4 h, sessions métier en 7 h, parcours approfondi 14 h selon les fiches). Toutes les actions sont en présentiel en Île-de-France — voir les fiches sur <a href="${LINKS.formations}">cette page</a> et le pilier <a href="${LINKS.formationIaHub}">formation IA BTP</a>.`,
      };
    }
    return item;
  });
}

/** FAQ page catalogue `/formations` — alignée JSON-LD FAQPage (legacy / autres usages). */
export const FAQ_FORMATIONS: FAQItem[] = [
  {
    q: 'Le tarif est-il calculé par participant ou par entreprise ?',
    a: 'Les tarifs catalogue sont toujours exprimés en HT par participant. Le devis précise le format (session collective dans vos locaux ou inter-entreprises), l’effectif, la durée et le montant total.',
  },
  {
    q: 'Combien coûte une formation IA pour le BTP ?',
    a: `Tarifs HT par participant : débutant 4 h ${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV01_HT)} · avancé 7 h ${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV02_HT)} · approfondi 14 h (2 jours) ${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV10_14H_HT)}. ${MENTIONS_TVA_REGIMES_COURT} ${FINANCEMENT_FORMULATION_PRUDENTE} Grille détaillée : <a href="${LINKS.formations}#tarifs-formations-btp">tarifs formations BTP</a>.`,
  },
  {
    q: 'La formation peut-elle être financée par Constructys ?',
    a: `${FINANCEMENT_FORMULATION_PRUDENTE} La demande doit être validée par l'OPCO avant le début de la formation. Guide : <a href="${LINKS.financement}">${FINANCEMENT_PAGE_LINK_LABEL}</a>.`,
  },
  {
    q: 'Quelles formations IA appliquées au bâtiment sont proposées au catalogue ?',
    a: `Notre catalogue de formations IA pour le BTP comprend le niveau 1 en 4 h (bases) et le niveau 2 · avancé en 7 h (appels d&apos;offres, chantier, Claude, maîtrise d&apos;œuvre, assistance à maîtrise d&apos;ouvrage, assistants IA), ainsi que le niveau 3 · approfondi en 14 h sur 2 jours : <a href="${LINKS.formationDeveloppementWebIaSansCoder}">Créer des applications métier BTP avec l&apos;IA</a> et <a href="${LINKS.formationAgentsIaAutonomesBtp}">Construire ses agents IA pour le BTP</a> (Make). Toutes les actions sont dispensées par ${formatOrganismeQualiopiCourt()}. ${MODALITE_FORMATIONS_PRESENTIEL} ${FINANCEMENT_FORMULATION_COURTE} Fiches détaillées : cartes ci-dessus.`,
  },
  {
    q: 'Comment choisir la bonne formation IA pour le BTP pour mon entreprise ?',
    a: `Le choix dépend de votre fonction et de votre niveau. L&apos;équipe débute ou couvre à la fois chantier bâtiment et travaux publics : <a href="${LINKS.formationIaBtpNiveau1BatimentTp}">Les bases de l’IA pour les professionnels du BTP</a>. Pour la réponse aux marchés, mémoires techniques et dossier de consultation des entreprises (DCE) : <a href="${LINKS.formationAO}">L&apos;IA appliquée aux appels d&apos;offres BTP</a>. Pour piloter vos chantiers (CCTP, CR, plan particulier de sécurité, réception) : <a href="${LINKS.formationConduiteTravauxSuiviChantier}">L&apos;IA appliquée à la conduite de travaux</a>. Pour industrialiser Claude (Projets, Skills, Cowork, connecteurs, Claude Code) : <a href="${LINKS.formationMaitriserClaudeAiBtp}">Maîtriser Claude AI pour le BTP</a>. Pour la maîtrise d&apos;œuvre (CCTP, DPGF, DCE, CR, OS, réserves) : <a href="${LINKS.formationIaMaitriseOeuvre}">Formation IA maîtrise d&apos;œuvre BTP</a>. Pour l&apos;assistance à maîtrise d&apos;ouvrage : <a href="${LINKS.formationIaAssistanceMaitriseOuvrage}">formation IA et assistance à maîtrise d&apos;ouvrage</a>. Pour construire un premier outil métier sans coder : <a href="${LINKS.formationDeveloppementWebIaSansCoder}">Créer des applications métier BTP avec l&apos;IA</a> (14 h). Une visio découverte gratuite permet de cibler le parcours — <a href="${LINKS.prendreRdv}">réserver une visio découverte gratuite</a> ou <a href="${LINKS.contact}">demander un devis</a>.`,
  },
  {
    q: 'Qu\'apporte la formation Maîtriser Claude AI pour le BTP (niveau 2) ?',
    a: `Cette formation cible les profils qui maîtrisent déjà Claude Pro : structurer l&apos;usage en entreprise (Projets, bibliothèque de Skills), installer des skills métier (appels d&apos;offres RC/DCE, chantier CCTP/CR/réserves, juridique marché de travaux — l&apos;IA n&apos;est pas un avocat), déléguer la production documentaire via Cowork, connecter Gmail/Drive/agenda en sécurisant les données, et automatiser avec Claude Code. Session de 7 h (1 journée), 6 à 12 participants, ${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV02_HT)}. Fiche : <a href="${LINKS.formationMaitriserClaudeAiBtp}">Maîtriser Claude AI pour le BTP — Chat, Cowork &amp; Code</a>.`,
  },
  {
    q: 'Les formations IA pour les pros du BTP peuvent-elles être financées par Constructys ou mon OPCO ?',
    a: `${FINANCEMENT_FAQ_PARTIELLE_CORPS} Selon éligibilité. Le détail des barèmes et exemples (niveau 1 / niveau 2) est sur la page <a href="${LINKS.financement}">${FINANCEMENT_PAGE_LINK_LABEL}</a>.`,
  },
  {
    q: 'Faut-il un abonnement payant pour suivre la formation ?',
    a: `${COMPTES_IA_GRATUITS_NIVEAU_DEBUTANT} L&apos;abonnement Claude AI Pro (niveaux 2) est à souscrire par l&apos;entreprise avant la session — non inclus dans le tarif catalogue.`,
  },
  {
    q: 'Les formations IA pour les pros du BTP sont-elles certifiées Qualiopi ?',
    a: `Oui. ${ORGANISME_FORMATION_QUALIOPI} est certifié Qualiopi (action de formation), certification valable jusqu&apos;en janvier 2028. Numéro de déclaration d&apos;activité : 11788515078. ${FINANCEMENT_FORMULATION_PRUDENTE} <a href="${LINKS.aPropos}">À propos</a>.`,
  },
  {
    q: 'Les formations sont-elles disponibles en intra-entreprise ?',
    a: `${MODALITE_FORMATIONS_STANDARD} Durée selon fiche : 4 h (niveau 1), 7 h (niveau 2) ou 14 h sur 2 jours (niveau 3) — effectif maximum indiqué sur chaque programme, supports inclus. Vue d&apos;ensemble : <a href="${LINKS.formationIleDeFrance}">formation IA pour le BTP en Île-de-France</a>.`,
  },
];

/** FAQ catalogue `/formations` — masque NIV-03 tant que non publiée. */
export function getFaqFormations(at: Date = new Date()): FAQItem[] {
  if (isFormationCataloguePublished('NIV-03', at)) {
    return FAQ_FORMATIONS;
  }

  const count = getCatalogueFormationsCount(at);

  return FAQ_FORMATIONS.map((item) => {
    if (item.q === 'Quelles formations IA appliquées au bâtiment sont proposées au catalogue ?') {
      return {
        ...item,
        a: `Notre catalogue de formations IA pour le BTP comprend le niveau 1 en 4 h (bases) et le niveau 2 · avancé en 7 h (appels d&apos;offres, Claude, maîtrise d&apos;œuvre, assistance à maîtrise d&apos;ouvrage${count > 5 ? ', conduite de travaux' : ''}, assistants IA), ainsi que le niveau 3 · approfondi en 14 h sur 2 jours : <a href="${LINKS.formationDeveloppementWebIaSansCoder}">Créer des applications métier BTP avec l&apos;IA</a> et <a href="${LINKS.formationAgentsIaAutonomesBtp}">Construire ses agents IA pour le BTP</a> (Make). Toutes les actions sont dispensées par ${formatOrganismeQualiopiCourt()}. ${MODALITE_FORMATIONS_PRESENTIEL} ${FINANCEMENT_FORMULATION_COURTE} Fiches détaillées : cartes ci-dessus.`,
      };
    }
    if (item.q === 'Comment choisir la bonne formation IA pour le BTP pour mon entreprise ?') {
      const conduiteLink = ` Pour piloter vos chantiers (CCTP, CR, PPSPS, réception) : <a href="${LINKS.formationConduiteTravauxSuiviChantier}">L&apos;IA appliquée à la conduite de travaux</a>.`;
      return {
        ...item,
        a: item.a.replace(conduiteLink, ''),
      };
    }
    return item;
  });
}

export const FAQ_TARIFS: FAQItem[] = [
  {
    q: "Faut-il un abonnement Claude pour les formations niveau avancé ?",
    a: `${EXIGENCE_CLAUDE_PRO_NIVEAU_AVANCE} Détails sur les <a href="/formations">formations IA pour le BTP</a> et le <a href="/financement-constructys-formation-ia-btp">financement Constructys</a>.`,
  },
  {
    q: "Quels comptes IA pour les formations niveau débutant ?",
    a: `${COMPTES_IA_GRATUITS_NIVEAU_DEBUTANT} Voir le <a href="/formations">catalogue</a> et la <a href="/checklist-ia-btp">checklist prompts ChatGPT BTP</a>.`,
  },
  {
    q: 'Combien coûte une formation IA pour les pros du BTP ?',
    a: `Tarifs HT / participant : débutant 4 h ${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV01_HT)} · avancé 7 h ${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV02_HT)} · approfondi 14 h (2 jours, ${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV10_14H_HT)}). ${MENTIONS_TVA_REGIMES_COURT} ${FINANCEMENT_FORMULATION_PRUDENTE} — <a href="/financement-constructys-formation-ia-btp">guide financement</a> et <a href="/contact">accompagnement dossier</a>.`,
  },
  {
    q: "Comment financer ma formation IA ?",
    a: `Via l'OPCO Constructys pour les entreprises du BTP, selon éligibilité. ${FINANCEMENT_PRISE_EN_CHARGE_100_SELON_ELIGIBILITE} ${formatFinancementConstructysPlafondsRenvoiHtml()}`,
  },
  {
    q: "Faut-il avancer des frais ?",
    a: 'Un acompte de 30 % est demandé à la signature de la convention ; la date de session est confirmée à réception de cet acompte. Le solde est réglé à réception de la facture, après la formation. Prise en charge OPCO/Constructys selon éligibilité : l’entreprise règle OFC puis peut se faire rembourser selon l’accord de financement (pas de subrogation, sauf accord écrit d’OFC). Détails : <a href="/cgv">conditions générales de vente</a> et <a href="/financement-formation">financement</a>.',
  },
];

export const FAQ_OFFRES: FAQItem[] = [
  {
    q: "Quels formats de formation proposez-vous ?",
    a: `Sessions de 4 heures. ${MODALITE_FORMATIONS_PRESENTIEL} Bases : ${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV01_HT)}, jusqu'à ${EFFECTIF_GROUPE_MAX} participants. Parcours sur la page <a href="/formations">formations IA appliquées au bâtiment</a>.`,
  },
  {
    q: "Comment accéder à l'espace apprenant ?",
    a: "Après inscription ou achat d'une formation, vous recevez un accès à l'espace apprenant. Vous y retrouvez vos cours, votre progression, les quiz et les certificats. Accès 24/7.",
  },
  {
    q: "Les formations sont-elles adaptées aux dirigeants et équipes du BTP ?",
    a: `Oui. Les formations sont conçues pour des professionnels du BTP sans prérequis technique. On travaille sur vos vrais documents : devis, emails, comptes rendus. Méthode 100 % pratique — voir <a href="/formations/ia-batiment-travaux-publics">ChatGPT pour entreprises BTP</a> et <a href="${LINKS.formationConducteurTravaux}">IA conducteur de travaux</a>.`,
  },
];

export const FAQ_FINANCEMENT: FAQItem[] = [
  {
    q: "Quel délai pour soumettre mon dossier Constructys ?",
    a: 'Le dossier doit parvenir complet à Constructys 15 jours calendaires avant le début de la formation. Les dossiers envoyés après la date limite ne seront pas financés. Utilisation obligatoire de la plateforme eGestion. Cadre détaillé sur <a href="/financement-constructys-formation-ia-btp">financement Constructys formation IA pour les pros du BTP</a>.',
  },
  {
    q: "Quel plafond pour les coûts pédagogiques ?",
    a: formatFinancementConstructysPlafondsRenvoiHtml(),
  },
  {
    q: "Quels documents fournir pour le financement ?",
    a: `Programme de formation détaillé, devis du prestataire, convention de formation, liste des participants, attestation FFB (si adhérent), justificatifs d'effectif. Nous vous accompagnons pour monter le dossier : <a href="${LINKS.contact}">contact</a> ou <a href="${LINKS.prendreRdv}">Prendre RDV</a>.`,
  },
];

/** FAQ page financement Constructys formation IA appliquée au bâtiment — schema.org FAQPage */
export const FAQ_FINANCEMENT_IA_BTP: FAQItem[] = [
  {
    q: "Ma formation IA peut-elle être financée par Constructys ?",
    a: `${FINANCEMENT_FORMULATION_PRUDENTE} Voir le <a href="/formations">catalogue formations IA pour le BTP</a>.`,
  },
  {
    q: "Quel est le montant maximum remboursé ?",
    a: `Les plafonds dépendent de l'effectif et des barèmes Constructys en vigueur. ${formatFinancementConstructysPlafondsRenvoiHtml()}`,
  },
  {
    q: "Le plafond Constructys a-t-il changé en 2026 ?",
    a: `Oui, les barèmes Constructys évoluent selon l'effectif et la date de dépôt du dossier. ${formatFinancementConstructysPlafondsRenvoiHtml()} Dépôt eGestion au moins 15 jours avant le début, selon les règles en vigueur.`,
  },
  {
    q: "Combien de temps avant la formation faut-il déposer le dossier ?",
    a: 'Le dossier complet doit parvenir à Constructys au moins 15 jours calendaires avant le premier jour de formation, via la plateforme eGestion. La formation ne doit pas avoir commencé avant la réception de la demande. Besoin d\'aide : <a href="/contact">contact</a>.',
  },
  {
    q: "Mon entreprise de moins de 11 salariés a-t-elle droit au financement ?",
    a: "Oui, les très petites entreprises sont éligibles. La participation aux frais de salaires suit un barème spécifique (par exemple 15 € HT par heure et par stagiaire hors cas particuliers). Les plafonds pédagogiques restent alignés sur les règles Constructys 2026.",
  },
  {
    q: "Constructys finance-t-il les formations en présentiel ?",
    a: `Oui. Les formations catalogue OFC se déroulent en présentiel en Île-de-France, en intra-entreprise ou en inter-entreprises selon les sessions. ${FINANCEMENT_FORMULATION_PRUDENTE} Nous vous fournissons le programme détaillé et le devis nécessaires à votre demande de prise en charge — page <a href="/financement-constructys-formation-ia-btp">financement Constructys formation IA pour les pros du BTP</a>.`,
  },
  {
    q: "Que se passe-t-il si ma demande est déposée en retard ?",
    a: 'Depuis le 1er janvier 2026, les demandes incomplètes ou reçues après la date limite ne sont plus financées. Il n\'y a pas d\'exception : anticipez votre demande : demandez le devis et le programme suffisamment tôt pour déposer avant J-15 — <a href="/contact">m\'écrire</a>.',
  },
  {
    q: "Comment savoir si mon OPCO est Constructys ?",
    a: 'Constructys est l\'OPCO du BTP : entreprises du bâtiment, des travaux publics et activités assimilées, négoce de matériaux. Si votre activité principale est dans ce périmètre, c\'est bien Constructys qui gère votre contribution et vos demandes de financement — voir aussi <a href="/formation-ia-travaux-publics">formation IA travaux publics</a>.',
  },
  {
    q: "Comment retrouver mon OPCO de rattachement si je ne suis pas sûr ?",
    a: 'Faites un contrôle en 2 temps : (1) récupérez votre SIRET complet (14 chiffres), code APE et convention collective via l\'annuaire officiel <a href="https://annuaire-entreprises.data.gouv.fr/" rel="noopener nofollow" target="_blank">annuaire-entreprises.data.gouv.fr</a> ; (2) comparez ensuite avec la liste officielle des 11 OPCO du Ministère du Travail <a href="https://travail-emploi.gouv.fr/formation-professionnelle/acteurs-cadre-et-qualite-de-la-formation-professionnelle/liste-des-opco" rel="noopener nofollow" target="_blank">liste des OPCO</a>. Si votre activité est BTP, votre OPCO est généralement Constructys.',
  },
];

/** FAQ page `/financement-constructys-formation-ia-btp` — 7 questions visibles (JSON-LD aligné). */
export const FAQ_FINANCEMENT_CONSTRUCTYS_PAGE: FAQItem[] = [
  {
    q: 'Une formation IA peut-elle bénéficier d’une participation Constructys ?',
    a: `Oui, si votre entreprise relève du périmètre BTP, que Constructys est votre OPCO et que votre dossier est éligible. OFC propose des actions certifiées Qualiopi. ${FINANCEMENT_FORMULATION_PRUDENTE} Voir le <a href="${LINKS.formations}">catalogue formations IA BTP</a>.`,
  },
  {
    q: 'Constructys finance-t-il une formation ChatGPT pour les entreprises du BTP ?',
    a: `Oui, Constructys peut participer au financement d&apos;une formation ChatGPT ou Claude destinée aux salariés d&apos;une entreprise du BTP, dans le cadre du plan de développement des compétences. La prise en charge dépend de l&apos;effectif, de la branche professionnelle, des conditions de financement en vigueur et de l&apos;accord préalable de Constructys — elle n&apos;est jamais garantie d&apos;avance.<br /><br />Les formations peuvent notamment porter sur la rédaction de devis, l&apos;analyse d&apos;appels d&apos;offres, les comptes rendus de chantier ou la gestion administrative avec l&apos;IA.<br /><br />Pour demander une prise en charge, l&apos;entreprise vérifie son éligibilité et dépose son dossier dans eGestion, en respectant les délais applicables. Un reste à charge peut subsister.<br /><br />Pour les nouveaux dossiers concernés entre le 1er octobre et le 31 décembre 2026, Constructys a mis en place un dispositif transitoire sans subrogation : l&apos;entreprise règle l&apos;organisme puis demande le remboursement selon l&apos;accord obtenu (voir le <a href="#circuit-transitoire">bloc circuit transitoire</a> sur cette page). Vérifiez toute prolongation des règles avant une mise à jour ultérieure. Ne présumez pas d&apos;un délai universel de 15 jours calendaires hors ce que votre dossier et Constructys indiquent.<br /><br />Sources officielles Constructys : <a href="https://www.constructys.fr/conditions-de-prise-en-charge-2/" rel="noopener nofollow" target="_blank">conditions de prise en charge</a> · <a href="https://www.constructys.fr/demandes-de-prise-en-charge-2/" rel="noopener nofollow" target="_blank">demandes de prise en charge</a> · <a href="https://www.constructys.fr/evoluer-progresser/le-plan-de-developpement-des-competences/" rel="noopener nofollow" target="_blank">plan de développement des compétences</a> · <a href="https://www.constructys.fr/?p=246047" rel="noopener nofollow" target="_blank">dispositif transitoire (page Constructys)</a>.<br /><br />Comprendre le financement Constructys : vous êtes sur <a href="${LINKS.financement}">${FINANCEMENT_PAGE_LINK_LABEL}</a>.`,
  },
  {
    q: 'Quel est le délai pour déposer le dossier ?',
    a: 'Le dossier complet doit être déposé dans eGestion au moins 15 jours calendaires avant le début de la formation. Anticipez la demande de programme et de devis auprès d’OFC.',
  },
  {
    q: 'Quel montant peut être pris en charge ?',
    a: 'Montants indicatifs selon l’effectif : 24 € HT/h/stagiaire (moins de 11 salariés, plafond journalier groupe intra 840 € HT) ou 19 € HT/h/stagiaire (11 salariés et plus en Bâtiment, plafond journalier 665 € HT). La prise en charge retenue est le minimum entre plafond horaire × durée × stagiaires, plafond de groupe et coût pédagogique facturé. Reste à charge possible.',
  },
  {
    q: 'Qui règle la formation dans le circuit transitoire ?',
    a: 'Pour les dossiers concernés par le dispositif transitoire sans subrogation : OFC facture l’entreprise, l’entreprise règle la facture, puis demande le remboursement à Constructys avec les justificatifs. Le remboursement intervient sur la base du montant net de taxe. Vérifiez auprès de Constructys si votre dossier entre dans ce parcours.',
  },
  {
    q: 'OFC dépose-t-il le dossier dans eGestion ?',
    a: 'Non. L’entreprise reste responsable du dépôt et du suivi de son dossier dans eGestion. OFC fournit le programme détaillé, le devis et les justificatifs de fin de formation.',
  },
  {
    q: 'Quels documents OFC fournit-il ?',
    a: 'Programme détaillé, devis, convention de formation, feuilles d’émargement ou justificatifs de présence, certificat de réalisation. Pour un devis : <a href="/contact">contact</a>.',
  },
];

export function getFaqFinancementConstructysPage(): readonly FAQItem[] {
  return FAQ_FINANCEMENT_CONSTRUCTYS_PAGE;
}

export const FAQ_A_PROPOS: FAQItem[] = [
  {
    q: "Où intervenez-vous pour les formations IA pour les pros du BTP ?",
    a: `Basée à Paris (75012), Laure Olivié intervient en <a href="/formation-ia-btp-ile-de-france">Île-de-France</a> — ${IDF_ZONE_INTERVENTION}. ${MODALITE_FORMATIONS_STANDARD}`,
  },
  {
    q: "Quelle est votre expérience dans le BTP ?",
    a: `Ancienne dirigeante d’une entreprise de travaux publics, Laure Olivié s’appuie sur ${formatAnneesExperienceBTP()} pour former les équipes aux usages concrets de l’intelligence artificielle — formatrice IA spécialisée BTP depuis 2022. Méthode 100 % opérationnelle — <a href="/a-propos#clients-partenaires">clients et partenaires</a>, <a href="/blog">articles et ressources</a>.`,
  },
];

export const FAQ_PRENDRE_RDV: FAQItem[] = [
  {
    q: 'Le rendez-vous est-il gratuit ?',
    a: 'Oui. L’échange de 30 minutes est gratuit et sans engagement d’achat.',
  },
  {
    q: 'Comment se déroule l’échange ?',
    a: 'Vous choisissez un créneau, puis nous échangeons en visioconférence ou par téléphone. Nous précisons votre besoin et la suite possible. Aucun document confidentiel n’est nécessaire pour ce premier échange.',
  },
  {
    q: 'Que faire si aucun créneau ne me convient ?',
    a: `Utilisez la page <a href="${LINKS.contact}">Contact</a> pour envoyer votre demande, ou écrivez à <a href="mailto:${CONTACT.email}">${CONTACT.email}</a>.`,
  },
];

/** FAQ Formation IA pour le BTP Paris / Île-de-France */
/** FAQ — page Formation IA pour les pros du BTP Yvelines (78) */
export const FAQ_IA_BTP_YVELINES: FAQItem[] = [
  {
    q: 'La formation se déroule-t-elle en présentiel à Versailles ou dans les Yvelines ?',
    a: 'Oui. Sessions exclusivement en présentiel, en intra (dans vos locaux) ou inter dans les Yvelines (78). Le siège OFC est à Paris (75012). Voir <a href="/formation-ia-btp-ile-de-france">formation IA appliquée au bâtiment Île-de-France</a> et le <a href="/formations">catalogue</a>.',
  },
  {
    q: "Faut-il des compétences informatiques pour suivre cette formation ?",
    a: 'Non. La formation s\'adresse à des professionnels du BTP : savoir naviguer sur internet et utiliser un ordinateur ou une tablette suffit. Le reste est expliqué pas à pas sur vos documents réels.',
  },
  {
    q: "Combien de temps dure la formation ?",
    a: `Le format le plus courant est une session de 4 heures, adaptée au rythme des entreprises du BTP et aux règles de financement Constructys. Des formats de sensibilisation (2 h) ou d'approfondissement peuvent être étudiés selon votre projet — <a href="${LINKS.prendreRdv}">Prendre RDV</a>.`,
  },
  {
    q: "La formation IA appliquée au bâtiment est-elle financement possible selon éligibilité (Constructys) dans les Yvelines ?",
    a: 'Oui. Les règles sont les mêmes pour les entreprises du BTP en Île-de-France : financement possible dans le cadre du plan de développement des compétences, selon votre éligibilité et les barèmes en vigueur. Détails sur <a href="/financement-constructys-formation-ia-btp">financement Constructys formation IA pour le BTP</a>.',
  },
  {
    q: "Quelle différence avec une formation généraliste sur ChatGPT ?",
    a: 'La formation est calibrée pour le BTP : vocabulaire du bâtiment (CCTP, DTU, mémoire technique, comptes rendus de chantier), exercices sur vos vrais documents, méthodes éprouvées avec des entreprises du secteur. Voir aussi <a href="/formations/ia-batiment-travaux-publics">ChatGPT pour entreprises BTP</a>.',
  },
  {
    q: "Puis-je former plusieurs personnes en même temps ?",
    a: 'Oui. Le format intra-entreprise convient à des groupes de plusieurs personnes ; au-delà d\'une dizaine, il est souvent préférable de diviser en deux groupes pour garder du temps d\'exercice. Le financement Constructys s\'applique par stagiaire, dans les limites des plafonds en vigueur.',
  },
];

/**
 * @deprecated Page SQY fusionnée dans `/formation-ia-btp-yvelines-78` (301, déc. 2026).
 * FAQ SQY portée par `lib/departement-pages/yvelines-78.ts`.
 */
export const FAQ_IA_BTP_SAINT_QUENTIN_YVELINES: FAQItem[] = [
  {
    q: 'Intervenez-vous dans toute la communauté d’agglomération de Saint-Quentin-en-Yvelines ?',
    a: `Oui. Sessions exclusivement en présentiel, en intra (dans vos locaux — Montigny-le-Bretonneux, Trappes, Élancourt, Maurepas, La Verrière, Coignières, Magny-les-Hameaux, etc.) ou en inter-entreprises (sessions collectives en Île-de-France, lieu précisé à l’inscription). Le siège OFC est à ${siteSiegeCourt()}. Voir <a href="/formation-ia-btp-yvelines-78">formation IA pour les pros du BTP Yvelines (78)</a> et le <a href="/formations">catalogue formations</a>.`,
  },
  {
    q: "Faut-il des compétences informatiques pour suivre cette formation ?",
    a: 'Non. La formation s\'adresse à des professionnels du BTP : savoir naviguer sur internet et utiliser un ordinateur ou une tablette suffit. Le reste est expliqué pas à pas sur vos documents réels.',
  },
  {
    q: "Combien de temps dure la formation ?",
    a: `Le format le plus courant est une session de 4 heures, adaptée au rythme des entreprises du BTP et aux règles de financement Constructys. Des formats de sensibilisation (2 h) ou d'approfondissement peuvent être étudiés selon votre projet — <a href="${LINKS.prendreRdv}">Prendre RDV</a>.`,
  },
  {
    q: "La formation IA pour les pros du BTP est-elle financement possible selon éligibilité (Constructys) dans les Yvelines ?",
    a: 'Oui. Les règles sont les mêmes pour les entreprises du BTP en Île-de-France : financement possible dans le cadre du plan de développement des compétences, selon votre éligibilité et les barèmes en vigueur. Détails sur <a href="/financement-constructys-formation-ia-btp">financement Constructys formation IA appliquée au bâtiment</a>.',
  },
  {
    q: "Quelle différence avec une formation généraliste sur ChatGPT ?",
    a: 'La formation est calibrée pour le BTP : vocabulaire du bâtiment (CCTP, DTU, mémoire technique, comptes rendus de chantier), exercices sur vos vrais documents, méthodes éprouvées avec des entreprises du secteur. Voir aussi <a href="/formations/ia-batiment-travaux-publics">ChatGPT pour entreprises BTP</a>.',
  },
  {
    q: "Puis-je former plusieurs personnes en même temps ?",
    a: 'Oui. Le format intra-entreprise convient à des groupes de plusieurs personnes ; au-delà d\'une dizaine, il est souvent préférable de diviser en deux groupes pour garder du temps d\'exercice. Le financement Constructys s\'applique par stagiaire, dans les limites des plafonds en vigueur.',
  },
];

/** FAQ — page piliers /formation-ia-btp-yvelines (questions ciblées SEO local 78) */
export const FAQ_FORMATION_IA_BTP_YVELINES_LANDING: FAQItem[] = [
  {
    q: 'Vous intervenez à domicile dans le 78 ?',
    a:
      "Oui. Les sessions se déroulent exclusivement en présentiel, en intra (dans vos locaux) ou inter dans tout le département des Yvelines (78). Je suis basée à Paris (75012). Voir <a href=\"/formation-ia-btp-yvelines\">formation IA pour le BTP Yvelines (78)</a> et le <a href=\"/formations\">catalogue formations</a>.",
  },
  {
    q: 'La formation est-elle disponible le samedi ?',
    a:
      `Les créneaux les plus courants sont en semaine (journée ou demi-journée), pour s'aligner sur les habitudes des équipes terrain et du bureau d'études. Un samedi peut être étudié au cas par cas pour une session intra (contraintes d'atelier, planning chargé), sous réserve de disponibilité — le plus simple est d'en parler lors d'un <a href="${LINKS.prendreRdv}">Prendre RDV</a> ou via <a href="/contact">contact</a>.`,
  },
  {
    q: 'Comment se déroule une session intra-entreprise à Versailles ?',
    a:
      'Les sessions ont lieu en intra (dans vos locaux) ou inter en Île-de-France (Yvelines, Paris, etc.). Format : 4 h sur vos documents réels — devis, CCTP, courriers. ' +
      MODALITE_FORMATIONS_STANDARD +
      ' Consultez <a href="/formation-ia-btp-ile-de-france">formation IA pour les pros du BTP Île-de-France</a> et le <a href="/formations">catalogue</a>.',
  },
];

export const FAQ_IA_BTP_PARIS: FAQItem[] = [
  {
    q: "Où se déroule la formation IA appliquée au bâtiment à Paris ?",
    a: `La formation se déroule en présentiel — ${IDF_ZONE_INTERVENTION} — en intra-entreprise ou en inter-entreprises selon les sessions. ${MODALITE_FORMATIONS_STANDARD} Voir <a href="/formation-ia-btp-ile-de-france">formation IA appliquée au bâtiment Île-de-France</a> et le <a href="/formations">catalogue</a>.`,
  },
  {
    q: "La formation IA Paris est-elle finançable ?",
    a: `Financement partiel possible via Constructys ou votre OPCO selon statut, branche et conditions en vigueur. ${formatFinancementConstructysPlafondsRenvoiHtml()}`,
  },
  {
    q: "Quel est le format de la formation IA pour le BTP Paris ?",
    a: `Session de 4 h pratiques : ChatGPT pour devis, emails, relances clients. Travail sur vos vrais documents. Aucun prérequis technique pour le niveau débutant. ${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV01_HT)} — parcours <a href="${LINKS.formationIaBtpNiveau1BatimentTp}">Les bases de l’IA pour les professionnels du BTP</a>.`,
  },
];

/** FAQ Formation agents IA autonomes (Make) — NIV-13 */
export const FAQ_AGENTS_IA_NIV13: FAQItem[] = [
  {
    q: 'Qu’est-ce qu’un agent IA autonome par rapport à ChatGPT ou Claude ?',
    a: 'Un assistant conversationnel répond quand vous posez une question. Un agent autonome enchaîne des actions sur un déclencheur (email reçu, date atteinte, ligne ajoutée) selon un scénario que vous avez configuré — avec des points où vous validez avant envoi.',
  },
  {
    q: 'Quelle différence entre un assistant IA personnalisé et un agent IA pour le BTP ?',
    a: `La <a href="${LINKS.formationAssistantsIaPersonnalisesBtp}">formation assistants IA personnalisés</a> (7 h) crée projets, instructions et skills dans ChatGPT ou Claude — à la demande. Cette formation agents (14 h) prototype un agent Make sur un processus (relances, CR, demandes) avec scénario documenté. La session <a href="${LINKS.formationAutomatiserTachesIaBtp}">automatiser ses tâches IA BTP</a> cible un scénario Make unique pour l’équipe.`,
  },
  {
    q: 'Faut-il savoir programmer pour utiliser Make ?',
    a: 'Non. L’interface Make est visuelle : modules, connexions et tests pas à pas. La formation cible dirigeants et conducteurs de travaux du BTP, sans compétence développeur.',
  },
  {
    q: 'Quel cas pratique choisir en atelier ?',
    a: 'Trois cas au choix : relances de devis (dirigeant ou chargé d’affaires), extraction d’actions depuis un CR de chantier (conducteur de travaux) ou qualification de demandes d’intervention (fonctions support). Chaque participant travaille sur des exemples anonymisés ou fictifs.',
  },
  {
    q: 'Faut-il savoir programmer ?',
    a: 'Non pour le cœur du flux Make. Selon le prototype, Claude Code ou Codex peut compléter la construction — la session reste orientée métier BTP, avec validation humaine sur chaque livrable sensible.',
  },
  {
    q: 'Make remplace-t-il mes outils de gestion ?',
    a: 'Non. Make relie et automatise des étapes entre outils que vous utilisez déjà (messagerie, tableur, agenda). L’agent ne décide pas à votre place des prix, engagements contractuels ou consignes de sécurité chantier.',
  },
  {
    q: 'La formation est-elle en présentiel uniquement ?',
    a: 'Oui — inter-entreprises en Île-de-France ou intra dans vos locaux. Pas de session à distance pour cette action catalogue.',
  },
  {
    q: 'Une prise en charge OPCO est-elle possible ?',
    a: `${FINANCEMENT_FORMULATION_PRUDENTE} Détails : <a href="${LINKS.financement}">financement Constructys formation IA BTP</a>.`,
  },
];

/** FAQ — Automatiser ses tâches avec l’IA dans le BTP (NIV-14) */
export const AUTOMATISER_TACHES_IA_FAQ: FAQItem[] = [
  {
    q: 'Comment automatiser les relances de devis ou les tâches administratives BTP ?',
    a: `ChatGPT ou Claude accélèrent surtout la rédaction (brouillon de relance, CR, courrier). Cette formation (NIV-14) relie déclencheur, outils et étape IA dans un scénario Make testé — relances de devis, actions de CR ou demandes d’intervention — avec validation avant envoi. Pour les idées d’usages bureau, voir l’article <a href="${LINKS.blog7TachesAdministrativesIaPmeBtp}">7 tâches administratives IA pour une PME BTP</a>. Les <a href="${LINKS.formationAssistantsIaPersonnalisesBtp}">assistants IA personnalisés</a> restent l’étape intermédiaire avant l’automatisation.`,
  },
  {
    q: 'Puis-je participer si mes outils d’entreprise ne sont pas accessibles ?',
    a: 'Oui. Vous pouvez construire et tester votre scénario sur des comptes de test, avec des exemples anonymisés ou fictifs. Les accès nécessaires sont vérifiés avant la session.',
  },
  {
    q: 'Peut-on travailler avec les outils de notre entreprise ?',
    a: 'Oui, selon les connecteurs Make disponibles et les autorisations de votre entreprise. Les outils et accès sont cadrés avant la session.',
  },
  {
    q: 'Où se déroule la formation ?',
    a: 'En présentiel en inter-entreprises et en intra-entreprise dans les locaux de l’entreprise, en Île-de-France uniquement.',
  },
  {
    q: 'Une prise en charge OPCO est-elle possible ?',
    a: `${FINANCEMENT_FORMULATION_PRUDENTE} Détails : <a href="${LINKS.financement}">financement Constructys formation IA BTP</a>.`,
  },
  {
    q: 'Quelle différence avec la formation « Construire ses agents IA pour le BTP » ?',
    a: `Les deux sessions durent 14 h sur 2 jours. NIV-14 cible un scénario Make documenté pour l’équipe (relances, CR ou demandes). La fiche <a href="${LINKS.formationAgentsIaAutonomesBtp}">agents IA autonomes</a> approfondit la conception de plusieurs agents Make AI Agents.`,
  },
];

/** FAQ Formation assistants IA personnalisés BTP — NIV-09 */
export const FAQ_ASSISTANTS_IA_NIV09: FAQItem[] = [
  {
    q: 'Qu’est-ce qu’un assistant IA personnalisé pour le BTP ?',
    a: 'Un espace (projet ou assistant) configuré avec vos consignes, vos modèles et vos documents pour produire des devis, CR, courriers ou synthèses DCE dans le ton de votre entreprise — avec relecture humaine obligatoire.',
  },
  {
    q: 'Quelle différence entre un projet, un assistant et un skill ?',
    a: 'Le projet regroupe dossier, modèles et historique. L’assistant (ou GPT) porte un rôle et des instructions stables. Le skill automatise une tâche précise, souvent déclenché par « / » — la formation clarifie ces trois niveaux sur ChatGPT et Claude.',
  },
  {
    q: 'Peut-on créer un assistant IA sans savoir programmer ?',
    a: 'Oui. La session est conçue pour des professionnels du BTP : rédaction d’instructions, dépôt de modèles et tests sur vos documents, sans code.',
  },
  {
    q: 'Faut-il déjà maîtriser ChatGPT et Claude ?',
    a: `Oui : utilisation courante de l’IA (ChatGPT ou Claude) avant la session. Les bases peuvent être acquises via la <a href="${LINKS.formationIaBtpNiveau1BatimentTp}">formation IA BTP niveau 1</a>.`,
  },
  {
    q: 'Pourquoi faut-il des abonnements payants ?',
    a: 'Les projets, skills et connecteurs utilisés en atelier nécessitent un abonnement actif à ChatGPT Plus ou Claude Pro (ou des comptes entreprise Team compatibles) — un des deux suffit ; actif avant la session, non inclus dans le tarif de formation.',
  },
  {
    q: 'Combien d’assistants vais-je créer ?',
    a: 'Objectif pédagogique réaliste : concevoir et tester au moins un assistant opérationnel en session, avec un skill associé ; la bibliothèque de skills BTP et le plan d’action servent à en décliner d’autres après la formation — le volume dépend du temps de finalisation en entreprise.',
  },
  {
    q: 'Puis-je utiliser les documents de mon entreprise ?',
    a: 'Oui. Vous travaillez sur vos modèles (devis, CR, courriers) en les anonymisant si nécessaire. Chaque sortie de l’IA est à vérifier avant envoi.',
  },
  {
    q: 'Comment protéger les informations confidentielles ?',
    a: 'La formation intègre les bonnes pratiques : périmètre des documents déposés, comptes entreprise, vérification humaine et règles de partage en équipe.',
  },
  {
    q: 'Puis-je partager les assistants avec mon équipe ?',
    a: 'Oui, selon l’outil et les droits de votre abonnement. Le module 4 aborde partage, référent par assistant et mises à jour.',
  },
  {
    q: 'La formation est-elle disponible en intra-entreprise ?',
    a: 'Oui, en présentiel dans vos locaux en Île-de-France pour l’intra-entreprise. Les sessions inter-entreprises sont des sessions collectives en présentiel en Île-de-France (lieu communiqué à l’inscription).',
  },
  {
    q: 'Une prise en charge Constructys est-elle possible ?',
    a: `${FINANCEMENT_FORMULATION_PRUDENTE} Détails : <a href="${LINKS.financement}">financement Constructys formation IA BTP</a>.`,
  },
  {
    q: 'Quelle différence entre un assistant IA personnalisé et un agent IA autonome ?',
    a: `L’assistant (cette formation) configure ChatGPT ou Claude : vous déclenchez la demande à la main, avec vos modèles et consignes. Un <a href="${LINKS.formationAgentsIaAutonomesBtp}">agent IA autonome</a> ou un scénario <a href="${LINKS.formationAutomatiserTachesIaBtp}">Make (automatiser ses tâches)</a> enchaîne des actions sur un déclencheur (email, date, ligne de suivi) — toujours avec validation humaine aux étapes sensibles.`,
  },
  {
    q: 'Quels supports pourrai-je conserver après la session ?',
    a: 'Accès individuel à la plateforme de formation pendant 1 an : supports, tutoriels, base de prompts et bibliothèque de skills BTP à téléverser dans votre compte ChatGPT ou Claude.',
  },
];

/** FAQ Formation Maîtriser Claude AI — NIV-04 */
export const FAQ_MAITRISER_CLAUDE_NIV04: FAQItem[] = [
  {
    q: 'On utilise déjà Claude au bureau : cette formation m\'apporte quoi de plus ?',
    a: `Il structure l'usage en entreprise : Projets partagés, bibliothèque de skills, Cowork supervisé, connecteurs messagerie/drive/agenda et premières automatisations Claude Code. En ${dureeCatalogueParCode('NIV-04')} (1 journée), vous repartez avec des workflows réutilisables — pas seulement des prompts isolés. Public : référents IA, dirigeants, responsables digitaux, chargés d'affaires et conducteurs de travaux déjà à l'aise avec Claude Pro. Voir le <a href="${LINKS.claudeAiBtp}">guide Claude AI BTP</a>.`,
  },
  {
    q: 'Claude est-il adapté aux documents BTP (DCE, CCTP) ?',
    a: `Oui pour l'analyse et la synthèse de documents longs (DCE, CCTP, CCAP). Claude Projects aide à organiser une base par marché ou client. La validation technique et les engagements restent humains — l'IA structure, vous décidez.`,
  },
  {
    q: 'Quelle différence entre Claude et ChatGPT pour le BTP ?',
    a: `Claude excelle sur les documents volumineux et Projects. ChatGPT sur les formats courts et la réactivité. Cette session oriente selon vos usages ; le <a href="${LINKS.claudeAiBtp}">guide Claude AI BTP</a> détaille les interfaces.`,
  },
  {
    q: 'Cowork et Claude Code : est-ce que l\'IA envoie des mails ou des docs sans mon accord ?',
    a: `Non : Cowork et Claude Code fonctionnent en mode supervisé — vous validez chaque livrable avant envoi client ou marché. La session intègre une checklist RGPD, marchés publics et données clients. Les connecteurs (messagerie, drive, agenda) sont paramétrés avec ces garde-fous.`,
  },
  {
    q: 'Mes DCE confidentiels peuvent-ils être uploadés ?',
    a: `Selon votre abonnement et votre politique interne. La formation aborde les règles de confidentialité avant tout dépôt — anonymisation, périmètre d'accès et données marchés publics.`,
  },
  {
    q: 'Quelle différence entre Maîtriser Claude AI et la formation appels d\'offres ?',
    a: `La <a href="${LINKS.formationAO}">formation appels d'offres</a> cible DCE et mémoires techniques. Maîtriser Claude AI industrialise Claude dans toute l'entreprise : gouvernance, connecteurs outils, production documentaire et automatisation — complément naturel après la formation appels d'offres ou la <a href="${LINKS.formationConduiteTravauxSuiviChantier}">formation conduite de travaux</a>.`,
  },
  {
    q: 'Faut-il activer l\'option « Exécution de code » sur Claude Pro ?',
    a: `Oui, c'est un prérequis pour tester les skills avancés et Claude Code en session. Il faut aussi un abonnement Claude Pro actif et une utilisation régulière de Claude avant cette formation — sinon, commencer par la <a href="${LINKS.formationIaBtpNiveau1BatimentTp}">formation niveau 1</a> ou le <a href="${LINKS.claudeAiBtp}">guide Claude AI BTP</a>.`,
  },
  {
    q: 'Quels skills Claude sont abordés pendant la formation ?',
    a: `Selon vos besoins et dossiers réels : la session installe une bibliothèque de skills BTP réutilisables (Projet chantier, dossier d'AO, suivi de travaux, automatisation administrative). Chaque skill est créé, testé et partagé sur les postes pendant la session NIV-04.`,
  },
];

/** FAQ Formation IA conduite de travaux — NIV-03 */
export const FAQ_CONDUITE_TRAVAUX_NIV03: FAQItem[] = [
  {
    q: 'Je suis conducteur de travaux : quels documents puis-je vraiment accélérer avec l\'IA ?',
    a: `Les CR de réunion, synthèses CCTP/DPGF, brouillons PPSPS, courriers sous-traitants (DC4), PV de réserves et trames DOE — avec relecture humaine avant diffusion. Cette session (${dureeCatalogueParCode('NIV-03')}) travaille ces livrables sur vos documents anonymisés. Complément : <a href="${LINKS.formationConducteurTravaux}">formation IA conducteur de travaux</a>${
      isParcoursMetierPublished('conducteur-de-travaux')
        ? ` et <a href="${LINKS.parcoursConducteurDeTravaux}">parcours Conducteur de travaux</a>`
        : ''
    }.`,
  },
  {
    q: 'Les skills Claude remplacent-ils mon logiciel de gestion de chantier ?',
    a: `Non : ils accélèrent la rédaction et la structuration, pas le suivi financier ni le planning temps réel. L'IA prépare des brouillons et des check-lists ; vous gardez la validation métier, QSE et juridique. Objectif : libérer du temps sur l'écrit, pas changer d'ERP.`,
  },
  {
    q: 'Faut-il avoir fait le niveau 1 avant la formation conduite de travaux ?',
    a: `Oui, c'est le parcours recommandé : avoir suivi la <a href="${LINKS.formationIaBtpNiveau1BatimentTp}">formation niveau 1</a> ou pratiquer déjà une IA générative. Un compte Claude Pro est recommandé. Sans ces bases, les skills chantier sont difficiles à paramétrer correctement.`,
  },
  {
    q: 'Un PPSPS généré par l\'IA est-il directement utilisable sur chantier ?',
    a: `Non sans relecture QSE : l'IA propose une structure et des formulations, jamais la conformité réglementaire à votre place. En session, on cadre la méthode et les points de contrôle obligatoires avant signature du responsable sécurité.`,
  },
  {
    q: 'Que contient la bibliothèque de 20+ skills Claude BTP ?',
    a: `Des assistants préconfigurés pour analyse CCTP/DPGF, sécurité chantier (PPSPS, DUERP, SOGED), CR, approvisionnements, sous-traitants (DC4), métré, situations, réception, DOE et assistant juridique — personnalisables en atelier. Vous repartez avec les skills activés et classés par phase de chantier.`,
  },
];

/** FAQ Formation IA Appels d'offres BTP — NIV-02 */
export const FAQ_APPELS_OFFRE: FAQItem[] = [
  {
    q: 'Cette formation est-elle adaptée aux débutants ?',
    a: `Non en premier niveau. Il faut connaître le fonctionnement général d’un appel d’offres et disposer des bases d’une IA générative (ou avoir suivi la <a href="${LINKS.formationIaBtpNiveau1BatimentTp}">formation IA BTP niveau 1</a>). La session est un atelier pratique de ${dureeCatalogueParCode('NIV-02')} sur un dossier fil rouge.`,
  },
  {
    q: 'Quels documents devons-nous préparer ?',
    a: 'En intra-entreprise : un DCE représentatif, un ancien devis et, si possible, une trame de mémoire technique. Ces documents servent de fil rouge collectif. En interentreprises, des dossiers pédagogiques anonymisés peuvent être utilisés.',
  },
  {
    q: 'Peut-on travailler sur un DCE confidentiel ?',
    a: 'Oui, sous réserve d’anonymisation et du respect des règles internes de l’entreprise. Les informations sensibles, personnelles ou couvertes par une obligation de confidentialité ne doivent pas être déposées dans un outil IA sans cadre adapté.',
  },
  {
    q: 'Comment utiliser l’IA pour analyser un CCTP ou un CCAP ?',
    a: `Vous extrayez les prestations attendues, délais, pénalités et clauses sensibles, puis vous recoupez avec votre offre. L’IA structure la lecture ; la conformité technique et l’engagement contractuel restent humains. Complément : <a href="${LINKS.iaAnalyseDce}">analyser un DCE avec l’IA</a>.`,
  },
  {
    q: 'Claude Pro ou un autre abonnement est-il obligatoire ?',
    a: `Un abonnement professionnel à l’outil utilisé pendant la session est requis — non inclus dans le tarif. ${EXIGENCE_CLAUDE_PRO_NIVEAU_AVANCE} Les comptes gratuits sont insuffisants pour ce niveau.`,
  },
  {
    q: 'L’IA peut-elle réaliser automatiquement le chiffrage ?',
    a: 'Non. L’IA aide à préparer une checklist et à repérer des écarts apparents. Les prix, quantités, métrés, déboursés et marges restent sous la responsabilité du professionnel. Aucun chiffrage définitif ni offre prête à déposer n’est promis.',
  },
  {
    q: 'La formation peut-elle être financée par Constructys ?',
    a: `${FINANCEMENT_FORMULATION_COURTE} Les critères, plafonds et budgets dépendent de votre dossier. Aucun accord OPCO n’est promis à l’avance. Organisme certifié Qualiopi — actions de formation.`,
  },
];

/** FAQ landing SEO — formation IA appels d'offres BTP (page dédiée maillage) */
export const FAQ_FORMATION_IA_APPELS_OFFRES_LANDING: FAQItem[] = [
  {
    q: "L'IA peut-elle rédiger un mémoire technique de A à Z sans intervention humaine ?",
    a:
      "Non, et ce n'est pas l'objectif. L'IA structure et rédige à partir du contenu que vous lui fournissez — vos références réelles, vos effectifs, vos moyens. Elle ne peut pas inventer vos chantiers ni connaître vos spécificités d'entreprise. En revanche, elle réduit considérablement le temps de mise en forme et de structuration. Le résultat est votre mémoire, pas celui de l'IA. Voir aussi la <a href=\"/formations/ia-appels-offre-btp\">fiche formation BTP-02</a>.",
  },
  {
    q: "Les maîtres d'ouvrage peuvent-ils détecter qu'un mémoire a été rédigé avec l'IA ?",
    a:
      "Un mémoire bien travaillé avec l'IA, alimenté de données réelles et relu par un professionnel, ne se distingue pas d'un mémoire rédigé manuellement. Le risque est inverse : un mémoire générique copié-collé d'un précédent AO sans personnalisation se détecte facilement. L'IA, utilisée correctement, améliore la personnalisation — elle ne la remplace pas.",
  },
  {
    q: "Comment gérer la confidentialité des données DCE dans ChatGPT ?",
    a:
      "Pour les marchés sensibles : (1) désactiver l'utilisation des données dans les paramètres ChatGPT, ou (2) utiliser ChatGPT Team ou Enterprise qui garantissent contractuellement la non-utilisation des données pour l'entraînement. Claude Pro (Anthropic) offre également des garanties similaires. Ces points sont traités en <a href=\"/formations/ia-appels-offre-btp\">formation BTP-02</a>.",
  },
  {
    q: "Peut-on utiliser l'IA pour les marchés publics comme pour les marchés privés ?",
    a:
      "Oui. La méthode est identique. Pour les marchés publics, l'analyse du Règlement de Consultation (RC) est particulièrement utile : l'IA extrait les critères de sélection et leurs pondérations, ce qui permet d'orienter précisément la rédaction du mémoire sur les points les mieux notés. Ressource : <a href=\"/blog/analyse-dce-notebooklm-claude-btp\">analyse DCE avec l'IA (NotebookLM & Claude)</a>.",
  },
  {
    q: "Faut-il avoir un compte ChatGPT payant pour suivre la formation ?",
    a:
      `${EXIGENCE_CLAUDE_PRO_NIVEAU_AVANCE} Sur la formation appels d'offres, comptes gratuits insuffisants pour configurer Cowork et créer les skills DCE/mémoire technique ; voir la <a href="/formations/ia-appels-offre-btp">fiche formation appels d&apos;offres</a>. Pour une découverte générale de l&apos;IA hors ce parcours, des offres gratuites peuvent suffire — pas pour industrialiser la réponse aux AO.`,
  },
  {
    q: "La formation est-elle adaptée aux TPE (moins de 10 salariés) ?",
    a:
      "Oui. Les exemples et cas pratiques sont calibrés pour des PME de 5 à 50 salariés. Les participants de très petites entreprises apportent souvent leurs propres DCE en cours pour travailler directement sur leur situation réelle. Principe : 100 % pratique, zéro théorie inutile.",
  },
  {
    q: "Combien de temps après la formation peut-on appliquer la méthode ?",
    a:
      "Dès le lendemain. Les participants repartent avec leurs prompts personnalisés et leur bibliothèque structurée. Les entreprises formées avec la FFB Grand Paris ont généralement appliqué la méthode sur leur AO suivant dans la semaine.",
  },
  {
    q: "La formation couvre-t-elle uniquement les mémoires techniques ou aussi le chiffrage ?",
    a:
      "Analyse DCE avec IA (RC, CCTP, CCAP, DPGF, BPU), comparaison CCTP/DPGF, checklist de chiffrage assisté, comparaison avec un ancien devis, structuration d'un mémoire technique selon le RC et trames réutilisables. L'IA ne garantit pas l'exhaustivité du chiffrage — validation métier obligatoire. Programme : <a href=\"/formations/ia-appels-offre-btp\">L'IA appliquée aux appels d'offres BTP</a>.",
  },
];

/** FAQ — formation NIV-01 (bâtiment & TP) — page pilier catalogue */
export const FAQ_BATIMENT: FAQItem[] = [
  {
    q: 'Cette formation est-elle adaptée aux débutants ?',
    a: `Oui. La formation de niveau débutant ne nécessite aucune pratique préalable de l’IA. Il faut un ordinateur, une connexion internet et une bonne maîtrise du français. Les autres formations demandent des connaissances ou une expérience précisées sur chaque programme. La session de ${SESSION_DUREE_LIBELLE} s’adresse aux dirigeants et équipes BTP, conducteurs de travaux, chargés d’affaires, bureaux d’études et fonctions support. Les versions gratuites de ChatGPT ou Claude suffisent au niveau débutant.`,
  },
  {
    q: 'Peut-on travailler sur les documents de notre entreprise ?',
    a: 'Oui. Les exercices peuvent porter sur vos devis, comptes rendus, DOE, PV ou emails. Les documents doivent être anonymisés avant toute utilisation dans un outil d’intelligence artificielle. Si vous ne pouvez pas apporter de dossier, des cas types du BTP sont proposés.',
  },
  {
    q: 'Faut-il un abonnement payant à ChatGPT ou Claude ?',
    a: 'Non. Pour ce niveau débutant, les versions gratuites suffisent. Un abonnement payant n’est pas inclus dans le tarif et n’est pas exigé pour suivre la session. Vous pourrez décider plus tard, selon vos volumes de documents.',
  },
  {
    q: 'La formation peut-elle être financée par Constructys ?',
    a: `${FINANCEMENT_FORMULATION_COURTE} Les critères, plafonds et budgets dépendent de votre dossier. Aucun accord OPCO n’est promis à l’avance. Organisme certifié Qualiopi — actions de formation.`,
  },
  {
    q: 'Quelle différence entre intra et interentreprises ?',
    a: `Session convoquée, intra ou inter : ${libelleTarifParticipantCatalogue(getFormationByCode('NIV-01')!.tarifParticipantHt!)} — ${SESSION_DUREE_LIBELLE}, ${libelleEffectifFormation(getFormationByCode('NIV-01')!)} (minimum 6 pour une session convoquée par un réseau). En intra : dans vos locaux, programme adaptable à l’équipe. En inter : dates selon calendrier, session maintenue sous réserve d’un nombre minimum d’inscrits.`,
  },
  {
    q: 'L’IA peut-elle garantir la conformité d’un devis ou d’un DOE ?',
    a: 'Non. L’IA n’assure aucune conformité technique, réglementaire ou contractuelle. Elle aide à structurer une première version. Les prix, quantités, métrés, références DTU et la décision de diffuser un document restent sous la responsabilité du professionnel.',
  },
];

/** FAQ — formation L'IA au service des Travaux Publics */
/** FAQ landing SEO — formation IA travaux publics (page dédiée) */
export const FAQ_FORMATION_IA_TRAVAUX_PUBLICS_LANDING: FAQItem[] = [
  {
    q: "Pourquoi une formation « IA travaux publics » plutôt qu'une formation bâtiment générique ?",
    a: `Les enjeux TP (VRD, terrassement, enrobés, ouvrages d'art, maître d'ouvrage public, marchés publics) diffèrent du seul gros œuvre : le niveau 1 du catalogue intègre bâtiment et travaux publics dans une même session de 4 h, avec prompts et cas TP. La fiche NIV-01 est rappelée en bas de cette page (encart Qualiopi).`,
  },
  {
    q: "Les entreprises de terrassement, enrobés ou VRD sont-elles financées comme le reste du BTP ?",
    a: 'Si votre activité relève du périmètre BTP / travaux publics, les règles OPCO (notamment Constructys) s\'appliquent dans le cadre du plan de développement des compétences. Le montage de dossier et les plafonds dépendent de votre taille et du dispositif retenu — le guide financement est lié dans la section modalités ci-dessus.',
  },
  {
    q: "La formation couvre-t-elle à la fois les marchés publics et les dossiers privés ?",
    a: 'Oui : la logique de consultation, de structuration de réponse et de relecture s\'applique aux deux contextes. Les marchés publics ajoutent des contraintes de forme et de délais intégrées dans les ateliers (préparation, situations, DOE).',
  },
  {
    q: "Quelle est la durée de la formation IA travaux publics ?",
    a: `Le catalogue propose une session de ${SESSION_DUREE_LIBELLE} (niveau débutant, NIV-01), ${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV01_HT)} (6 à ${EFFECTIF_GROUPE_MAX} participants). Le programme condense consultations / DCE, documents de chantier, situations et bases d'industrialisation — détail sur la fiche NIV-01 en bas de page.`,
  },
];

export const FAQ_TRAVAUX_PUBLICS: FAQItem[] = [
  {
    q: "Quels outils IA sont prévus pour le niveau débutant ?",
    a: `${COMPTES_IA_GRATUITS_NIVEAU_DEBUTANT} Voir <a href="${LINKS.formationIaBtpNiveau1BatimentTp}">Les bases de l’IA pour les professionnels du BTP</a>.`,
  },
  {
    q: "Qui peut suivre la formation « L'IA au service des Travaux Publics » ?",
    a: 'Conducteurs et chefs de travaux, bureaux d\'études et méthodes, QSE, assistants travaux, achats, dirigeants et managers TP. Aucun prérequis technique — page <a href="/formation-ia-travaux-publics">IA travaux publics</a>.',
  },
  {
    q: "Quels cas d'usage IA sont couverts ?",
    a: 'Consultations et appels d\'offres (DCE, trames, synthèses), documents de chantier et reporting, QSE, puis industrialisation : templates TP, assistants par rôle, charte et validation « anti-erreurs » — <a href="/formations/ia-appels-offre-btp">appels d\'offres IA</a>.',
  },
  {
    q: "La formation est-elle finançable ?",
    a: `${FINANCEMENT_FORMULATION_PRUDENTE} Session ${SESSION_DUREE_LIBELLE} (NIV-01), certificat de réalisation — <a href="${LINKS.financement}">financement Constructys</a>.`,
  },
];

/** FAQ Formation ville / Île-de-France — périmètre géographique : IDF uniquement dans les réponses */
export const FAQ_FORMATION_VILLE: FAQItem[] = [
  {
    q: "Où se déroule la formation IA pour les pros du BTP ?",
    a: `En présentiel uniquement, intra (dans vos locaux) ou inter — ${IDF_ZONE_INTERVENTION}. Sessions adaptées à votre équipe — <a href="/formations">catalogue formations IA pour les pros du BTP</a> et <a href="/formation-ia-btp-ile-de-france">Île-de-France</a>.`,
  },
  {
    q: "La formation est-elle finançable ?",
    a: `${FINANCEMENT_FORMULATION_PRUDENTE} Devis après visio découverte — <a href="${LINKS.financement}">financement Constructys formation IA appliquée au bâtiment</a>.`,
  },
  {
    q: "Faut-il des compétences techniques ?",
    a: `Non. La formation est conçue pour des professionnels du BTP sans prérequis. Travail sur vos vrais documents : devis, emails, CR chantier — voir <a href="/ia-devis-batiment">IA devis bâtiment</a> et <a href="${LINKS.formationConducteurTravaux}">IA conducteur de travaux</a>.`,
  },
];

/** FAQ Checklist IA BTP */
export const FAQ_CHECKLIST_IA_BTP: FAQItem[] = [
  {
    q: 'À quoi sert la checklist 10 prompts ChatGPT BTP ?',
    a: `C’est une ressource gratuite pour accélérer devis, emails clients, comptes rendus de chantier, avis Google et publications LinkedIn. Chaque prompt est une trame métier à coller dans ChatGPT — complémentaire d’une <a href="${LINKS.formations}">formation IA pour le BTP</a> Qualiopi.`,
  },
  {
    q: 'Comment utiliser les prompts de la checklist ?',
    a: `Copiez chaque prompt dans ChatGPT (ou Claude), remplacez les parties entre crochets par vos informations (métier, client, contexte chantier). Relisez toujours les sorties avant envoi client — prolongez avec une <a href="${LINKS.formationIaBtpNiveau1BatimentTp}">formation IA appliquée au bâtiment</a>.`,
  },
  {
    q: 'Ces prompts fonctionnent-ils avec Claude AI ou ChatGPT ?',
    a: `Oui. Les prompts sont conçus pour ChatGPT mais fonctionnent aussi avec Claude AI — la structure (rôle, contexte BTP, format attendu) reste identique. Pour Claude en contexte appels d’offres, voir aussi la <a href="${LINKS.formationMaitriserClaudeAiBtp}">formation Claude IA BTP</a>.`,
  },
  {
    q: 'Puis-je personnaliser ces prompts pour mon métier ?',
    a: `Oui. Les prompts sont des trames à adapter (plombier, électricien, maçon, conducteur de travaux…). Une session pédagogique vous apprend à créer vos propres prompts — voir <a href="${LINKS.chatgptArtisans}">ChatGPT pour entreprises BTP</a>.`,
  },
  {
    q: 'La formation IA pour le BTP est-elle finançable ?',
    a: `${FINANCEMENT_FORMULATION_PRUDENTE} Actions de formation OFC (organisme certifié Qualiopi), devis personnalisé sous 24h — <a href="${LINKS.financement}">${FINANCEMENT_PAGE_LINK_LABEL}</a>.`,
  },
];

/** FAQ Checklist Prompts BTP */
export const FAQ_CHECKLIST_PROMPTS: FAQItem[] = [
  {
    q: "Comment personnaliser ces prompts ChatGPT ?",
    a: 'Remplacez les parties entre crochets : [VOTRE MÉTIER], [NOM], [DÉCRIRE LA SITUATION], ... Adaptez le ton et les détails à votre activité — ressources sur le <a href="/blog">blog IA BTP</a>.',
  },
  {
    q: "Ces prompts fonctionnent-ils avec d'autres outils IA ?",
    a: `Oui. Les prompts sont conçus pour ChatGPT mais fonctionnent aussi avec Claude AI — la structure (rôle, contexte BTP, format attendu) reste identique. Voir le <a href="${LINKS.formations}">catalogue formations IA appliquées au bâtiment</a> et la page <a href="${LINKS.formationMaitriserClaudeAiBtp}">formation Claude AI BTP</a>.`,
  },
  {
    q: "La formation est-elle finançable ?",
    a: `${FINANCEMENT_FORMULATION_PRUDENTE} <a href="${LINKS.prendreRdv}">Visio découverte gratuite</a> pour cadrer le devis.`,
  },
];

/** FAQ Contact */
export const FAQ_CONTACT: FAQItem[] = [
  {
    q: "Quel délai pour une proposition ou un chiffrage ?",
    a: 'Après votre message par email ou votre prise de rendez-vous, nous vous répondons sous 24 h avec une proposition détaillée et les possibilités de financement Constructys — <a href="/financement-constructys-formation-ia-btp">guide OPCO</a>.',
  },
  {
    q: "Où intervenez-vous pour les formations ?",
    a: `Basée à Paris (75012), Laure Olivié intervient en <a href="/formation-ia-btp-ile-de-france">Île-de-France</a> — ${IDF_ZONE_INTERVENTION}. ${MODALITE_FORMATIONS_STANDARD}`,
  },
  {
    q: "Comment financer ma formation IA appliquée au bâtiment ?",
    a: 'Éligible à une prise en charge par Constructys ou votre OPCO selon statut, branche et conditions en vigueur. Nous vous accompagnons pour monter le dossier et respecter les délais — <a href="/financement-constructys-formation-ia-btp">financement Constructys formation IA pour le BTP</a> et <a href="/formations">catalogue</a>.',
  },
];

/** FAQ Clients & Partenaires */
export const FAQ_CLIENTS_PARTENAIRES: FAQItem[] = [
  {
    q: "Quels organismes sont partenaires ?",
    a: 'FFB, CSFE, LinkedIn Learning, OPCO Constructys. Organisme de formation référencé FFB Grand Paris — détail sur la page <a href="/a-propos#clients-partenaires">clients et partenaires</a>.',
  },
  {
    q: "Les formations sont-elles certifiées Qualiopi ?",
    a: `Oui. ${ORGANISME_FORMATION_QUALIOPI} est certifié Qualiopi. ${FINANCEMENT_FORMULATION_COURTE} — voir le <a href="/formations">catalogue formations</a>.`,
  },
  {
    q: "Comment devenir partenaire ?",
    a: 'Contactez-nous pour discuter d\'un partenariat ou d\'une intervention en formation. Devis et programme sur mesure selon vos besoins — <a href="/contact">page contact</a>.',
  },
];

/** FAQ Blog */
export const FAQ_BLOG: FAQItem[] = [
  {
    q: "Quels sujets sont couverts dans les articles ?",
    a: `ChatGPT et IA pour entreprises BTP, <a href="/ia-devis-batiment">IA devis bâtiment</a>, <a href="/financement-constructys-formation-ia-btp">financement Constructys</a>, automatisation administrative, <a href="/formations/ia-appels-offre-btp">appels d'offres</a>, <a href="${LINKS.formationConducteurTravaux}">gestion de chantier</a>. Guides pratiques et cas d'usage.`,
  },
  {
    q: "Les formations sont-elles finançables ?",
    a: `Oui, financement possible via Constructys ou votre OPCO selon éligibilité. Prenez rendez-vous pour un devis personnalisé — <a href="${LINKS.prendreRdv}">Prendre RDV</a> et <a href="${LINKS.formations}">catalogue</a>.`,
  },
  {
    q: "Comment accéder aux formations IA pour le BTP ?",
    a: `Catalogue des formations sur laureolivie.fr : page <a href="/formations">formations IA pour les pros du BTP</a>. ${MODALITE_FORMATIONS_STANDARD} Île-de-France : ${IDF_ZONE_INTERVENTION} — voir <a href="/formation-ia-btp-ile-de-france">Île-de-France</a>. Devis via <a href="/contact">contact</a>.`,
  },
];

/** FAQ Auteur Laure Olivié */
export const FAQ_AUTEUR: FAQItem[] = [
  {
    q: "Quelle est votre expérience dans le BTP ?",
    a: `Ancienne dirigeante d’une entreprise de travaux publics, Laure Olivié s’appuie sur ${formatAnneesExperienceBTP()} pour former les équipes aux usages concrets de l’intelligence artificielle (formatrice IA depuis 2022) — voir <a href="/a-propos">à propos</a> et <a href="/blog">articles</a>.`,
  },
  {
    q: "Où intervenez-vous pour les formations ?",
    a: `Île-de-France : ${IDF_ZONE_INTERVENTION}. ${MODALITE_FORMATIONS_STANDARD} — <a href="/formations">catalogue</a> et <a href="/formation-ia-btp-ile-de-france">formation IA pour les pros du BTP Île-de-France</a>.`,
  },
  {
    q: "Proposez-vous des formations LinkedIn Learning ?",
    a: 'Oui. Intervenante LinkedIn Learning : « <a href="https://www.linkedin.com/learning/l-ia-pour-le-btp-des-solutions-concretes-pour-vos-chantiers" target="_blank" rel="noopener noreferrer">L\'IA pour le BTP, des solutions concrètes pour vos chantiers</a> » et « <a href="https://www.linkedin.com/learning/l-ia-pour-les-artisans-et-tpe-recruter-sa-main-d-oeuvre-efficacement" target="_blank" rel="noopener noreferrer">L\'IA pour les TPE et PME : Recruter sa main-d\'œuvre efficacement</a> ». Formations complémentaires au <a href="/formations">catalogue OFC</a>.',
  },
];

/** FAQ Install PWA */
export const FAQ_INSTALL_PWA: FAQItem[] = [
  {
    q: "L'application est-elle gratuite ?",
    a: "Oui. L'installation est gratuite, sans app store. Accédez à vos formations depuis l'écran d'accueil de votre téléphone.",
  },
  {
    q: "Mes données sont-elles stockées sur l'appareil ?",
    a: "Aucune donnée personnelle stockée sur l'appareil. Connexion internet requise pour accéder aux formations.",
  },
  {
    q: "Comment désinstaller l'application ?",
    a: "Sur Android : Paramètres → Applications → laureolivie.fr → Désinstaller. Sur iPhone : maintenir l'icône → Supprimer l'app.",
  },
];

/** FAQ Diagnostic IA BTP */
export const FAQ_DIAGNOSTIC: FAQItem[] = [
  {
    q: "Qu'est-ce qu'un diagnostic IA BTP ?",
    a: 'Un questionnaire guidé (environ 2 minutes) qui identifie votre profil métier, vos tâches chronophages, votre maturité IA et vos priorités d\'automatisation — avec une recommandation de parcours de formation du <a href="/formations">catalogue OFC</a>.',
  },
  {
    q: 'Quels métiers du BTP peuvent utiliser l\'IA ?',
    a: 'Conducteurs de travaux, chargés d\'affaires, dirigeants, études de prix, assistants travaux, MOE/MOEX, fonctions administratives et commerciales — le diagnostic adapte les priorités à votre rôle.',
  },
  {
    q: 'Peut-on utiliser l\'IA pour analyser un CCTP ?',
    a: 'Oui, avec validation métier obligatoire. Le diagnostic oriente vers les usages DCE/CCTP et la <a href="/formations/ia-appels-offre-btp">formation IA appels d\'offres BTP</a> si c\'est votre priorité.',
  },
  {
    q: 'Peut-on utiliser l\'IA pour les comptes rendus de chantier ?',
    a: 'Oui — structuration, reformulation et modèles réutilisables. Voir la <a href="/formations/ia-conduite-travaux-suivi-chantier">formation IA conduite de travaux</a> pour un parcours complet.',
  },
  {
    q: "L'IA peut-elle aider à répondre à un appel d'offres ?",
    a: 'Pour la lecture du DCE, la préparation du chiffrage et du mémoire technique — jamais en substitution de la validation humaine sur les prix et engagements.',
  },
  {
    q: 'Comment sécuriser les données utilisées avec une IA ?',
    a: 'Règles de confidentialité, validation humaine, périmètre documentaire et outils adaptés — le diagnostic signale si vos usages actuels méritent d\'être structurés avant d\'automatiser davantage.',
  },
  {
    q: 'Le diagnostic IA BTP est-il gratuit ?',
    a: 'Oui. Vous obtenez une synthèse à l\'écran sans carte bancaire. Laisser votre email est optionnel pour recevoir le récapitulatif et être recontacté.',
  },
];
