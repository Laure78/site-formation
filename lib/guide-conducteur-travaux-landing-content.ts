import type { LucideIcon } from 'lucide-react';
import {
  ClipboardList,
  Clock,
  FileSearch,
  FolderOpen,
  Plug,
  Shield,
  CheckSquare,
} from 'lucide-react';
import { LINKS } from '@/lib/internal-links';
import { SKILL_IA_LEAD_MAGNET } from '@/lib/lead-magnet-skill-ia';
import { SITE } from '@/lib/site-config';

export const GUIDE_CDT_PATH = '/ressources/guide-conducteur-de-travaux' as const;

export const GUIDE_CDT_H1 =
  'Guide IA du conducteur de travaux — 6 skills Claude et un tutoriel sur les connecteurs';

export const GUIDE_CDT_INTRO =
  'Des méthodes concrètes, des skills Claude et sept tutoriels pour gagner du temps sur les livrables récurrents — de l’analyse du DCE à la constitution du DOE, avec relecture humaine avant chaque envoi.';

export const GUIDE_CDT_EN_BREF = `Le guide conducteur de travaux (OFC / ${SITE.raisonSociale}, organisme certifié Qualiopi) propose six skills métier Claude et sept tutoriels pas à pas pour préparer DCE, PPSPS, comptes rendus, constats, PV de réserves et DOE. PDF gratuit (${SKILL_IA_LEAD_MAGNET.pageCount} pages, ${SKILL_IA_LEAD_MAGNET.editionLabel}), téléchargement immédiat sans inscription. Laure Olivié, formatrice IA BTP en présentiel Île-de-France.`;

export const GUIDE_CDT_HERO_PHASES = [
  'Préparation du chantier · analyse Go / No Go du DCE + trame PPSPS à adapter et faire valider',
  'Exécution des travaux · comptes rendus et constats de retard prêts à relire',
  'Livraison du chantier · PV réserves traçables + dossier des ouvrages exécutés (DOE)',
] as const;

export const GUIDE_CDT_STATS = [
  {
    k: `${SKILL_IA_LEAD_MAGNET.pageCount} pages`,
    v: `${SKILL_IA_LEAD_MAGNET.editionLabel}`,
  },
  {
    k: String(SKILL_IA_LEAD_MAGNET.skillCount),
    v: 'skills métier chantier (DCE à DOE)',
  },
  {
    k: String(SKILL_IA_LEAD_MAGNET.tutorialCount),
    v: 'tutoriels (dont connecteurs)',
  },
  { k: '0 €', v: 'PDF complet — sans inscription sur cette page' },
] as const;

export const GUIDE_CDT_EDITION2_NOUVEAUTES = [
  'Captures d’écran Claude en français pour suivre les réglages (à partir de la page 5).',
  'Une fiche par skill : informations à fournir, résultat attendu et exemple métier.',
  'Prompts qui demandent de citer les sources et de signaler les informations manquantes.',
  'Tutoriel 7 : six usages chantier des connecteurs (messagerie, agenda, fichiers).',
  'Bonus dès la page 56 : enchaîner plusieurs skills, méthode en sept étapes, adapter un squelette de skill.',
  'Checklist « Es-tu sûr ? » pour relire chaque livrable avant envoi ou diffusion.',
] as const;

export type GuideCdtTutorialCard = {
  tuto: number;
  page: number;
  title: string;
  description: string;
  href: string | null;
  pill: string;
  Icon: LucideIcon;
};

export const GUIDE_CDT_TUTORIAL_CARDS: readonly GuideCdtTutorialCard[] = [
  {
    tuto: 1,
    page: 8,
    title: 'Analyse du DCE',
    description: 'Go / No Go structuré à partir du RC, CCTP et CCAP — sources citées, manques signalés.',
    href: LINKS.tutoAnalyseDce,
    pill: `Tutoriel · p. 8`,
    Icon: FileSearch,
  },
  {
    tuto: 2,
    page: 15,
    title: 'PPSPS chantier',
    description: 'Trame PPSPS à partir des données terrain — à faire valider avant diffusion.',
    href: LINKS.tutoPpsps,
    pill: 'Tutoriel · p. 15',
    Icon: Shield,
  },
  {
    tuto: 3,
    page: 22,
    title: 'Compte rendu de chantier',
    description: 'CR structuré à partir de vos notes — tableau d’actions et relecture obligatoire.',
    href: LINKS.tutoCrChantier,
    pill: 'Tutoriel · p. 22',
    Icon: ClipboardList,
  },
  {
    tuto: 4,
    page: 29,
    title: 'Constat de retard',
    description: 'Constat daté à partir de faits vérifiables — ton professionnel, faits sourcés.',
    href: LINKS.tutoConstatRetard,
    pill: 'Tutoriel · p. 29',
    Icon: Clock,
  },
  {
    tuto: 5,
    page: 36,
    title: 'PV de levée des réserves',
    description: 'Préparer un PV traçable — réserves, décisions et suivis avant envoi MOE.',
    href: LINKS.tutoPvLeveeReserves,
    pill: 'Tutoriel · p. 36',
    Icon: CheckSquare,
  },
  {
    tuto: 6,
    page: 43,
    title: 'Dossier des ouvrages exécutés (DOE)',
    description: 'Structurer le DOE livraison — pièces, versions et contrôle avant remise.',
    href: LINKS.tutoDoeDossierOuvragesExecutes,
    pill: 'Tutoriel · p. 43',
    Icon: FolderOpen,
  },
  {
    tuto: 7,
    page: 50,
    title: 'Connecteurs Claude',
    description:
      'Messagerie, agenda et fichiers : retrouver les échanges MOE, le dernier CR ou proposer un créneau de levée de réserves.',
    href: null,
    pill: 'Tutoriel · p. 50',
    Icon: Plug,
  },
];

export const GUIDE_CDT_SKILL_STEPS = [
  { step: 1, title: 'Choisir une tâche répétitive', short: 'CR, constat, dossier type…' },
  { step: 2, title: 'Lister les ingrédients', short: 'Infos à fournir à chaque lancement' },
  { step: 3, title: 'Définir le rôle IA', short: '2 lignes de rôle métier' },
  { step: 4, title: 'Écrire les instructions', short: 'Étapes numérotées' },
  { step: 5, title: 'Fixer le format de sortie', short: 'Mail, .docx, tableau…' },
  { step: 6, title: 'Tester sur 3 cas réels', short: 'Corriger selon les retours' },
  { step: 7, title: 'Documenter le déclencheur', short: 'Commande d’appel partagée à l’équipe' },
] as const;

export const GUIDE_CDT_SKILL_SKELETON = `# SKILL : [NOM DU SKILL]
## ROLE
Tu es [TITRE] chez [ENTREPRISE], specialise en [DOMAINE BTP].
Ton style : factuel, professionnel, sans jargon marketing.

## DECLENCHEUR
Active ce skill quand l'utilisateur ecrit : "[MOT-CLE]"
suivi de : [LISTE DES INFOS]

## INSTRUCTIONS PAS-A-PAS
1. Reformule les infos brutes en phrases completes
2. [ETAPE SPECIFIQUE 2]
3. [ETAPE SPECIFIQUE 3]
4. Verifie les manques et redemande si besoin

## FORMAT DE SORTIE
Format : [.docx / mail / tableau / .pdf]
Longueur : [X lignes / 1 page max]
Signature : [NOM] — [TITRE] — [ENTREPRISE]

## CONTRAINTES
- Jamais d'engagement non couvert par le marche
- Toujours dater le document
- Toujours mentionner le numero de chantier`;

export const GUIDE_CDT_SOMMAIRE_PDF = [
  {
    rubrique: 'Préparation du chantier',
    items: [
      {
        tuto: 1,
        page: 8,
        title: 'Analyser le DCE et préparer la décision Go / No Go.',
        href: LINKS.tutoAnalyseDce,
      },
      {
        tuto: 2,
        page: 15,
        title: 'Préparer le PPSPS à partir des données du chantier.',
        href: LINKS.tutoPpsps,
      },
    ],
  },
  {
    rubrique: 'Exécution des travaux',
    items: [
      {
        tuto: 3,
        page: 22,
        title: 'Rédiger un compte rendu de chantier à partir de ses notes.',
        href: LINKS.tutoCrChantier,
      },
      {
        tuto: 4,
        page: 29,
        title: 'Préparer un constat de retard à partir de faits datés.',
        href: LINKS.tutoConstatRetard,
      },
    ],
  },
  {
    rubrique: 'Livraison du chantier',
    items: [
      {
        tuto: 5,
        page: 36,
        title: 'Préparer le PV de levée des réserves.',
        href: LINKS.tutoPvLeveeReserves,
      },
      {
        tuto: 6,
        page: 43,
        title: 'Constituer le dossier des ouvrages exécutés (DOE).',
        href: LINKS.tutoDoeDossierOuvragesExecutes,
      },
    ],
  },
  {
    rubrique: 'Outils pour toutes les phases',
    items: [
      {
        tuto: 7,
        page: 50,
        title:
          'Connecter Claude à sa messagerie, à son agenda et à ses fichiers — exemples : retrouver les échanges avec la maîtrise d’œuvre sur une réserve et préparer un brouillon pour transmettre le compte rendu.',
        href: null as string | null,
      },
    ],
  },
] as const;

export const GUIDE_CDT_WEB_SOMMAIRE = [
  { id: 'en-bref', label: 'En bref' },
  { id: 'presentation', label: 'Présentation du guide' },
  { id: 'tutoriels', label: 'Les tutoriels métier' },
  { id: 'edition-2', label: 'Nouveautés de l’édition 2' },
  { id: 'skill-etapes', label: 'Créer un skill Claude en 7 étapes' },
  { id: 'sommaire-pdf', label: 'Sommaire du guide PDF' },
  { id: 'template-skill', label: 'Squelette de skill' },
  { id: 'pour-qui', label: 'À qui ça s’adresse' },
  { id: 'formation-associee', label: 'Formation associée' },
  { id: 'faq', label: 'Questions fréquentes' },
  { id: 'ressources-complementaires', label: 'Ressources complémentaires' },
] as const;

export const GUIDE_CDT_FAQ = [
  {
    q: 'Quel fichier est téléchargeable depuis cette page ?',
    a: `Le guide PDF « ${SKILL_IA_LEAD_MAGNET.fileName} » (${SKILL_IA_LEAD_MAGNET.fileSizeLabel}, ${SKILL_IA_LEAD_MAGNET.pageCount} pages, ${SKILL_IA_LEAD_MAGNET.editionLabel}) rassemble six skills métier chantier et sept tutoriels (dont les connecteurs messagerie, agenda et fichiers). Aucune inscription obligatoire pour le téléchargement depuis cette page.`,
  },
  {
    q: 'Comment préparer Claude avant le premier tutoriel ?',
    a: 'À partir de la page 5, le guide montre les réglages à vérifier pour activer les skills et protéger vos données avant de travailler sur un dossier de chantier.',
  },
  {
    q: 'Ce guide remplace une formation présentielle ?',
    a: 'Non : c’est un support autonome à parcourir à votre rythme. Une formation IA pour les pros du BTP dispensée par un organisme certifié Qualiopi reste pertinente pour monter en compétences sur vos cas réels, avec exercices terrain et mise en équipe.',
  },
  {
    q: 'Où trouver d’autres tutos BTP en pages web ?',
    a: 'Consultez « Ressources » sur laureolivie.fr puis l’index listant tous les tutos PDF : chaque fiche décrit un livrable et propose aussi un téléchargement PDF dédié.',
  },
] as const;

export const GUIDE_CDT_AUDIENCE = [
  {
    title: 'Conducteurs de travaux',
    detail: 'CR, coordination et reporting écrit.',
  },
  {
    title: 'Directeurs d’exploitation',
    detail: 'Standardiser les livrables entre équipes.',
  },
  {
    title: 'Chefs d’entreprise BTP',
    detail: 'Gains de temps sur la préparation documentaire.',
  },
] as const;

export const GUIDE_CDT_RESSOURCES_LINKS = [
  { href: LINKS.guideClaudeBtpConducteur, label: 'Guide Claude BTP — prompts et prise en main' },
  { href: LINKS.guideChatgptBtpConducteur, label: 'Guide ChatGPT BTP — V9, 10 prompts' },
  { href: LINKS.ressourcesTutos, label: 'Index de tous les tutos PDF IA BTP' },
  { href: LINKS.blogGuideSkillIaConducteurTravaux, label: 'Article blog — tutoriel skill conducteur de travaux' },
] as const;

export const GUIDE_CDT_FORMATION_CODE = 'NIV-03' as const;