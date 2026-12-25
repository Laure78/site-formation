/**
 * Outils gratuits mis en avant sur l’accueil — uniquement des pages existantes.
 */
import { LINKS } from '@/lib/internal-links';

export type AccueilOutilGratuit = {
  id: string;
  titre: string;
  description: string;
  href: string;
  ctaLabel: string;
};

export const ACCUEIL_OUTILS_GRATUITS: readonly AccueilOutilGratuit[] = [
  {
    id: 'diagnostic',
    titre: 'Diagnostic IA BTP',
    description: 'Auto-diagnostic de la maturité IA de votre entreprise, sans engagement.',
    href: LINKS.diagnostic,
    ctaLabel: 'Lancer le diagnostic',
  },
  {
    id: 'simulateur-cout',
    titre: 'Simulateur de coût de formation',
    description: 'Estimer le budget d’une session à partir de la grille tarifaire publiée.',
    href: LINKS.simulateurCoutFormation,
    ctaLabel: 'Estimer le coût',
  },
  {
    id: 'simulateur-roi',
    titre: 'Simulateur de ROI',
    description: 'Estimer le temps potentiellement libéré et le comparer aux coûts de formation.',
    href: LINKS.simulateurRoiFormationIaBtp,
    ctaLabel: 'Estimer le ROI',
  },
  {
    id: 'veille-ao',
    titre: 'Veille des appels d’offres',
    description: 'Consulter les avis officiels de travaux et d’architecture / ingénierie.',
    href: LINKS.appelsOffres,
    ctaLabel: 'Consulter la veille',
  },
  {
    id: 'skills',
    titre: 'Bibliothèque de Skills',
    description: 'Skills ChatGPT et Claude pour les tâches métiers du BTP.',
    href: LINKS.bibliothequeSkills,
    ctaLabel: 'Ouvrir la bibliothèque',
  },
  {
    id: 'guides-prompts',
    titre: 'Guides et prompts',
    description: 'Guides PDF et bibliothèque de prompts classés par métier.',
    href: LINKS.bibliothequePromptsBtpParMetier,
    ctaLabel: 'Voir les prompts',
  },
];
