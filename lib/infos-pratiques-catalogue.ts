/**
 * Données « Informations pratiques » — parcours catalogue (Indicateur 1 Qualiopi).
 * Source : `data/formations.ts`, `config/qualiopi.ts`, programmes des fiches catalogue.
 */

import { formatPrixHt, getFormationByCode, isFormationSurDevis, libelleEffectifFormation, type FormationCode } from '@/data/formations';
import { programmeContenuLinesFromOfc } from '@/lib/programmes-ofc';
import {
  QUALIOPI_DELAI_ACCES_EXACT,
  QUALIOPI_MODALITES_ACCES_EXACT,
} from '@/config/qualiopi';
import { CONTACT } from '@/lib/constants';
import { SITE_INTER_LIEU_PREFIX } from '@/lib/site-config';
import {
  QUALIOPI_EVALUATION_STANDARD,
  QUALIOPI_METHODES_STANDARD,
} from '@/lib/qualiopi-info';
import { MODALITE_FORMATIONS_PRESENTIEL } from '@/lib/tarifs-sessions';
import { getFormationCatalogueByRef } from '@/lib/formations-catalogue-display';
import type { InfosPratiquesFormation } from '@/lib/infos-pratiques-types';
import { assertInfosPratiquesCompletes } from '@/lib/assert-infos-pratiques';
import { withQuestionnairePositionnementMention } from '@/lib/questionnaire-positionnement';
import {
  MENTIONS_TVA_INTRA_COURTE,
  PREREQUIS_NIVEAU_2,
  tarifHtDepuisBadgeCatalogue,
} from '@/lib/tarifs-sessions';
import {
  libelleTarifParticipantCatalogue,
  TARIF_PARTICIPANT_NIV02_HT,
} from '@/lib/tarifs-catalogue-participant';
import { SITE_FORMATION_MODALITE_ENCART, SITE_PAYMENT_COPY } from '@/lib/site-config';
import {
  NIV10_TARIF_MINIMUM_SESSION_HT,
  NIV10_TARIF_PARTICIPANT_HT,
} from '@/lib/formation-niv10';
import { formatNumberFr } from '@/lib/format-number-fr';
import { siteModalitesPedagogiquesGlobales } from '@/lib/service-areas';
/** Modalité pédagogique fixe — toutes les actions catalogue OFC. */
export const MODALITE_PEDAGOGIQUE_CATALOGUE = SITE_FORMATION_MODALITE_ENCART;

/** Encart accessibilité handicap — texte réglementaire affiché dans le composant. */
export const INFOS_PRATIQUES_HANDICAP_ENCART =
  `Chaque besoin d'aménagement est étudié au cas par cas. Laure Olivié, référente handicap, étudie avec vous les adaptations possibles (matériel, rythme, supports, accès aux locaux) avant l'entrée en formation. Aucune solution n'est garantie avant cette étude. Contact : ${CONTACT.phoneDisplay} — ${CONTACT.email}`;

/** Grandes parties du programme — titres modules (fiches catalogue). */
export const PROGRAMME_CONTENU_CATALOGUE: Record<FormationCode, readonly string[]> = {
  'NIV-01': programmeContenuLinesFromOfc('NIV-01'),
  'NIV-02': programmeContenuLinesFromOfc('NIV-02'),
  'NIV-03': programmeContenuLinesFromOfc('NIV-03'),
  'NIV-04': programmeContenuLinesFromOfc('NIV-04'),
  'NIV-05': programmeContenuLinesFromOfc('NIV-05'),
  'NIV-12': [
    'Séquence 1 — Cadrage, confidentialité et prise en main (15 min)',
    'Séquence 2 — Un projet IA par client ou par opération (25 min)',
    'Séquence 3 — CCTP, descriptif et sécurité incendie (40 min)',
    'Séquence 4 — Métré, DPGF et analyse des offres (40 min)',
    'Séquence 5 — CR de chantier et rapport quotidien (35 min)',
    'Séquence 6 — Planning de chantier court (30 min)',
    'Séquence 7 — Emails récurrents (30 min)',
  ],
  'NIV-11': programmeContenuLinesFromOfc('NIV-11'),
  'NIV-06': [
    'Module 1 — Identifier un problème métier à digitaliser (45 min)',
    'Module 2 — Transformer le problème en cahier des charges (1 h)',
    'Module 3 — Comprendre le fonctionnement d’une application web (1 h)',
    'Module 4 — Concevoir l’interface (1 h 30)',
    'Module 5 — Construire les premières fonctionnalités (1 h 30)',
    'Module 6 — Tester et améliorer le prototype (1 h 15)',
  ],
  'NIV-07': [
    'Module 1 — Structurer une base de données métier (1 h 15)',
    'Module 2 — Gérer les utilisateurs et les accès (1 h)',
    'Module 3 — Construire un workflow métier (1 h)',
    'Module 4 — Connecter des services externes (1 h 15)',
    'Module 5 — Automatiser les actions répétitives (1 h)',
    'Module 6 — Générer et gérer des documents (1 h)',
    'Module 7 — Tester et sécuriser (30 min)',
  ],
  'NIV-08': [
    'Module 1 — Structurer une application métier avancée (1 h)',
    'Module 2 — Intégrer une intelligence artificielle (1 h 15)',
    'Module 3 — Exploiter des documents métier (1 h 15)',
    'Module 4 — Construire un workflow IA (1 h)',
    'Module 5 — Automatiser un processus complet (1 h)',
    'Module 6 — Fiabiliser et sécuriser (1 h)',
    'Module 7 — Déployer et maintenir (30 min)',
  ],
  'NIV-09': programmeContenuLinesFromOfc('NIV-09'),
  'NIV-13': programmeContenuLinesFromOfc('NIV-13'),
  'NIV-14': programmeContenuLinesFromOfc('NIV-14'),
  'NIV-10': programmeContenuLinesFromOfc('NIV-10'),
};

/** Délai d’accès — libellé unique fiches catalogue, CGV et page Qualiopi. */
export const DELAI_ACCES_CATALOGUE_15_JOURS = QUALIOPI_DELAI_ACCES_EXACT;

const PREREQUIS_NIV01 =
  'Savoir utiliser un ordinateur et un smartphone. Bonne maîtrise du français écrit et oral. Aucune pratique préalable de l\'IA ni abonnement payant : les versions gratuites suffisent. Un compte payant (Claude Pro, ChatGPT Plus) est seulement recommandé pour la suite — non inclus dans le tarif.';

export const PREREQUIS_NIV13 =
  'Savoir utiliser ChatGPT ou Claude et avoir déjà construit ou testé une automatisation simple. Apporter un ordinateur, un processus décrit et quelques exemples anonymisés ou fictifs. Outils, non inclus dans le tarif : un abonnement payant à Claude ou à ChatGPT (Claude Code ou Codex selon le prototype) et un compte Make. Accès vérifiés avant la session.';

export const PREREQUIS_NIV14 =
  'Savoir utiliser ChatGPT ou Claude et identifier clairement une tâche répétitive à automatiser. Apporter un ordinateur, une description de processus et des exemples anonymisés ou fictifs. Outils : compte Make actif — accès vérifiés avant la session, non inclus dans le tarif.';

export const EVALUATION_NIV13 = [
  'Évaluation en amont : questionnaire d\'analyse du besoin et de positionnement.',
  'Évaluation des acquis à travers le projet réalisé par le participant (cadrage, prototype, tests et corrections) ; présentation de la production en fin de formation.',
  'Questionnaire de satisfaction en fin de formation ; enquête à froid à 3 mois. Feuille d\'émargement ; certificat de réalisation.',
] as const;

export const EVALUATION_NIV14 = [
  'Évaluation en amont : questionnaire d\'analyse du besoin et de positionnement.',
  'Évaluation des acquis à travers le projet réalisé par le participant (cadrage, scénario, tests et corrections) ; présentation de la production en fin de formation.',
  'Questionnaire de satisfaction en fin de formation ; enquête à froid à 3 mois. Feuille d\'émargement ; certificat de réalisation.',
] as const;


/** Parcours d’inscription commun — toutes les fiches catalogue (dont NIV-03). */
export const MODALITES_ACCES_CATALOGUE =
  `Inscription sur demande auprès d'OFC (${CONTACT.email} — ${CONTACT.phoneDisplay}) : analyse du besoin → devis → convention de formation → demande de prise en charge OPCO → convocation. Un questionnaire de positionnement est adressé à chaque participant avant la session.`;

const MODALITES_ACCES_NIV01 = MODALITES_ACCES_CATALOGUE;

const DELAI_ACCES_NIV01 = DELAI_ACCES_CATALOGUE_15_JOURS;

export const MODALITE_PEDAGOGIQUE_NIV02 =
  'Action de formation — intra ou sessions collectives — présentiel — 75 % pratique / 25 % théorie';

export const PREREQUIS_NIV02 =
  'Bases d\'une IA générative acquises, ou avoir suivi « Les bases de l\'IA pour les professionnels du BTP » (niveau 1). Connaître le fonctionnement général d\'un appel d\'offres. Abonnement professionnel à l\'outil utilisé (Claude Pro avec Cowork installé) — non inclus dans le tarif. En intra : dossier fil rouge sélectionné avec l\'entreprise (DCE représentatif, ancien devis, trame de mémoire technique), documents anonymisés.';

export const MODALITES_ACCES_NIV02 = MODALITES_ACCES_CATALOGUE;

export const DELAI_ACCES_NIV02 = DELAI_ACCES_CATALOGUE_15_JOURS;

export const LICENCE_IA_NIV03 =
  'Licence IA payante obligatoire, Claude (Pro ou Team) ou ChatGPT (Plus ou Business), une par participant, payée par l\'entreprise, non incluse dans le tarif.';

/** Méthodes moyens techniques alignés sur le prérequis d’abonnement professionnel. */
export const METHODES_NIV02 = [
  `Formation animée en présentiel par un membre de notre équipe de formateurs issus du BTP — ${MODALITE_FORMATIONS_PRESENTIEL}`,
  'Pédagogie active : exposés courts, démonstrations, exercices guidés et cas concrets sur documents métier.',
  'Supports pédagogiques remis selon convention (PDF, trames, prompts).',
  'Moyens techniques : ordinateur par participant, connexion internet, abonnement professionnel à l’outil utilisé pendant la session (Claude Pro avec Cowork installé) — non inclus dans le tarif.',
] as const;

export const PREREQUIS_NIV03 =
  `Savoir utiliser un ordinateur. Bonne maîtrise du français écrit. Avoir suivi le niveau 1 ou pratiquer déjà un outil d'IA générative. ${LICENCE_IA_NIV03}`;

export const MODALITE_PEDAGOGIQUE_NIV03 =
  'Action de formation — Présentiel — 70 % pratique / 30 % théorie';

export const DELAI_ACCES_NIV03 = DELAI_ACCES_CATALOGUE_15_JOURS;

export const PREREQUIS_NIV04 =
  'Utilisation régulière de Claude déjà acquise. Abonnement Claude Pro actif (à la charge de l\'entreprise, non inclus dans le tarif) avec l\'option « Exécution de code » activée. Chaque participant apporte ses propres pièces de chantier (CCTP, CCAP, modèles, dossiers), anonymisées.';

export const MODALITE_PEDAGOGIQUE_NIV04 =
  'Action de formation au sens de l\'art. L6313-1 du Code du travail — 100 % présentiel — intra ou en session collective — 70 % pratique / 30 % théorie';

export const MODALITES_ACCES_NIV04 = MODALITES_ACCES_CATALOGUE;

export const DELAI_ACCES_NIV04 = DELAI_ACCES_CATALOGUE_15_JOURS;

export const EVALUATION_NIV04 = [
  'Évaluation en amont : vérification des prérequis, recueil des attentes et auto-positionnement en début de session ; auto-positionnement de sortie.',
  'Évaluation des acquis : livrables (Projet chantier, skills testés + journal, dossier Cowork avec jalons, matrice connecteurs) — critères : instructions claires, sorties contrôlées sur sources, validation humaine tracée, alternative documentée si une fonction est indisponible. Remédiation : reprise de la configuration Projet / skill.',
  'Satisfaction : questionnaire à chaud ; questionnaire à froid à 3 mois. Feuille d\'émargement signée par demi-journée ; attestation individuelle et certificat de réalisation.',
] as const;

/** Évaluations parcours applications métier — distinctes de NIV-04 (Claude). */
export const EVALUATION_NIV06 = [
  'Évaluation en amont : vérification des prérequis, recueil des attentes et identification du problème métier à traiter.',
  'Évaluation des acquis : mise en situation continue — cadrage du besoin, cahier des charges, conception d’interface et prototype fonctionnel, avec validation individuelle par la formatrice.',
  'Auto-positionnement de sortie permettant de mesurer la progression sur chacun des objectifs.',
  'Évaluation de la satisfaction : questionnaire à chaud en fin de session, suivi d’un questionnaire à froid à 3 mois.',
  'Feuille d’émargement signée par demi-journée ; attestation individuelle de fin de formation et certificat de réalisation.',
] as const;

export const EVALUATION_NIV07 = [
  'Évaluation en amont : vérification des prérequis (prototype / cahier des charges) et recueil des attentes.',
  'Évaluation des acquis : mise en situation continue — structuration des données métier, utilisateurs et rôles, workflow, connexion de services, tests et validation du fonctionnement, avec feedback de la formatrice.',
  'Auto-positionnement de sortie permettant de mesurer la progression sur chacun des objectifs.',
  'Évaluation de la satisfaction : questionnaire à chaud en fin de session, suivi d’un questionnaire à froid à 3 mois.',
  'Feuille d’émargement signée par demi-journée ; attestation individuelle de fin de formation et certificat de réalisation.',
] as const;

export const EVALUATION_NIV08 = [
  'Évaluation en amont : vérification des prérequis (application connectée / autonomie technique) et recueil des attentes.',
  'Évaluation des acquis : mise en situation continue — intégration de briques IA, workflows avec contrôle humain, automatisations, sécurisation et préparation au déploiement, avec validation individuelle par la formatrice.',
  'Auto-positionnement de sortie permettant de mesurer la progression sur chacun des objectifs.',
  'Évaluation de la satisfaction : questionnaire à chaud en fin de session, suivi d’un questionnaire à froid à 3 mois.',
  'Feuille d’émargement signée par demi-journée ; attestation individuelle de fin de formation et certificat de réalisation.',
] as const;

export const PREREQUIS_NIV06 =
  'Aucune compétence préalable en programmation. Une pratique courante de l’intelligence artificielle générative est recommandée. Ordinateur portable avec connexion internet. Jeu de données professionnelles anonymisées recommandé.';

export const MODALITE_PEDAGOGIQUE_NIV06 =
  'Action de formation — 100 % présentiel — intra-entreprise — 70 % pratique / 30 % théorie — développement assisté par l’IA sur le poste du participant';

export const PREREQUIS_NIV07 =
  'Avoir suivi le niveau 1 (applications métier BTP) ou maîtriser les compétences équivalentes : prototype, cahier des charges et premières fonctionnalités. Ordinateur portable avec connexion internet.';

export const MODALITE_PEDAGOGIQUE_NIV07 = MODALITE_PEDAGOGIQUE_NIV06;

export const MODALITES_ACCES_NIV07 = MODALITES_ACCES_NIV04;

export const DELAI_ACCES_NIV07 = DELAI_ACCES_NIV04;

export const PREREQUIS_NIV08 =
  'Être autonome dans la création d’une application simple, comprendre les principales briques techniques, maîtriser le niveau 2 ou disposer d’une expérience équivalente. Ordinateur portable avec connexion internet.';

export const MODALITE_PEDAGOGIQUE_NIV08 = MODALITE_PEDAGOGIQUE_NIV06;

export const MODALITES_ACCES_NIV08 = MODALITES_ACCES_NIV04;

export const DELAI_ACCES_NIV08 = DELAI_ACCES_NIV04;

export const MODALITES_ACCES_NIV06 = MODALITES_ACCES_NIV04;

export const DELAI_ACCES_NIV06 = DELAI_ACCES_NIV04;

/** Formulation catalogue — un abonnement ChatGPT Plus ou Claude Pro suffit. */
export const PREREQUIS_MATERIEL_ABONNEMENT_CHATGPT_OU_CLAUDE =
  "Prérequis matériel : disposer d'un ordinateur portable avec connexion Internet et d'un abonnement actif à ChatGPT Plus ou Claude Pro (ou offre Team) — non inclus, à la charge de l'entreprise.";

export const PREREQUIS_NIV05 =
  'Ordinateur portable avec connexion internet et abonnement actif à ChatGPT Plus ou Claude Pro (ou offre Team) — non inclus, à la charge de l\'entreprise. Aisance avec les outils numériques courants. Avoir suivi le niveau 1 ou pratiquer déjà un outil d\'IA générative. Chaque participant apporte ses dossiers techniques, OS, CR et DCE réels, anonymisés.';

export const PREREQUIS_NIV11 =
  'Aisance avec les outils numériques courants. Avoir suivi le niveau 1 ou pratiquer déjà un outil d\'IA générative. Abonnement ChatGPT Plus ou Claude Pro (ou offre Team) actif sur le poste de chaque participant — non inclus, à la charge de l\'entreprise. Si Microsoft 365 est utilisé : connecteurs validés par l\'administrateur informatique avant la session. Chaque participant apporte des consultations et dossiers d\'opération réels, anonymisés si besoin.';

/** Prérequis assistants IA (lien initiation via URL interne). */
export const PREREQUIS_NIV09 =
  'Ordinateur portable avec connexion internet et abonnement actif à ChatGPT Plus ou Claude Pro (ou offre Team) — non inclus, à la charge de l\'entreprise. Savoir utiliser un ordinateur et naviguer sur internet. Utilisation courante de l\'IA (ChatGPT ou Claude).';

export const DELAI_ACCES_NIV09 = DELAI_ACCES_CATALOGUE_15_JOURS;

export const MODALITE_PEDAGOGIQUE_NIV09 =
  `Action de formation — Présentiel — ${SITE_INTER_LIEU_PREFIX}, intra : locaux de l’entreprise en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux. Groupe de ${libelleEffectifFormation(getFormationByCode('NIV-09')!)}. 70 % de pratique / 30 % de théorie sur les cas réels des participants.`;

export const MODALITES_ACCES_NIV09 = MODALITES_ACCES_CATALOGUE;

const METHODES_NIV09 = [
  'Avant la session : questionnaire de recueil des attentes pour adapter les ateliers pratiques.',
  'Pendant : apports courts, démonstrations en direct, ateliers sur les cas réels des participants.',
  'Plateforme de formation : accès individuel avant, pendant et 1 an après la session (supports, tutoriels, bibliothèque de skills BTP).',
] as const;

const EVALUATION_NIV09 = [
  'Questionnaire de recueil des attentes et de positionnement adressé avant la session ; positionnement initial en début de session.',
  'Validation des acquis sur les livrables produits en atelier (assistant, skills testés, grille d\'auto-évaluation).',
  'Questionnaire de satisfaction à chaud ; questionnaire à froid à 3 mois. Feuille d\'émargement ; attestation individuelle de fin de formation et certificat de réalisation.',
] as const;

export const PREREQUIS_NIV10 =
  'Aucun prérequis en programmation ; niveaux 1 et 2 suivis ou usage de Claude ou ChatGPT. Abonnement payant Claude Team ou ChatGPT Business, non inclus. Ordinateur récent (8 Go de RAM) avec droits administrateur, internet sans blocage, téléphone, email professionnel. Documents internes liés au projet fournis en amont, anonymisés le cas échéant.';

export const DELAI_ACCES_NIV10 = DELAI_ACCES_NIV09;

export const MODALITE_PEDAGOGIQUE_NIV10 = `Action de formation — ${siteModalitesPedagogiquesGlobales()} — 70 % pratique / 30 % apports méthodologiques — chaque participant travaille sur son outil métier BTP avec un cas pratique fil rouge.`;

export const METHODES_NIV10 = [
  siteModalitesPedagogiquesGlobales(),
  'Pédagogie active : exposés courts, démonstrations, ateliers guidés et production individuelle sur le projet de chaque participant.',
  'Supports pédagogiques remis selon convention (PDF, fiches méthode).',
  'Moyens techniques : ordinateur par participant, connexion internet, abonnement actif à ChatGPT ou Claude AI, à la charge du participant.',
] as const;

export const MODALITES_ACCES_NIV10 = MODALITES_ACCES_CATALOGUE;

const EVALUATION_NIV10 = [
  'Évaluation en amont : questionnaire d\'analyse du besoin et de positionnement, vérification des prérequis et des accès.',
  'Évaluation des acquis à travers le projet réalisé (cahier des charges, versions successives, export, recette) ; présentation de l\'application en fin de formation.',
  'Questionnaire de satisfaction à chaud ; enquête à froid à 3 mois. Feuille d\'émargement ; certificat de réalisation.',
] as const;

export const MODALITE_PEDAGOGIQUE_NIV05 =
  'Action de formation au sens de l\'art. L6313-1 du Code du travail — 100 % présentiel — alternance théorie courte / ateliers pratiques sur cas réels MOE — 70 % pratique / 30 % théorie';

export const MODALITES_ACCES_NIV05 = MODALITES_ACCES_CATALOGUE;

export const DELAI_ACCES_NIV05 = DELAI_ACCES_CATALOGUE_15_JOURS;

export const PREREQUIS_NIV12 =
  "Aisance avec les outils numériques courants — aucun prérequis IA. Abonnement ChatGPT Plus ou Claude Pro (ou offre Team) actif sur le poste de chaque participant — un des deux suffit ; non inclus, à la charge de l'entreprise. Chaque participant apporte des documents réels du cabinet (CCTP types, plans, DPGF, CR, notes de chantier), anonymisés si besoin.";

export const MODALITE_PEDAGOGIQUE_NIV12 =
  'Action de formation au sens de l\'art. L6313-1 du Code du travail — intra-entreprise — 100 % présentiel — ateliers sur les documents réels du cabinet — 70 % pratique / 30 % théorie';

export const EVALUATION_NIV12 = [
  'Évaluation en amont : questionnaire de positionnement et recueil des attentes.',
  'Auto-positionnement en début et en fin de session sur les objectifs.',
  'Évaluation des acquis sur les livrables produits (trame de CCTP, DPGF et comparatif, CR, planning, bibliothèque de réponses) — critères : quantités et prix contrôlés, références exactes et sourcées, aucune validation réglementaire confiée à l’IA.',
  'Satisfaction : questionnaire à chaud ; questionnaire à froid à 3 mois.',
  'Feuille d\'émargement signée ; attestation individuelle de fin de formation et certificat de réalisation.',
] as const;

export const MODALITE_PEDAGOGIQUE_NIV11 =
  'Action de formation au sens de l\'art. L6313-1 du Code du travail — intra-entreprise — 100 % présentiel — ateliers sur les consultations et opérations des participants — 70 % pratique / 30 % théorie';

export const EVALUATION_NIV11 = [
  'Évaluation en amont : questionnaire de positionnement et recueil des attentes ; auto-positionnement en début et en fin de session.',
  'Évaluation des acquis sur les livrables produits (grille et rapport d\'analyse des offres, CR de pilotage, assistant IA) — critères : références exactes et sourcées, distinction observation / hypothèse, aucune validation réglementaire ou contractuelle confiée à l\'IA. Remédiation : retour aux pièces d\'origine.',
  'Satisfaction : questionnaire à chaud ; questionnaire à froid à 3 mois. Feuille d\'émargement signée ; attestation individuelle et certificat de réalisation.',
] as const;

export const EVALUATION_NIV05 = [
  'Évaluation en amont : vérification des prérequis et recueil des attentes ; auto-positionnement en début et en fin de session sur les objectifs opérationnels.',
  'Évaluation des acquis : livrables (fiche DCE sourcée, CR MOE contrôlé, OS / courrier vérifié, tableau de réserves) — critères : références exactes, distinction observation / hypothèse / constat, aucune conformité réglementaire déclarée par l\'IA. Remédiation : reprise du contrôle sur pièces d\'origine.',
  'Satisfaction : questionnaire à chaud ; questionnaire à froid à 3 mois. Feuille d\'émargement signée par demi-journée ; attestation individuelle et certificat de réalisation.',
] as const;

export const EVALUATION_NIV03 = [
  'Questionnaire de positionnement avant la session ; recueil des attentes et auto-positionnement en début de session ; auto-positionnement de sortie.',
  'Évaluation des acquis : livrables par module (synthèse démarrage, CR + tableau d\'actions, ordre du jour / écarts, documents de réception contrôlés) — critères : extractions sourcées, actions traçables, aucune décision inventée. Remédiation : re-test du skill ou reprise du CR si le critère n\'est pas atteint.',
  'Satisfaction : questionnaire à chaud, distinct de l\'évaluation des acquis ; questionnaire à froid à 3 mois. Feuille d\'émargement ; attestation individuelle de fin de formation et certificat de réalisation.',
] as const;

export const EVALUATION_NIV02 = [
  'Évaluation en amont : vérification des prérequis et questionnaire de positionnement adressé avant la session ; auto-positionnement en début et en fin de session.',
  'Évaluation des acquis : livrables du fil rouge (tableau d\'exigences sourcé, tableau d\'écarts CCTP–DPGF, plan de mémoire + grille d\'audit, checklist chiffrage) — critères : références exactes, distinction faits / hypothèses, échantillon contrôlé dans les pièces d\'origine. Remédiation sur un sous-jeu de pièces si les références sont inexactes.',
  'Satisfaction : questionnaire à chaud ; questionnaire à froid à 3 mois. Feuille d\'émargement signée par demi-journée ; attestation individuelle et certificat de réalisation.',
] as const;

const EVALUATION_NIV01 = [
  'Positionnement initial : questionnaire adressé avant la session pour ajuster les cas (devis, CR, emails anonymisés) ; auto-positionnement en début et en fin de session sur chaque objectif.',
  'Évaluation des acquis (distincte de la satisfaction) : chaque module produit un livrable contrôlé selon des critères — exactitude, distinction faits / hypothèses, checklist de validation humaine. Remédiation guidée si le livrable est incomplet ; mise en situation finale courte.',
  'Satisfaction à chaud en fin de session, questionnaire à froid à 3 mois. Feuille d\'émargement signée ; attestation de fin de formation et certificat de réalisation.',
] as const;

function stripLabelPrefix(text: string, prefix: RegExp): string {
  return text.replace(prefix, '').trim();
}

/** Évite les termes interdits sur le bloc Informations pratiques (Qualiopi Ind. 1). */
function sanitizeInfosPratiquesText(text: string): string {
  return text
    .replace(/\ben ligne\b/gi, 'sur le site')
    .replace(/\bà distance\b/gi, 'sur site')
    .replace(/\bdistanciel\b/gi, 'présentiel')
    .replace(/\be-learning\b/gi, 'présentiel')
    .replace(/\bMon Compte Formation\b/gi, 'financement professionnel')
    .replace(/\bCPF\b/gi, 'financement professionnel');
}

function libelleDureeInfosPratiques(f: NonNullable<ReturnType<typeof getFormationByCode>>): string {
  if (f.code === 'NIV-10') {
    const creneaux = f.horaires?.replace(/^2 jours\s*[—–-]\s*/i, '').trim();
    return creneaux ? `14 heures — 2 jours (${creneaux})` : '14 heures — 2 jours';
  }
  let label =
    f.duree === '4 h'
      ? '4 heures'
      : f.duree === '14 h'
        ? '14 heures'
        : f.duree.replace(/\b(\d+) h\b/, '$1 heures');
  if (f.horaires) {
    const horaires = f.horaires
      .replace(/^matin\s*/i, '')
      .replace(/^\(/, '')
      .replace(/\)$/, '')
      .trim();
    label = label.replace(/\s*matin\s*(\([^)]*\))?/i, '').trim();
    return `${label} (${horaires})`;
  }
  // TODO(NIV-01|02|03|05) : compléter les créneaux horaires dans data/formations.ts (ex. 9h00 – 13h00)
  return label;
}

export function prerequisPourRef(ref: FormationCode): string {
  if (ref === 'NIV-01') return PREREQUIS_NIV01;
  if (ref === 'NIV-02') return PREREQUIS_NIV02;
  if (ref === 'NIV-03') return PREREQUIS_NIV03;
  if (ref === 'NIV-04') return PREREQUIS_NIV04;
  if (ref === 'NIV-05') return PREREQUIS_NIV05;
  if (ref === 'NIV-06') return PREREQUIS_NIV06;
  if (ref === 'NIV-07') return PREREQUIS_NIV07;
  if (ref === 'NIV-08') return PREREQUIS_NIV08;
  if (ref === 'NIV-09') return PREREQUIS_NIV09;
  if (ref === 'NIV-10') return PREREQUIS_NIV10;
  if (ref === 'NIV-11') return PREREQUIS_NIV11;
  if (ref === 'NIV-12') return PREREQUIS_NIV12;
  if (ref === 'NIV-13') return PREREQUIS_NIV13;
  if (ref === 'NIV-14') return PREREQUIS_NIV14;
  return PREREQUIS_NIVEAU_2.join(' ');
}

function tarifPourRef(ref: FormationCode): string {
  const grilleInter4h = `${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV02_HT)} — grille catalogue pour une session niveau 2 · avancé 7 h (prise en charge sur demande)`;
  const formation = getFormationByCode(ref);
  const entry = formation ? getFormationCatalogueByRef(ref) : undefined;
  if (formation?.tarifParticipantHt && entry) {
    const effectif = entry.effectif.toLowerCase();
    const base = `${libelleTarifParticipantCatalogue(formation.tarifParticipantHt)} (${effectif}). ${MENTIONS_TVA_INTRA_COURTE}`;
    if (ref === 'NIV-10') {
      return `${base} Minimum de facturation par session : ${formatNumberFr(NIV10_TARIF_MINIMUM_SESSION_HT)} € HT (${formatNumberFr(NIV10_TARIF_PARTICIPANT_HT)} € HT × 5 participants).`;
    }
    return base;
  }
  if (formation && isFormationSurDevis(formation)) {
    return `Sur devis. ${MENTIONS_TVA_INTRA_COURTE}`;
  }
  if (formation?.tarifParcoursAppMetier) {
    return `Sur devis. ${MENTIONS_TVA_INTRA_COURTE}`;
  }
  if (!formation || !entry) {
    throw new Error(`[getInfosPratiquesForCatalogue] Référence inconnue : ${ref}`);
  }
  const tarifHt = tarifHtDepuisBadgeCatalogue(
    entry.level === 'DÉBUTANT' ? 'DÉBUTANT' : 'AVANCÉ',
  );
  return `${libelleTarifParticipantCatalogue(tarifHt)} (${entry.effectif.toLowerCase()}). ${MENTIONS_TVA_INTRA_COURTE}`;
}

export function getInfosPratiquesForCatalogue(ref: string): InfosPratiquesFormation {
  const formation = getFormationByCode(ref);
  const entry = getFormationCatalogueByRef(ref);
  if (!formation || !entry) {
    throw new Error(`[getInfosPratiquesForCatalogue] Référence catalogue inconnue : ${ref}`);
  }
  const code = formation.code as FormationCode;
  const contenu = PROGRAMME_CONTENU_CATALOGUE[code];
  if (!contenu?.length) {
    throw new Error(`[getInfosPratiquesForCatalogue] Contenu programme manquant pour ${ref}`);
  }

  return assertInfosPratiquesCompletes({
    formationTitle: entry.title,
    programmeRef: entry.ref,
    programmeVersion: formation.programmeVersion,
    prerequis: prerequisPourRef(code),
    objectifs: [...entry.objectifs],
    contenu: [...contenu],
    programmePdfUrl: formation.pdfProgramme,
    duree: libelleDureeInfosPratiques(formation),
    modalitesAcces: withQuestionnairePositionnementMention(
      sanitizeInfosPratiquesText(
        code === 'NIV-11' || code === 'NIV-12'
          ? MODALITES_ACCES_NIV05
          : code === 'NIV-13' || code === 'NIV-14'
            ? MODALITES_ACCES_NIV10
          : code === 'NIV-01' || code === 'NIV-03'
          ? MODALITES_ACCES_NIV01
          : code === 'NIV-02'
            ? MODALITES_ACCES_NIV02
            : code === 'NIV-04'
              ? MODALITES_ACCES_NIV04
              : code === 'NIV-06'
                ? MODALITES_ACCES_NIV06
                : code === 'NIV-07'
                  ? MODALITES_ACCES_NIV07
                  : code === 'NIV-08'
                    ? MODALITES_ACCES_NIV08
                    : code === 'NIV-09'
                      ? MODALITES_ACCES_NIV09
                      : code === 'NIV-10'
                        ? MODALITES_ACCES_NIV10
                        : code === 'NIV-05'
                          ? MODALITES_ACCES_NIV05
                          : stripLabelPrefix(QUALIOPI_MODALITES_ACCES_EXACT, /^Modalités d'accès\s*:\s*/i)
      )
    ),
    delaiAcces: sanitizeInfosPratiquesText(
      code === 'NIV-11' || code === 'NIV-12'
        ? DELAI_ACCES_NIV05
        : code === 'NIV-01' || code === 'NIV-02' || code === 'NIV-03' || code === 'NIV-04' || code === 'NIV-05' || code === 'NIV-06' || code === 'NIV-07' || code === 'NIV-08' || code === 'NIV-09' || code === 'NIV-10' || code === 'NIV-13' || code === 'NIV-14'
        ? code === 'NIV-02'
          ? DELAI_ACCES_NIV02
          : code === 'NIV-03'
            ? DELAI_ACCES_NIV03
            : code === 'NIV-04'
              ? DELAI_ACCES_NIV04
              : code === 'NIV-06'
                ? DELAI_ACCES_NIV06
                : code === 'NIV-07'
                  ? DELAI_ACCES_NIV07
                  : code === 'NIV-08'
                    ? DELAI_ACCES_NIV08
                    : code === 'NIV-09'
                      ? DELAI_ACCES_NIV09
                      : code === 'NIV-10'
                        ? DELAI_ACCES_NIV10
                      : code === 'NIV-13' || code === 'NIV-14'
                        ? DELAI_ACCES_NIV10
              : code === 'NIV-05'
                ? DELAI_ACCES_NIV05
                : DELAI_ACCES_NIV01
        : stripLabelPrefix(QUALIOPI_DELAI_ACCES_EXACT, /^Délai d'accès\s*:\s*/i)
    ),
    tarif: tarifPourRef(code),
    methodes:
      code === 'NIV-10'
        ? [
            siteModalitesPedagogiquesGlobales(),
            'Pédagogie active : exposés courts, démonstrations, ateliers guidés et cas pratiques sur documents BTP anonymisés — 70 % pratique / 30 % apports méthodologiques.',
            'Supports remis selon convention (PDF, trames, prompts, fiches méthode).',
            'Moyens techniques : un ordinateur par participant, connexion internet, comptes IA selon les prérequis (Claude Team ou ChatGPT Business).',
          ]
        : code === 'NIV-13' || code === 'NIV-14'
        ? [...METHODES_NIV10]
        : code === 'NIV-09'
          ? [...METHODES_NIV09]
          : code === 'NIV-02'
            ? [...METHODES_NIV02]
            : code === 'NIV-01'
              ? [...QUALIOPI_METHODES_STANDARD]
              : [
                  ...QUALIOPI_METHODES_STANDARD.slice(0, 3),
                  'Moyens techniques : ordinateur par participant, connexion internet, abonnement payant à l’outil utilisé, à la charge de l’entreprise.',
                ],
    modalitesEvaluation:
      code === 'NIV-12'
        ? [...EVALUATION_NIV12]
        : code === 'NIV-11'
        ? [...EVALUATION_NIV11]
        : code === 'NIV-01'
        ? [...EVALUATION_NIV01]
        : code === 'NIV-13'
        ? [...EVALUATION_NIV13]
        : code === 'NIV-14'
        ? [...EVALUATION_NIV14]
        : code === 'NIV-02'
          ? [...EVALUATION_NIV02]
          : code === 'NIV-03'
            ? [...EVALUATION_NIV03]
            : code === 'NIV-04'
              ? [...EVALUATION_NIV04]
              : code === 'NIV-06'
                ? [...EVALUATION_NIV06]
                : code === 'NIV-07'
                  ? [...EVALUATION_NIV07]
                  : code === 'NIV-08'
                    ? [...EVALUATION_NIV08]
                    : code === 'NIV-09'
                      ? [...EVALUATION_NIV09]
                      : code === 'NIV-10'
                        ? [...EVALUATION_NIV10]
              : code === 'NIV-05'
                ? [...EVALUATION_NIV05]
                : [...QUALIOPI_EVALUATION_STANDARD],
    modalitePedagogique:
      code === 'NIV-12'
        ? MODALITE_PEDAGOGIQUE_NIV12
        : code === 'NIV-11'
        ? MODALITE_PEDAGOGIQUE_NIV11
        : code === 'NIV-02'
        ? MODALITE_PEDAGOGIQUE_NIV02
        : code === 'NIV-03'
          ? MODALITE_PEDAGOGIQUE_NIV03
          : code === 'NIV-13' || code === 'NIV-14'
            ? MODALITE_PEDAGOGIQUE_NIV10
          : code === 'NIV-04'
            ? MODALITE_PEDAGOGIQUE_NIV04
            : code === 'NIV-06'
              ? MODALITE_PEDAGOGIQUE_NIV06
              : code === 'NIV-07'
                ? MODALITE_PEDAGOGIQUE_NIV07
                : code === 'NIV-08'
                  ? MODALITE_PEDAGOGIQUE_NIV08
                  : code === 'NIV-09'
                    ? MODALITE_PEDAGOGIQUE_NIV09
                    : code === 'NIV-10'
                      ? MODALITE_PEDAGOGIQUE_NIV10
            : code === 'NIV-05'
              ? MODALITE_PEDAGOGIQUE_NIV05
              : MODALITE_PEDAGOGIQUE_CATALOGUE,
    accessibiliteHandicap: INFOS_PRATIQUES_HANDICAP_ENCART,
    dateMaj: formation.programmeUpdatedAt,
    ...(code === 'NIV-10' ? { reglement: SITE_PAYMENT_COPY.acompteSolde } : {}),
  });
}

/**
 * Résumé outils / abonnements à afficher avant le premier CTA « Demander un devis ».
 * Source : prérequis confirmés des programmes — ne pas inventer de formule payante.
 */
export function getFormationOutilsAbonnementsAvantDevis(ref: string): string {
  switch (ref) {
    case 'NIV-13':
      return 'Outils : ordinateur, compte Make, abonnement payant à Claude ou à ChatGPT (Claude Code ou Codex selon le prototype) — non inclus dans le tarif, accès vérifiés avant la session. Atelier sur données anonymisées ou fictives ; validation humaine avant tout envoi ou engagement.';
    case 'NIV-14':
      return 'Outils : ordinateur, messagerie professionnelle, compte Make actif (modules utilisés en session) — non inclus dans le tarif. Atelier sur données anonymisées ; validation humaine avant tout envoi ou mise à jour automatisée.';
    case 'NIV-01':
      return 'Outils : ordinateur et smartphone. Versions gratuites de ChatGPT ou Claude suffisantes. Aucun abonnement payant requis ni inclus dans le tarif.';
    case 'NIV-02':
      return 'Outils : abonnement professionnel à l’outil utilisé (Claude AI Pro avec Cowork selon le programme) — non inclus dans le tarif, à la charge de l’entreprise.';
    case 'NIV-03':
      return `Outils : ordinateur portable et connexion Internet. ${LICENCE_IA_NIV03}`;
    case 'NIV-04':
      return 'Outils : abonnement Claude Pro actif (environ 18 € HT / mois, à la charge de l’entreprise) avec l’option « Exécution de code » — non inclus dans le tarif.';
    case 'NIV-05':
      return 'Outils : abonnement ChatGPT Plus ou Claude Pro (ou offre Team) actif sur le poste de chaque participant — un des deux suffit ; non inclus dans le tarif, à la charge de l’entreprise.';
    case 'NIV-06':
    case 'NIV-07':
    case 'NIV-08':
      return 'Outils : ordinateur portable avec connexion internet. Aucun abonnement IA payant obligatoire indiqué au programme — les éventuels abonnements restent hors tarif.';
    case 'NIV-09':
      return 'Outils : abonnement ChatGPT Plus ou Claude Pro (ou offre Team) actif sur le poste de chaque participant — un des deux suffit ; non inclus dans le tarif, à la charge de l’entreprise.';
    case 'NIV-11':
    case 'NIV-12':
      return 'Outils : abonnement ChatGPT Plus ou Claude Pro (ou offre Team) actif sur le poste de chaque participant — un des deux suffit ; non inclus dans le tarif, à la charge de l’entreprise.';
    case 'NIV-10':
      return 'Moyens techniques : ordinateur par participant, connexion internet, abonnement payant Claude Team ou ChatGPT Business — un seul des deux suffit, non inclus dans le tarif.';
    default:
      return 'Les éventuels abonnements payants aux outils d’intelligence artificielle ne sont pas inclus dans le tarif, sauf mention contraire dans le devis.';
  }
}

