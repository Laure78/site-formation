/**
 * Portrait narratif long — page /a-propos (GEO / E-E-A-T).
 * Faits alignés sur le reste du site (Qualiopi, OFC, chiffres, partenaires).
 */
import { getStatsFreshnessLabel } from '@/lib/constants';
import { formatNoteSatisfactionAffichageComplet } from '@/lib/data/indicateurs-resultats';

const statsFreshness = getStatsFreshnessLabel();

export const A_PROPOS_NARRATIVE_PARAGRAPHS: readonly string[] = [
  `Laure Olivié est formatrice IA appliquée au bâtiment et fondatrice de l’organisme de formation Laure Olivié, organisme certifié Qualiopi basé à Paris (75012). Son métier, ce n’est pas d’ajouter de la technologie pour la technologie : c’est d’aider les équipes du bâtiment et des travaux publics — professionnels du BTP, conducteurs de travaux, directions de PME — à gagner du temps sur ce qui étouffe le quotidien : devis, relances, comptes rendus, dossiers administratifs et, quand c’est pertinent, appels d’offres et mémoires techniques.`,

  `Avant le BTP opérationnel, Laure Olivié a été **chargée de formation au CNFPT Grande Couronne (2009-2019)** : supervision d’une plateforme e-learning, coordination logistique et suivi administratif des actions de formation. Cette expérience lui a appris à structurer des parcours adultes, tenir les indicateurs qualité et rendre la pédagogie exploitable — compétences qu’elle réinvestit aujourd’hui dans chaque session OFC.`,

  `Sur le terrain, elle a fondé et dirigé ALIA BTP (entreprise de travaux publics — terrassement et revêtements extérieurs, SIRET 853 687 317 00018, Île-de-France) de 2017 à 2024 : management chantier, délais, aléas, recrutement (tests préalables, formation EPI), prospection commerciale, et **digital & SEO** (site vitrine, netlinking, réseaux sociaux). Ce qui l’a marquée, ce sont les écarts entre la complexité réelle des chantiers et la pression administrative — peu de marge pour « expérimenter » si les délais et les clients sont déjà là. Quand l’IA générative a émergé, son réflexe n’a pas été marketing : c’était opérationnel — montrer comment un prompt bien cadré peut débloquer une rédaction, structurer une pièce ou accélérer une relecture, sans remplacer le métier ni les obligations réglementaires.`,

  `En 2021, Laure Olivié a validé un **Master Stratégie d’entreprise** — pour renforcer le pilotage d’OFC et l’alignement entre offre pédagogique, financement OPCO et développement commercial. En 2022, elle a créé organisme de formation Laure Olivié pour répondre à un besoin simple : des sessions courtes en **présentiel** (session collective et intra en Île-de-France ; intra sur demande à Bordeaux, Lyon, Nantes et Rennes), avec vos vrais documents (devis, mails, pièces marchés), une exigence Qualiopi pour la transparence du programme, et un financement possible via l’OPCO Constructys lorsque l’entreprise est éligible et que le dossier est monté dans les règles. Depuis 2024, elle en assure la présidence au quotidien. La certification Qualiopi (NDA 11788515078) n’est pas un label décoratif : c’est une exigence de clarté sur les contenus et les résultats — ce qui compte pour les financeurs comme pour les équipes terrain.`,

  `Côté visibilité et transmission, Laure Olivié assume aussi un rôle d’**instructrice LinkedIn Learning** (deux cours publiés en 2026 : IA pour le BTP et IA pour le recrutement en TPE) — hors catalogue Qualiopi présentiel. Au catalogue OFC, elle enseigne **ChatGPT et Claude** (méthode CRAFT) sur vos documents métier, avec des kits prompts par corps de métier. Côté institutions, les collaborations s’appuient sur des acteurs de référence — FFB (Grand Paris, IDF 78/91/95, IDF Est), CSFE, Le Moniteur Formations — parce que la crédibilité d’une formatrice IA pour le BTP se joue aussi dans la capacité à parler le langage des corps de métier et des fédérations.`,

  `La méthode est volontairement terrain : environ 70 % de pratique sur documents réels, des prompts calibrés « vocabulaire BTP », et un accompagnement après session pour éviter que l’outil ne retombe en désuétude. Laure Olivié ne promet pas de chiffres magiques : elle met en scène des gains de temps réalistes — structuration, relecture, brouillons — avec validation humaine sur tout ce qui engage la responsabilité de l’entreprise (prix, sécurité, engagements contractuels).`,

  `Les indicateurs publiés sont consolidés (${statsFreshness}) : ${formatNoteSatisfactionAffichageComplet()} sur les questionnaires de fin de formation — pas pour « faire joli », mais parce que c’est la même métrique utilisée en interne pour ajuster les contenus. Pour la suite, l’objectif reste le même : que l’IA soit un levier de clarté et de rapidité pour celles et ceux qui construisent la ville et les infrastructures. Si vous préparez un plan de formation en Île-de-France, vous trouverez sur ce site le catalogue, le financement Constructys et des ressources pour cadrer votre projet.`,

  `— Laure Olivié`,
];
