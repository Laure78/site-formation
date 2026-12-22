/**
 * Démonstrations d’applications métier BTP — source unique.
 * Destinations contrôlées sur https://app.laureolivie.fr/ (accès libre, sans inscription).
 */
import { EXTERNAL_SITE_URLS } from '@/lib/external-site-urls';
import { LINKS } from '@/lib/internal-links';

export type ApplicationMetierBtpId =
  | 'releve_heures'
  | 'planning'
  | 'devis'
  | 'analyse_documents';

export type ApplicationMetierBtpIcon = 'clock' | 'calendar' | 'file-pen' | 'scan-text';

export type ApplicationMetierBtp = {
  id: ApplicationMetierBtpId;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  icon: ApplicationMetierBtpIcon;
  keywords: readonly string[];
  metiers: readonly string[];
  previewAlt: string;
};

export type DemoBtpPlacement =
  | 'header'
  | 'homepage'
  | 'formation'
  | 'ressources'
  | 'metier'
  | 'footer'
  | 'recherche';

export const APPLICATIONS_METIER_BTP_HUB = {
  href: EXTERNAL_SITE_URLS.beworkApp,
  title: 'Outils BTP interactifs',
  subtitle: '4 applications à tester gratuitement',
  seeAllLabel: 'Voir toutes les démonstrations',
  primaryCtaLabel: 'Tester les 4 applications',
  formationCtaLabel: 'Apprendre à créer mon application',
  formationHref: LINKS.formationDeveloppementWebIaSansCoder,
  ressourcesTitle: 'Applications BTP à tester gratuitement',
  ressourcesDescription:
    'Découvrez quatre outils interactifs pour organiser vos chantiers, préparer vos devis et analyser vos documents.',
  ressourcesBadge: 'Démo interactive',
  ressourcesCtaLabel: 'Explorer les applications',
} as const;

export const APPLICATIONS_METIER_BTP: readonly ApplicationMetierBtp[] = [
  {
    id: 'releve_heures',
    title: 'Relevé d’heures chantier',
    description: 'Centralisez les heures de vos équipes par salarié et par chantier.',
    href: EXTERNAL_SITE_URLS.beworkAppReleveHeures,
    ctaLabel: 'Saisir une journée',
    icon: 'clock',
    keywords: [
      'relevé d’heures',
      'feuille d’heures',
      'pointage chantier',
      'application de relevé d’heures',
      'heures salariés',
    ],
    metiers: ['conducteur de travaux', 'dirigeant de PME BTP', 'assistante BTP', 'fonctions support'],
    previewAlt: 'Illustration d’un relevé d’heures chantier par salarié, données fictives',
  },
  {
    id: 'planning',
    title: 'Planning de chantier',
    description: 'Visualisez les interventions et les affectations de vos équipes.',
    href: EXTERNAL_SITE_URLS.beworkAppPlanning,
    ctaLabel: 'Planifier une intervention',
    icon: 'calendar',
    keywords: ['planning chantier', 'planning équipes', 'outil de gestion de chantier', 'interventions'],
    metiers: ['conducteur de travaux', 'dirigeant de PME BTP', 'maîtrise d’œuvre', 'MOEX'],
    previewAlt: 'Illustration d’un planning de chantier avec équipes affectées, données fictives',
  },
  {
    id: 'devis',
    title: 'Création de devis',
    description:
      'Modifiez les prestations, les quantités et les prix pour calculer le montant d’un devis.',
    href: EXTERNAL_SITE_URLS.beworkAppDevis,
    ctaLabel: 'Modifier un devis',
    icon: 'file-pen',
    keywords: ['devis', 'chiffrage', 'application de création de devis', 'prestations BTP'],
    metiers: ['chargé d’affaires', 'dirigeant de PME BTP', 'assistante BTP', 'fonctions support'],
    previewAlt: 'Illustration d’un devis BTP avec quantités et total, données fictives',
  },
  {
    id: 'analyse_documents',
    title: 'Analyse CCAP et CCTP',
    description:
      'Repérez les exigences et les points de vigilance à partir d’un exemple de document contractuel.',
    href: EXTERNAL_SITE_URLS.beworkAppAnalyseDocuments,
    ctaLabel: 'Tester l’analyse',
    icon: 'scan-text',
    keywords: ['analyse CCTP', 'analyse CCAP', 'analyse de CCTP avec l’IA', 'document contractuel'],
    metiers: ['conducteur de travaux', 'chargé d’affaires', 'maîtrise d’œuvre', 'MOEX'],
    previewAlt: 'Illustration d’une analyse CCAP et CCTP, extrait fictif',
  },
] as const;

export const APPLICATIONS_METIER_BTP_BY_ID: Record<ApplicationMetierBtpId, ApplicationMetierBtp> =
  Object.fromEntries(APPLICATIONS_METIER_BTP.map((tool) => [tool.id, tool])) as Record<
    ApplicationMetierBtpId,
    ApplicationMetierBtp
  >;

/** Une ou deux démos par page métier — pas le même duo partout. */
export const APPLICATIONS_METIER_BTP_PAR_PAGE = {
  conducteurTravaux: ['planning', 'releve_heures'] as const satisfies readonly ApplicationMetierBtpId[],
  chargeAffaires: ['devis', 'analyse_documents'] as const satisfies readonly ApplicationMetierBtpId[],
  dirigeantPme: ['releve_heures', 'planning'] as const satisfies readonly ApplicationMetierBtpId[],
  assistanteBtp: ['releve_heures', 'devis'] as const satisfies readonly ApplicationMetierBtpId[],
  maitriseOeuvre: ['planning', 'analyse_documents'] as const satisfies readonly ApplicationMetierBtpId[],
};

export const APPLICATIONS_METIER_BTP_SEARCH_KEYWORDS = [
  'application BTP',
  'application métier',
  'outil gratuit',
  'relevé d’heures',
  'feuille d’heures',
  'pointage chantier',
  'planning chantier',
  'planning équipes',
  'devis',
  'chiffrage',
  'analyse CCTP',
  'analyse CCAP',
  'développement sans coder',
  'créer une application avec l’IA',
  'application métier BTP',
  'créer une application BTP avec l’IA',
  'créer un logiciel métier sans coder',
].join(' ');

export function getApplicationsMetierBtp(
  ids: readonly ApplicationMetierBtpId[],
): ApplicationMetierBtp[] {
  return ids.map((id) => APPLICATIONS_METIER_BTP_BY_ID[id]);
}
