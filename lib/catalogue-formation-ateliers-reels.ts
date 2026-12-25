/**
 * Cartes « Ateliers réels » — fiches MOE (IA maîtrise d’œuvre) et conduite de travaux (IA conduite de travaux).
 * Une phrase + lien méthode par tâche (audit SEO CDT/MOE 01/12/2026).
 */
import { LINKS } from '@/lib/internal-links';

export type CatalogueAtelierReelCard = {
  title: string;
  description: string;
  href: string;
  linkLabel: string;
};

export type CatalogueAteliersReelsConfig = {
  title?: string;
  intro?: string;
  cards: readonly CatalogueAtelierReelCard[];
  crossPromo?: {
    title: string;
    body: string;
    href: string;
    linkLabel: string;
  };
};

export const ATELIERS_REELS_NIV05: CatalogueAteliersReelsConfig = {
  title: 'Quelles tâches travaille-t-on en atelier ?',
  intro:
    'Exercices sur dossiers anonymisés en présentiel en Île-de-France — l’IA prépare, le MOE ou le MOE valide avant diffusion.',
  cards: [
    {
      title: 'CCTP depuis un contrat cadre ou un descriptif',
      description: 'Structurer et mettre à jour un CCTP par lot à partir de vos trames.',
      href: LINKS.iaRedactionCctp,
      linkLabel: 'Rédiger un CCTP avec l’IA',
    },
    {
      title: 'DPGF et quantitatifs',
      description: 'Construire ou contrôler un bordereau et croiser CCTP, métré et plans exportés.',
      href: LINKS.iaDpgfQuantitatifs,
      linkLabel: 'DPGF et quantitatifs',
    },
    {
      title: 'Conformité des offres au CCTP',
      description: 'Repérer écarts entre offres et prescriptions avant la négociation.',
      href: LINKS.iaAnalyseOffresMoe,
      linkLabel: 'Analyse et comparatif des offres',
    },
    {
      title: 'Comparatif des offres et trame de RAO',
      description: 'Tableaux financiers, lecture des mémoires et brouillon de rapport d’analyse.',
      href: LINKS.iaAnalyseOffresMoe,
      linkLabel: 'Rapport d’analyse des offres',
    },
    {
      title: 'Comptes rendus et rapport journalier',
      description: 'Dictée, notes et photos → CR structuré avec validation humaine.',
      href: LINKS.iaCompteRenduChantier,
      linkLabel: 'Comptes rendus de chantier',
    },
    {
      title: 'Planning de chantier court',
      description: 'Agencement ou phasage express à partir de contraintes et jalons.',
      href: LINKS.blogPlanningChantierSurMesureIa,
      linkLabel: 'Planning chantier avec l’IA',
    },
    {
      title: 'Ordres de service et courriers MOE',
      description: 'Brouillons d’OS, demandes de pièces et courriers de suivi contractuel.',
      href: LINKS.blogTutoAvenantOrdreDeServiceIa,
      linkLabel: 'OS et avenants',
    },
    {
      title: 'OPR, réserves et PV',
      description: 'Listes de réserves, suivi des levées et pièces de réception.',
      href: LINKS.blogIaOprLeveeReserves,
      linkLabel: 'OPR et levée des réserves',
    },
  ],
};

export const ATELIERS_REELS_NIV03: CatalogueAteliersReelsConfig = {
  title: 'Quelles tâches travaille-t-on en atelier ?',
  intro:
    'Cas fil rouge chantier en présentiel Île-de-France — chaque livrable IA est relu et validé sur le terrain.',
  cards: [
    {
      title: 'Compte rendu depuis une dictée',
      description: 'Notes vocales ou texte brut → CR exploitable avec tableau d’actions.',
      href: LINKS.iaCompteRenduChantier,
      linkLabel: 'Méthode CR de chantier',
    },
    {
      title: 'Rapport journalier avec photos',
      description: 'Structurer avancement, effectifs, observations et sécurité à partir de photos.',
      href: LINKS.iaCompteRenduChantier,
      linkLabel: 'CR et rapport journalier',
    },
    {
      title: 'Planning chantier court',
      description: 'Phasage et jalons sur une opération contrainte — sans remplacer le planning officiel.',
      href: LINKS.tutoSkillPlanningOfc,
      linkLabel: 'Tutoriel planning',
    },
    {
      title: 'Relances et coordination sous-traitants',
      description: 'Courriers de relance, tableaux de suivi et pièces administratives (DC4, délais).',
      href: LINKS.tutoDispatchBtp,
      linkLabel: 'Dispatch et coordination',
    },
    {
      title: 'DOE et dossier de réception',
      description: 'Structurer le classement et les pièces avant remise au maître d’ouvrage.',
      href: LINKS.tutoDoeDossierOuvragesExecutes,
      linkLabel: 'Tutoriel DOE',
    },
    {
      title: 'Structure du PPSPS',
      description: 'Trame et rappels réglementaires — validation QSE obligatoire avant diffusion.',
      href: LINKS.tutoPpsps,
      linkLabel: 'Tutoriel PPSPS',
    },
  ],
  crossPromo: {
    title: 'Vous êtes maître d’œuvre ou MOE ?',
    body: 'La même logique documentaire s’applique côté MOE : CCTP, DPGF, ACT et réception.',
    href: LINKS.formationIaMaitriseOeuvre,
    linkLabel: 'Formation IA maîtrise d’œuvre (7 h)',
  },
};