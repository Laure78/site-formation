/**
 * Données « Informations pratiques » — parcours catalogue (Indicateur 1 Qualiopi).
 * Source : `data/formations.ts`, `config/qualiopi.ts`, programmes des fiches catalogue.
 */

import { formatPrixHt, getFormationByCode, isFormationSurDevis, libelleEffectifFormation, type FormationCode } from '@/data/formations';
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
/** Modalité pédagogique fixe — toutes les actions catalogue OFC. */
export const MODALITE_PEDAGOGIQUE_CATALOGUE =
  'Présentiel — Île-de-France uniquement (intra-entreprise (dans vos locaux) ou inter)' as const;

/** Encart accessibilité handicap — texte réglementaire affiché dans le composant. */
export const INFOS_PRATIQUES_HANDICAP_ENCART =
  `Chaque besoin d'aménagement est étudié au cas par cas. Laure Olivié, référente handicap, étudie avec vous les adaptations possibles (matériel, rythme, supports, accès aux locaux) avant l'entrée en formation. Aucune solution n'est garantie avant cette étude. Contact : ${CONTACT.phoneDisplay} — ${CONTACT.email}`;

/** Grandes parties du programme — titres modules (fiches catalogue). */
export const PROGRAMME_CONTENU_CATALOGUE: Record<FormationCode, readonly string[]> = {
  'NIV-01': [
    'MODULE 1 — Comprendre l’IA : littératie, outils et bonnes pratiques (60 min)',
    'MODULE 2 — Devis et chiffrage (60 min)',
    'MODULE 3 — Documents de chantier (60 min)',
    'MODULE 4 — Communication professionnelle (60 min)',
  ],
  'NIV-02': [
    'Accueil, cadrage et positionnement (15 min)',
    'Module 1 — Préparer l’analyse du DCE (1 h 15)',
    'Module 2 — Analyser et croiser les pièces (1 h 45)',
    'Module 3 — Préparer le chiffrage (1 h 30)',
    'Module 4 — Structurer le mémoire technique (2 h)',
    'Clôture — Bilan, plan d’action et évaluation (15 min)',
  ],
  'NIV-03': [
    'Accueil, cadrage et positionnement (15 min)',
    'Module 1 — Installation et démarrage de chantier (1 h 40)',
    'Module 2 — Sécurité de chantier (1 h)',
    'Module 3 — Gestion de chantier au quotidien (2 h)',
    'Module 4 — Administratif jusqu’à la réception (1 h 50)',
    'Clôture — Bilan, plan d’action et évaluation (15 min)',
  ],
  'NIV-04': [
    'Accueil, cadrage et positionnement (15 min)',
    "Module 1 — Projets et skills : structurer Claude pour l'entreprise (1 h 40)",
    'Module 2 — Cowork : déléguer la production documentaire (1 h 35)',
    'Module 3 — Connecteurs : relier Claude à ses outils (1 h 30)',
    'Module 4 — Claude Code : automatiser ses tâches (1 h 45)',
    'Clôture — Bilan, plan d’action et évaluation (15 min)',
  ],
  'NIV-05': [
    'Module 1 — IA et maîtrise d’œuvre (30 min)',
    'Module 2 — CCTP et DPGF (55 min)',
    'Module 3 — Analyse DCE et comparaison des offres (45 min)',
    'Module 4 — Comptes rendus et plannings de chantier (50 min)',
    'Module 5 — Ordres de service, réserves et réception (60 min)',
  ],
  'NIV-12': [
    'Séquence 1 — Cadrage, confidentialité et prise en main (15 min)',
    'Séquence 2 — Un projet IA par client ou par opération (25 min)',
    'Séquence 3 — CCTP, descriptif et sécurité incendie (40 min)',
    'Séquence 4 — Métré, DPGF et analyse des offres (40 min)',
    'Séquence 5 — CR de chantier et rapport quotidien (35 min)',
    'Séquence 6 — Planning de chantier court (30 min)',
    'Séquence 7 — Emails récurrents (30 min)',
    'Clôture — Bilan, plan d’action et évaluation (15 min)',
  ],
  'NIV-11': [
    'Module 1 — Confidentialité des données, risques de l’IA et charte de bonnes pratiques (45 min)',
    'Module 2 — ChatGPT ou Claude : choisir et prendre en main son outil (30 min)',
    'Module 3 — Analyse des consultations : MOE, entreprises, contrôleur technique, CSPS (1 h 25)',
    'Module 4 — Piloter les intervenants : l’AMO chef d’orchestre (1 h 10)',
    'Clôture — Bilan, plan d’action et évaluation (10 min)',
  ],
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
  'NIV-09': [
    'Module 1 — Panorama outils, cadre d’usage et confidentialité (60 min de formation effective)',
    'Module 2 — Concevoir un assistant sur vos modèles (60 min de formation effective)',
    'Module 3 — Skills et cas pratique BTP prioritaire (60 min de formation effective)',
    'Module 4 — Déploiement, évaluation des acquis et plan d’action (60 min de formation effective)',
  ],
  'NIV-13': [
    'Jour 1 — Module 1 — Choisir le processus (1 h 30)',
    'Jour 1 — Module 2 — Rédiger la fiche de mission (1 h 30)',
    'Jour 1 — Module 3 — Construire le prototype (2 h)',
    'Jour 1 — Module 4 — Encadrer les actions de l’agent (2 h)',
    'Jour 2 — Module 5 — Tester cinq situations (1 h 30)',
    'Jour 2 — Module 6 — Corriger et rejouer (1 h 30)',
    'Jour 2 — Module 7 — Organiser la supervision (2 h)',
    'Jour 2 — Module 8 — Mesurer et présenter le prototype (2 h)',
  ],
  'NIV-14': [
    'Jour 1 — Module 1 — Choisir une tâche répétitive (1 h 30)',
    'Jour 1 — Module 2 — Préparer les données et les accès (1 h 30)',
    'Jour 1 — Module 3 — Relier deux outils avec Make (2 h)',
    'Jour 1 — Module 4 — Ajouter une étape IA et une validation (2 h)',
    'Jour 2 — Module 5 — Monter son scénario BTP (2 h 30)',
    'Jour 2 — Module 6 — Tester cinq situations (2 h)',
    'Jour 2 — Module 7 — Documenter et transmettre (1 h 30)',
    'Jour 2 — Module 8 — Évaluer et préparer le pilote (1 h)',
  ],
  'NIV-10': [
    'Jour 1 — Accueil, cadrage et positionnement (15 min)',
    'Jour 1 — Module 1 — Cadrer et préparer son projet (1 h 15)',
    'Jour 1 — Module 2 — Structurer son projet et guider l’IA (1 h 30)',
    'Jour 1 — Module 3 — Construire une première version (2 h 15)',
    'Jour 1 — Module 4 — Tester, corriger et pérenniser (1 h 30)',
    'Jour 1 — Clôture — Bilan, plan d’action et évaluation (15 min)',
    'Jour 2 — Diagnostiquer et prioriser les améliorations',
    'Jour 2 — Améliorer et enrichir le module',
    'Jour 2 — Relier plusieurs modules',
    'Jour 2 — Préparer validations, exports et accès',
  ],
};

const PREREQUIS_NIV01 =
  'Savoir utiliser un ordinateur et un smartphone. Bonne maîtrise du français écrit et oral. La formation de niveau débutant ne nécessite aucune pratique préalable de l’IA ni abonnement payant : les versions gratuites suffisent. Un compte payant (Claude Pro, ChatGPT Plus) est seulement recommandé pour aller plus loin ensuite — non inclus dans le tarif.';

export const PREREQUIS_NIV13 =
  'Public : dirigeants, conducteurs de travaux, chargés d’affaires et fonctions support des PME du BTP. Savoir utiliser ChatGPT ou Claude et avoir déjà construit ou testé une automatisation simple. Apporter un ordinateur, un processus décrit et quelques exemples anonymisés ou fictifs. Outils : Make pour relier les outils ; Claude Code ou Codex selon le prototype — accès et licences vérifiés avant la session, non inclus dans le tarif.';

export const PREREQUIS_NIV14 =
  'Public : dirigeants, conducteurs de travaux, chargés d’affaires et fonctions support des PME du BTP. Savoir utiliser ChatGPT ou Claude et identifier clairement une tâche répétitive à automatiser. Apporter un ordinateur, une description de processus et des exemples anonymisés ou fictifs si les outils d’entreprise ne sont pas accessibles. Outils : compte Make actif (modules utilisés en session) — accès vérifiés avant la session, non inclus dans le tarif.';

const MODALITES_ACCES_NIV01 =
  `Inscription sur demande auprès d'OFC (${CONTACT.email} — ${CONTACT.phoneDisplay}) : analyse du besoin → acceptation du devis → signature de la convention de formation → demande de prise en charge OPCO → convocation. Un questionnaire de positionnement est adressé à chaque participant avant la session.`;

const DELAI_ACCES_NIV01 =
  "Inscription jusqu'à 15 jours calendaires avant le démarrage, sous réserve des disponibilités de la formatrice et du client. Ce délai correspond au minimum exigé par les OPCO pour l'instruction d'une demande de prise en charge. Le délai exact est confirmé lors de la demande de formation.";

export const MODALITE_PEDAGOGIQUE_NIV02 =
  'Action de formation — intra-entreprise — 100 % présentiel — 75 % pratique / 25 % théorie';

export const PREREQUIS_NIV02 =
  "Formation de niveau 2 : bases d'une IA générative acquises, ou avoir suivi la session « Les bases de l’IA pour les professionnels du BTP » (niveau 1). Connaître le fonctionnement général d'un appel d'offres. Abonnement professionnel à l'outil utilisé pendant la session (Claude AI Pro avec Cowork installé selon le programme) — non inclus dans le tarif. En intra-entreprise : dossier fil rouge sélectionné avec l'entreprise (DCE représentatif, ancien devis, trame de mémoire technique si disponible), documents anonymisés.";

export const MODALITES_ACCES_NIV02 =
  `Inscription sur demande auprès d'OFC (${CONTACT.email} — ${CONTACT.phoneDisplay}) : entretien d'analyse du besoin et vérification des prérequis → devis et programme personnalisé → convention de formation signée → demande de prise en charge OPCO → convocation des participants. Un questionnaire de positionnement est adressé à chaque participant avant la session.`;

export const DELAI_ACCES_NIV02 =
  "Inscription jusqu'à 15 jours calendaires avant le démarrage, sous réserve des disponibilités de la formatrice et du client. Ce délai correspond au minimum exigé par les OPCO pour l'instruction d'une demande de prise en charge. Le délai exact est confirmé lors de la demande de formation.";

export const PREREQUIS_NIV03 =
  "Savoir utiliser un ordinateur. Bonne maîtrise du français écrit. Avoir suivi le Niveau 1 ou pratiquer déjà un outil d'IA générative. Compte Claude Pro recommandé.";

export const MODALITE_PEDAGOGIQUE_NIV03 =
  'Action de formation — Présentiel — 70 % pratique / 30 % théorie';

export const DELAI_ACCES_NIV03 =
  "Inscription jusqu'à 15 jours calendaires avant le démarrage, sous réserve des disponibilités de la formatrice et du client. Ce délai correspond au minimum exigé par les OPCO pour l'instruction d'une demande de prise en charge. Le délai exact est confirmé lors de la demande de formation.";

export const PREREQUIS_NIV04 =
  "Formation de niveau avancé : utilisation régulière de Claude déjà acquise. Abonnement Claude Pro actif (environ 18 € HT / mois, à la charge de l'entreprise) avec l'option « Exécution de code » activée. Chaque participant apporte ses propres pièces de chantier (CCTP, CCAP, modèles, dossiers).";

export const MODALITE_PEDAGOGIQUE_NIV04 =
  'Action de formation au sens de l\'art. L6313-1 du Code du travail — 100 % présentiel — intra ou inter — 70 % pratique / 30 % théorie';

export const MODALITES_ACCES_NIV04 =
  `Inscription sur demande auprès d'OFC (${CONTACT.email} — ${CONTACT.phoneDisplay}) : entretien d'analyse du besoin et vérification des prérequis → devis et programme personnalisé → convention de formation signée → demande de prise en charge OPCO → convocation des participants. Un recueil des attentes est adressé à chaque participant avant la session.`;

export const DELAI_ACCES_NIV04 =
  "Inscription jusqu'à 15 jours calendaires avant le démarrage, sous réserve des disponibilités de la formatrice et du client. Ce délai correspond au minimum exigé par les OPCO pour l'instruction d'une demande de prise en charge. Le délai exact est confirmé lors de la demande de formation.";

export const EVALUATION_NIV04 = [
  'Évaluation en amont : vérification des prérequis, recueil des attentes et auto-positionnement en début de session.',
  'Évaluation des acquis : livrables (Projet chantier, skills testés + journal, dossier Cowork avec jalons, matrice connecteurs) — critères : instructions claires, sorties contrôlées sur sources, validation humaine tracée, alternative documentée si fonction indisponible.',
  'Remédiation : reprise de la configuration Projet / skill lorsque le critère n’est pas atteint.',
  'Auto-positionnement de sortie sur les objectifs opérationnels.',
  'Satisfaction : questionnaire à chaud ; questionnaire à froid à J+30 — distincte de l’évaluation des acquis.',
  'Feuille d\'émargement signée par demi-journée ; attestation individuelle de fin de formation et certificat de réalisation.',
] as const;

/** Évaluations parcours applications métier — distinctes de NIV-04 (Claude). */
export const EVALUATION_NIV06 = [
  'Évaluation en amont : vérification des prérequis, recueil des attentes et identification du problème métier à traiter.',
  'Évaluation des acquis : mise en situation continue — cadrage du besoin, cahier des charges, conception d’interface et prototype fonctionnel, avec validation individuelle par la formatrice.',
  'Auto-positionnement de sortie permettant de mesurer la progression sur chacun des objectifs.',
  'Évaluation de la satisfaction : questionnaire à chaud en fin de session, suivi d’un questionnaire à froid à J+30.',
  'Feuille d’émargement signée par demi-journée ; attestation individuelle de fin de formation et certificat de réalisation.',
] as const;

export const EVALUATION_NIV07 = [
  'Évaluation en amont : vérification des prérequis (prototype / cahier des charges) et recueil des attentes.',
  'Évaluation des acquis : mise en situation continue — structuration des données métier, utilisateurs et rôles, workflow, connexion de services, tests et validation du fonctionnement, avec feedback de la formatrice.',
  'Auto-positionnement de sortie permettant de mesurer la progression sur chacun des objectifs.',
  'Évaluation de la satisfaction : questionnaire à chaud en fin de session, suivi d’un questionnaire à froid à J+30.',
  'Feuille d’émargement signée par demi-journée ; attestation individuelle de fin de formation et certificat de réalisation.',
] as const;

export const EVALUATION_NIV08 = [
  'Évaluation en amont : vérification des prérequis (application connectée / autonomie technique) et recueil des attentes.',
  'Évaluation des acquis : mise en situation continue — intégration de briques IA, workflows avec contrôle humain, automatisations, sécurisation et préparation au déploiement, avec validation individuelle par la formatrice.',
  'Auto-positionnement de sortie permettant de mesurer la progression sur chacun des objectifs.',
  'Évaluation de la satisfaction : questionnaire à chaud en fin de session, suivi d’un questionnaire à froid à J+30.',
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

export const PREREQUIS_NIV05 = `${PREREQUIS_MATERIEL_ABONNEMENT_CHATGPT_OU_CLAUDE} Aisance avec les outils numériques courants — aucun prérequis IA. Chaque participant apporte ses dossiers techniques, OS, CR et DCE réels.`;

export const PREREQUIS_NIV11 =
  "Aisance avec les outils numériques courants — aucun prérequis IA. Abonnement ChatGPT Plus ou Claude Pro (ou offre Team) actif sur le poste de chaque participant — un des deux suffit ; non inclus, à la charge de l'entreprise. Si Microsoft 365 est utilisé : connecteurs (Outlook, SharePoint / OneDrive, Teams) validés par l'administrateur informatique avant la session. Chaque participant apporte des consultations et dossiers d'opération réels, anonymisés si besoin.";

/** Prérequis NIV-09 — assistants IA (lien initiation via URL interne). */
export const PREREQUIS_NIV09 = `${PREREQUIS_MATERIEL_ABONNEMENT_CHATGPT_OU_CLAUDE} Savoir utiliser un ordinateur et naviguer sur internet. Utilisation courante de l’IA (ChatGPT ou Claude).`;

export const DELAI_ACCES_NIV09 =
  'Inscription via laureolivie.fr/contact jusqu’à 7 jours avant la session, sous réserve de places disponibles.';

export const MODALITE_PEDAGOGIQUE_NIV09 =
  `Action de formation — Présentiel — ${SITE_INTER_LIEU_PREFIX}, intra : locaux de l’entreprise en Île-de-France. Groupe de ${libelleEffectifFormation(getFormationByCode('NIV-09')!)}. 70 % de pratique / 30 % de théorie sur les cas réels des participants.`;

export const MODALITES_ACCES_NIV09 =
  `Inscription sur demande via ${CONTACT.email} ou laureolivie.fr/contact : analyse du besoin, convention de formation, convocation. Questionnaire de recueil des attentes adressé avant la session pour adapter les ateliers.`;

const METHODES_NIV09 = [
  'Avant la session : questionnaire de recueil des attentes pour adapter les ateliers pratiques.',
  'Pendant : apports courts, démonstrations en direct, ateliers sur les cas réels des participants.',
  'Plateforme de formation : accès individuel avant, pendant et 1 an après la session (supports, tutoriels, bibliothèque de skills BTP).',
] as const;

const EVALUATION_NIV09 = [
  'Positionnement initial en début de session',
  'Validation des acquis sur les livrables produits en atelier',
  'Questionnaire de satisfaction à chaud',
  'Feuille d’émargement et attestation individuelle de fin de formation',
] as const;

export const PREREQUIS_NIV10 =
  'Aucun prérequis en programmation. Une première utilisation de ChatGPT ou Claude est recommandée. Savoir utiliser un ordinateur et naviguer sur Internet ; adresse email ; pouvoir installer des applications ; abonnement actif à ChatGPT ou Claude AI — non inclus dans le prix de la formation. Accès vérifiés avant la session.';

export const DELAI_ACCES_NIV10 = DELAI_ACCES_NIV09;

export const MODALITE_PEDAGOGIQUE_NIV10 =
  'Action de formation — présentiel en Île-de-France uniquement (inter-entreprises ou intra) — 70 % pratique / 30 % apports méthodologiques — chaque participant travaille sur son outil métier BTP avec un cas pratique fil rouge.';

export const METHODES_NIV10 = [
  'Présentiel en Île-de-France uniquement (inter-entreprises ou intra dans vos locaux)',
  'Pédagogie active : exposés courts, démonstrations, ateliers guidés et production individuelle sur le projet de chaque participant.',
  'Supports pédagogiques remis selon convention (PDF, fiches méthode).',
  'Moyens techniques : ordinateur par participant, connexion internet, abonnement actif à ChatGPT ou Claude AI, à la charge du participant.',
] as const;

export const MODALITES_ACCES_NIV10 =
  `Inscription sur demande auprès d'OFC (${CONTACT.email} — ${CONTACT.phoneDisplay}) : questionnaire d’analyse du besoin et de positionnement → devis ou inscription inter → convention de formation → demande de prise en charge OPCO selon éligibilité → convocation.`;

const EVALUATION_NIV10 = [
  'Évaluation en amont : questionnaire d’analyse du besoin et de positionnement.',
  'Évaluation des acquis : à travers le projet réalisé par le participant (cadrage, première version, tests et corrections).',
  'En fin de formation : présentation de la production, évaluation des acquis, questionnaire de satisfaction.',
  'Enquête à froid à 3 mois.',
  'Feuille d’émargement ; certificat de réalisation.',
] as const;

export const MODALITE_PEDAGOGIQUE_NIV05 =
  'Action de formation au sens de l\'art. L6313-1 du Code du travail — 100 % présentiel — alternance théorie courte / ateliers pratiques sur cas réels MOE — 70 % pratique / 30 % théorie';

export const MODALITES_ACCES_NIV05 =
  `Inscription sur demande auprès d'OFC (${CONTACT.email} — ${CONTACT.phoneDisplay}) : entretien d'analyse du besoin et vérification des prérequis → devis et programme personnalisé → convention de formation signée → demande de prise en charge OPCO → convocation des participants. Un recueil des attentes est adressé à chaque participant avant la session.`;

export const DELAI_ACCES_NIV05 =
  "Inscription jusqu'à 15 jours calendaires avant le démarrage, sous réserve des disponibilités de la formatrice et du client. Ce délai correspond au minimum exigé par les OPCO pour l'instruction d'une demande de prise en charge. Le délai exact est confirmé lors de la demande de formation.";

export const PREREQUIS_NIV12 =
  "Aisance avec les outils numériques courants — aucun prérequis IA. Abonnement ChatGPT Plus ou Claude Pro (ou offre Team) actif sur le poste de chaque participant — un des deux suffit ; non inclus, à la charge de l'entreprise. Chaque participant apporte des documents réels du cabinet (CCTP types, plans, DPGF, CR, notes de chantier), anonymisés si besoin.";

export const MODALITE_PEDAGOGIQUE_NIV12 =
  'Action de formation au sens de l\'art. L6313-1 du Code du travail — intra-entreprise — 100 % présentiel — ateliers sur les documents réels du cabinet — 70 % pratique / 30 % théorie';

export const EVALUATION_NIV12 = [
  'Évaluation en amont : questionnaire de positionnement et recueil des attentes.',
  'Auto-positionnement en début et en fin de session sur les objectifs.',
  'Évaluation des acquis sur les livrables produits (trame de CCTP, DPGF et comparatif, CR, planning, bibliothèque de réponses) — critères : quantités et prix contrôlés, références exactes et sourcées, aucune validation réglementaire confiée à l’IA.',
  'Satisfaction : questionnaire à chaud ; questionnaire à froid à J+30.',
  'Feuille d\'émargement signée ; attestation individuelle de fin de formation et certificat de réalisation.',
] as const;

export const MODALITE_PEDAGOGIQUE_NIV11 =
  'Action de formation au sens de l\'art. L6313-1 du Code du travail — intra-entreprise — 100 % présentiel — ateliers sur les consultations et opérations des participants — 70 % pratique / 30 % théorie';

export const EVALUATION_NIV11 = [
  'Évaluation en amont : questionnaire de positionnement et recueil des attentes.',
  'Auto-positionnement en début et en fin de session sur les objectifs.',
  'Évaluation des acquis sur les livrables produits (grille et rapport d’analyse des offres, CR de pilotage, assistant IA) — critères : références exactes et sourcées, distinction observation / hypothèse, aucune validation réglementaire ou contractuelle confiée à l’IA.',
  'Remédiation : retour aux pièces d’origine lorsque les références sont inexactes.',
  'Satisfaction : questionnaire à chaud ; questionnaire à froid à J+30.',
  'Feuille d\'émargement signée ; attestation individuelle de fin de formation et certificat de réalisation.',
] as const;

export const EVALUATION_NIV05 = [
  'Évaluation en amont : vérification des prérequis et recueil des attentes pour ajuster les dossiers apportés (anonymisés).',
  'Auto-positionnement en début et en fin de session sur les objectifs opérationnels.',
  'Évaluation des acquis : livrables (fiche DCE sourcée, CR MOE contrôlé, OS/courrier vérifié, tableau de réserves) — critères : références exactes, distinction observation / hypothèse / constat, aucune conformité réglementaire déclarée par l’IA.',
  'Remédiation : reprise du contrôle sur pièces d’origine lorsque les références sont inexactes.',
  'Satisfaction : questionnaire à chaud ; questionnaire à froid à J+30 — distincte de l’évaluation des acquis.',
  'Feuille d\'émargement signée par demi-journée ; attestation individuelle de fin de formation et certificat de réalisation.',
] as const;

export const EVALUATION_NIV03 = [
  'Recueil des attentes et auto-positionnement en début de session ; auto-positionnement de sortie.',
  'Évaluation des acquis : livrables par module (synthèse démarrage, CR + tableau d’actions, ordre du jour / écarts, documents de réception contrôlés) — critères : extractions sourcées, actions traçables, aucune décision inventée.',
  'Remédiation : re-test du skill ou reprise du CR lorsque le critère n’est pas atteint.',
  'Satisfaction : questionnaire à chaud — distinct de l’évaluation des acquis.',
  'Attestation de fin de formation individuelle et certificat de réalisation.',
] as const;

export const EVALUATION_NIV02 = [
  'Évaluation en amont : vérification des prérequis et questionnaire de positionnement adressé avant la session.',
  'Auto-positionnement en début et en fin de session sur les objectifs opérationnels.',
  'Évaluation des acquis : livrables du fil rouge (tableau d’exigences sourcé, tableau d’écarts CCTP–DPGF, plan de mémoire + grille d’audit, checklist chiffrage) — critères : références exactes, distinction faits / hypothèses, échantillon contrôlé dans les pièces d’origine.',
  'Remédiation : reprise de l’extraction ou de l’audit sur un sous-jeu de pièces lorsque les références sont inexactes.',
  'Satisfaction : questionnaire à chaud ; questionnaire à froid à J+30 — distincte de l’évaluation des acquis.',
  'Feuille d\'émargement signée par demi-journée ; attestation individuelle de fin de formation et certificat de réalisation.',
] as const;

const EVALUATION_NIV01 = [
  'Positionnement initial : questionnaire adressé avant la session pour ajuster les cas (devis, CR, emails anonymisés).',
  'Auto-positionnement en début et en fin de session sur chaque objectif opérationnel.',
  'Évaluation des acquis (distincte de la satisfaction) : chaque module produit un livrable (fiche méthode, trame de devis, CR + tableau d’actions, message + grille) contrôlé selon des critères — exactitude, distinction faits / hypothèses, checklist de validation humaine.',
  'Remédiation : reprise guidée du cycle Cadrer → sources → produire → corriger lorsque le livrable est incomplet.',
  'Mise en situation finale courte : produire et contrôler un livrable sur un cas apporté ou pédagogique.',
  'Satisfaction : questionnaire à chaud en fin de session ; questionnaire à froid à 3 mois — sans seuil réglementaire de réussite inventé.',
  'Feuille d’émargement signée par demi-journée ; attestation de fin de formation et certificat de réalisation.',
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

function prerequisPourRef(ref: FormationCode): string {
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
  const grilleInter4h = `${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV02_HT)} — grille catalogue inter pour une session niveau 2 · avancé 7 h (prise en charge sur demande)`;
  const formation = getFormationByCode(ref);
  const entry = formation ? getFormationCatalogueByRef(ref) : undefined;
  if (formation?.tarifParticipantHt && entry) {
    const effectif = entry.effectif.toLowerCase();
    return `${libelleTarifParticipantCatalogue(formation.tarifParticipantHt)} (${effectif}). ${MENTIONS_TVA_INTRA_COURTE}`;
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
          : code === 'NIV-01'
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
      code === 'NIV-10' || code === 'NIV-13' || code === 'NIV-14'
        ? [...METHODES_NIV10]
        : code === 'NIV-09'
          ? [...METHODES_NIV09]
          : [...QUALIOPI_METHODES_STANDARD],
    modalitesEvaluation:
      code === 'NIV-12'
        ? [...EVALUATION_NIV12]
        : code === 'NIV-11'
        ? [...EVALUATION_NIV11]
        : code === 'NIV-01'
        ? [...EVALUATION_NIV01]
        : code === 'NIV-13' || code === 'NIV-14'
        ? [...EVALUATION_NIV10]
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
  });
}

/**
 * Résumé outils / abonnements à afficher avant le premier CTA « Demander un devis ».
 * Source : prérequis confirmés des programmes — ne pas inventer de formule payante.
 */
export function getFormationOutilsAbonnementsAvantDevis(ref: string): string {
  switch (ref) {
    case 'NIV-13':
      return 'Outils : ordinateur, compte Make, accès Claude Code ou Codex selon le prototype — non inclus dans le tarif, à vérifier avant la session. Atelier sur données anonymisées ou fictives ; validation humaine avant tout envoi ou engagement.';
    case 'NIV-14':
      return 'Outils : ordinateur, messagerie professionnelle, compte Make actif (modules utilisés en session) — non inclus dans le tarif. Atelier sur données anonymisées ; validation humaine avant tout envoi ou mise à jour automatisée.';
    case 'NIV-01':
      return 'Outils : ordinateur et smartphone. Versions gratuites de ChatGPT ou Claude suffisantes. Aucun abonnement payant requis ni inclus dans le tarif.';
    case 'NIV-02':
      return 'Outils : abonnement professionnel à l’outil utilisé (Claude AI Pro avec Cowork selon le programme) — non inclus dans le tarif, à la charge de l’entreprise.';
    case 'NIV-03':
      return 'Outils : ordinateur portable et connexion Internet. Ateliers skills : compte Claude Pro actif recommandé ; pour la session, un abonnement ChatGPT Plus ou Claude Pro suffit — un des deux ; non inclus dans le tarif.';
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
      return 'Moyens techniques : ordinateur par participant, connexion internet, abonnement actif à ChatGPT ou Claude AI, à la charge du participant.';
    default:
      return 'Les éventuels abonnements payants aux outils d’intelligence artificielle ne sont pas inclus dans le tarif, sauf mention contraire dans le devis.';
  }
}

