/**
 * Parcours de montée en compétences — accueil.
 * Étapes de progression pédagogique, distinctes d’une certification officielle
 * et sans prérequis obligatoires entre elles.
 */
import { getFormationByCode } from '@/data/formations';
import {
  isFormationCataloguePublished,
  isFormationCatalogueRetired,
} from '@/lib/formation-catalogue-visibility';
import { LINKS } from '@/lib/internal-links';

export type AccueilParcoursEtapeId = 'decouvrir' | 'appliquer' | 'standardiser' | 'automatiser';

export type AccueilParcoursFormationLien = {
  href: string;
  label: string;
};

export type AccueilParcoursEtape = {
  id: AccueilParcoursEtapeId;
  numero: 1 | 2 | 3 | 4;
  titre: string;
  objectif: string;
  usages: readonly [string, string, string];
  ctaLabel: string;
  href: string;
  formations: readonly AccueilParcoursFormationLien[];
};

function formationPubliee(code: string): boolean {
  return isFormationCataloguePublished(code) && !isFormationCatalogueRetired(code);
}

function lienFormation(code: 'NIV-01' | 'NIV-02' | 'NIV-03' | 'NIV-05' | 'NIV-09' | 'NIV-10' | 'NIV-13' | 'NIV-14'): AccueilParcoursFormationLien | null {
  if (!formationPubliee(code)) return null;
  const formation = getFormationByCode(code);
  if (!formation) return null;
  return { href: `/formations/${formation.slug}`, label: formation.titre };
}

/** Quatre étapes visibles — catalogue réel, sans cockpit IA (offre absente). */
export function getAccueilParcoursMonteeEtapes(): readonly AccueilParcoursEtape[] {
  const bases = lienFormation('NIV-01');
  const ao = lienFormation('NIV-02');
  const cdt = lienFormation('NIV-03');
  const moe = lienFormation('NIV-05');
  const assistants = lienFormation('NIV-09');
  const apps = lienFormation('NIV-10');
  const agents = lienFormation('NIV-13');
  const automatiser = lienFormation('NIV-14');

  const etapes: AccueilParcoursEtape[] = [
    {
      id: 'decouvrir',
      numero: 1,
      titre: 'Découvrir',
      objectif: 'Maîtriser les fondamentaux de l’intelligence artificielle générative.',
      usages: [
        'Comprendre ChatGPT et Claude',
        'Rédiger des instructions efficaces',
        'Vérifier les réponses et protéger les données',
      ],
      ctaLabel: 'Découvrir les formations fondamentales',
      href: bases?.href ?? LINKS.formations,
      formations: bases ? [bases] : [],
    },
    {
      id: 'appliquer',
      numero: 2,
      titre: 'Appliquer',
      objectif: 'Utiliser l’IA sur les tâches métiers du BTP.',
      usages: [
        'Analyse DCE, CCTP, CCAP et DPGF',
        'Préparation des appels d’offres',
        'Comptes rendus de chantier',
      ],
      ctaLabel: 'Découvrir les formations métiers',
      href: ao?.href ?? LINKS.formations,
      formations: [ao, cdt, moe].filter((item): item is AccueilParcoursFormationLien => item !== null),
    },
    {
      id: 'standardiser',
      numero: 3,
      titre: 'Standardiser',
      objectif: 'Construire des outils IA réutilisables au sein de l’entreprise.',
      usages: [
        'Assistants IA personnalisés',
        'Skills ChatGPT et Claude, selon les fonctionnalités disponibles',
        'Bibliothèques de prompts et modèles de documents',
      ],
      ctaLabel: 'Créer mes assistants IA',
      href: assistants?.href ?? LINKS.formationAssistantsIaPersonnalisesBtp,
      formations: assistants ? [assistants] : [],
    },
    {
      id: 'automatiser',
      numero: 4,
      titre: 'Automatiser',
      objectif: 'Intégrer l’IA dans les processus de travail, avec validation humaine.',
      usages: [
        'Agents IA',
        'Automatisations',
        'Applications métiers',
      ],
      ctaLabel: 'Découvrir les formations avancées',
      href: agents?.href ?? LINKS.formationAgentsIaAutonomesBtp,
      formations: [agents, automatiser, apps].filter(
        (item): item is AccueilParcoursFormationLien => item !== null,
      ),
    },
  ];

  return etapes;
}
