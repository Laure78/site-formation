/**
 * Contenus des pages géographiques `/formation-ia-btp-{territoire}`.
 * Faits (tarifs, zones, preuves) : sources centralisées — pas de chiffres en dur ici.
 */
import type { FAQItem } from '@/lib/faq';
import { FINANCEMENT_FORMULATION_PRUDENTE } from '@/lib/financement-copy';
import { getMetroEditorialForArea } from '@/lib/metro-formation-pages-config';
import { LINKS } from '@/lib/internal-links';
import type { PhotoKey } from '@/lib/photos';
import { QUALIOPI_MENTION } from '@/lib/qualiopi-info';
import type { ServiceArea, ServiceAreaId } from '@/lib/service-areas';
import { IDF_ZONE_INTERVENTION } from '@/lib/constants';
import { isParcoursMetiers2027Visible } from '@/lib/parcours-metiers-2027-visibility';
import type { CasClientMetierFilter } from '@/lib/cas-clients-hub-presentation';

export type GeoLandingUseCaseIcon =
  | 'ao'
  | 'devis'
  | 'chantier'
  | 'moe'
  | 'admin'
  | 'assistants';

export type GeoLandingUseCase = {
  readonly id: string;
  readonly icon: GeoLandingUseCaseIcon;
  readonly title: string;
  readonly examples: readonly string[];
  readonly href: string;
  readonly linkLabel: string;
};

export type GeoLandingOfferCard = {
  readonly id: string;
  readonly title: string;
  readonly body: string;
};

export type GeoLandingProfile = {
  readonly h1: string;
  readonly eyebrow: string;
  readonly lead: string;
  readonly presentielNote: string;
  readonly photoKey: PhotoKey;
  readonly locationValue: string;
  readonly campaign: string;
  readonly offerCards: readonly GeoLandingOfferCard[];
  readonly useCases: readonly GeoLandingUseCase[];
  readonly casClientMetiers: readonly CasClientMetierFilter[];
  readonly showCasClientLocalisation: boolean;
  readonly faq: readonly FAQItem[];
  readonly faqTitle: string;
  readonly territoireTitle: string;
  readonly territoireBody: string;
  readonly ctaFinalLead: string;
};

const CTA_FINAL_LEAD =
  'Une formation en présentiel, adaptée à vos métiers et à vos documents professionnels, directement dans votre entreprise.';

function locationValueForArea(area: ServiceArea): string {
  if (area.primary) return 'paris-idf';
  return area.id;
}

function offerCardsForArea(area: ServiceArea): readonly GeoLandingOfferCard[] {
  if (area.primary) {
    return [
      {
        id: 'publics',
        title: 'Publics concernés',
        body: 'Entreprises du BTP, maîtrise d’œuvre, bureaux d’études, conducteurs de travaux et fonctions support.',
      },
      {
        id: 'modalites',
        title: 'Modalités de formation',
        body: 'Présentiel : sessions collectives et intra-entreprise. ChatGPT et Claude, méthode CRAFT, relecture humaine.',
      },
      {
        id: 'zone',
        title: 'Zone d’intervention',
        body: `${IDF_ZONE_INTERVENTION}. Intra sur demande à Rennes, Nantes, Lyon et Bordeaux.`,
      },
      {
        id: 'financement',
        title: 'Financement possible',
        body: 'Organisme certifié Qualiopi. Constructys ou OPCO Atlas selon votre branche et votre éligibilité.',
      },
    ];
  }

  return [
    {
      id: 'publics',
      title: 'Publics concernés',
      body: 'PME du bâtiment et des travaux publics, bureaux d’études, maîtrise d’œuvre et fonctions support.',
    },
    {
      id: 'modalites',
      title: 'Modalités de formation',
      body: `Intra-entreprise en présentiel, dans vos locaux ou un lieu convenu. Pas de session collective publiée à ${area.villePrincipale}.`,
    },
    {
      id: 'zone',
      title: 'Zone d’intervention',
      body: `${area.villePrincipale} et ${area.metropoleLabel} (${area.region}), sur demande — sans agence locale.`,
    },
    {
      id: 'financement',
      title: 'Financement possible',
      body: 'Organisme certifié Qualiopi. Constructys ou OPCO Atlas selon votre branche et votre éligibilité.',
    },
  ];
}

const USE_CASES_BASE: readonly Omit<GeoLandingUseCase, 'examples'>[] = [
  {
    id: 'ao',
    icon: 'ao',
    title: 'Appels d’offres et analyse DCE',
    href: LINKS.formationAO,
    linkLabel: 'Formation IA appels d’offres BTP',
  },
  {
    id: 'devis',
    icon: 'devis',
    title: 'Devis et chiffrage',
    href: LINKS.iaDevis,
    linkLabel: 'Devis BTP avec l’IA',
  },
  {
    id: 'chantier',
    icon: 'chantier',
    title: 'Conduite de travaux',
    href: LINKS.formationConduiteTravauxSuiviChantier,
    linkLabel: 'Formation IA conduite de travaux',
  },
  {
    id: 'moe',
    icon: 'moe',
    title: 'Maîtrise d’œuvre et MOEX',
    href: LINKS.formationIaMaitriseOeuvre,
    linkLabel: 'Formation IA maîtrise d’œuvre',
  },
  {
    id: 'admin',
    icon: 'admin',
    title: 'Gestion administrative',
    href: LINKS.formationIaBtpNiveau1BatimentTp,
    linkLabel: 'Les bases de l’IA pour le BTP',
  },
  {
    id: 'assistants',
    icon: 'assistants',
    title: 'Assistants et agents IA',
    href: LINKS.formationAssistantsIaPersonnalisesBtp,
    linkLabel: 'Créer ses assistants IA BTP',
  },
];

function withExamples(
  examplesById: Record<string, readonly string[]>,
): readonly GeoLandingUseCase[] {
  return USE_CASES_BASE.map((item) => ({
    ...item,
    examples: examplesById[item.id] ?? [],
  }));
}

const USE_CASES_BY_AREA: Record<ServiceAreaId, readonly GeoLandingUseCase[]> = {
  nantes: withExamples({
    ao: [
      'Première lecture d’un DCE de travaux publics',
      'Repérage des exigences CCTP / CCAP',
      'Préparation d’un mémoire technique relu',
    ],
    devis: [
      'Notes de chiffrage après métré',
      'Études de prix VRD et réseaux',
      'Relances et désignations d’ouvrages',
    ],
    chantier: [
      'Comptes rendus de chantier VRD',
      'Suivi des situations de travaux',
      'Synthèses hebdomadaires pour le bureau',
    ],
    moe: [
      'Questions / réponses aux entreprises',
      'Suivi des réserves et visas',
      'CR de réunion de chantier',
    ],
    admin: [
      'Courriers fournisseurs et sous-traitants',
      'PPSPS et pièces QSE à structurer',
      'Classement des pièces marchés',
    ],
    assistants: [
      'Assistant de relecture de CR',
      'Trames de relance études de prix',
      'Check-lists documents chantier',
    ],
  }),
  rennes: withExamples({
    ao: [
      'Lecture guidée d’extraits de DCE',
      'Liste des pièces à remettre',
      'Brouillon de mémoire technique court',
    ],
    devis: [
      'Devis et propositions commerciales',
      'Relances clients après visite',
      'Harmonisation des désignations',
    ],
    chantier: [
      'Comptes rendus et PV plus lisibles',
      'Suivi des réserves',
      'Notes terrain vers le bureau',
    ],
    moe: [
      'Synthèse d’extraits CCTP / CCAP',
      'Courriers MOA / entreprises',
      'Suivi documentaire de dossier',
    ],
    admin: [
      'Emails, courriers et relances',
      'Classement et résumé de dossiers chantier',
      'Gestion documentaire de PME',
    ],
    assistants: [
      'Assistants IA métiers encadrés',
      'Trames support pour l’assistanat',
      'Premiers agents sur tâches répétitives',
    ],
  }),
  bordeaux: withExamples({
    ao: [
      'Analyse de DCE construction / rénovation',
      'Lecture CCTP et CCAP',
      'Dossiers marchés plus structurés',
    ],
    devis: [
      'Devis après visite second œuvre',
      'Chiffrage enveloppe du bâtiment',
      'Relances et variantes',
    ],
    chantier: [
      'Comptes rendus de chantier',
      'DOE et check-lists de réception',
      'Suivi des réserves',
    ],
    moe: [
      'CR de réunion pour MOA / MOE',
      'OS et avenants — brouillons relus',
      'Suivi des visas',
    ],
    admin: [
      'Courriers contractuels',
      'Relances fournisseurs',
      'Organisation des pièces chantier',
    ],
    assistants: [
      'Assistant CR de chantier',
      'Trames PPSPS à partir de vos modèles',
      'Check-lists rénovation',
    ],
  }),
  lyon: withExamples({
    ao: [
      'Analyse DCE, CCTP, CCAP et DPGF',
      'Comparatif d’offres et brouillon de RAO',
      'Questions aux candidats',
    ],
    devis: [
      'Quantitatifs et croisement CCTP / DPGF',
      'Notes de synthèse pour le chiffrage',
      'Écarts documentaires à faire vérifier',
    ],
    chantier: [
      'CR de réunion de chantier',
      'Synthèses OPC / MOE',
      'Suivi des réserves et OPR',
    ],
    moe: [
      'Rédaction de CCTP et notes techniques',
      'OS, avenants et visas',
      'Courriers MOA / MOE',
    ],
    admin: [
      'Gestion documentaire multi-lots',
      'Relances de visas en attente',
      'Tableaux de suivi lisibles',
    ],
    assistants: [
      'Assistant analyse d’offres',
      'Trames CCTP / DPGF',
      'Agents IA sur tâches MOE encadrées',
    ],
  }),
  'ile-de-france': withExamples({
    ao: [
      'Analyse DCE pour entreprises et majors',
      'Mémoires techniques et notes méthodes',
      'Veille et lecture des avis de marchés',
    ],
    devis: [
      'Devis et chiffrage PME du bâtiment',
      'Études de prix et variantes',
      'Relances commerciales',
    ],
    chantier: [
      'Comptes rendus de chantier',
      'PPSPS, DOE et situations',
      'Suivi conducteurs de travaux',
    ],
    moe: [
      'CCTP, DPGF et analyse des offres',
      'CR, OS, avenants et visas',
      'MOEX et suivi d’exécution',
    ],
    admin: [
      'Fonctions support et assistanat',
      'Courriers, emails et reporting',
      'Classement des dossiers marchés',
    ],
    assistants: [
      'Assistants IA métiers BTP',
      'Agents sur tâches documentaires',
      'Automatisation encadrée, relecture humaine',
    ],
  }),
};

const PHOTO_BY_AREA: Record<ServiceAreaId, PhotoKey> = {
  'ile-de-france': 'geoLandingHeroIdf2026',
  nantes: 'geoLandingHeroNantes2026',
  rennes: 'geoLandingHeroRennes2026',
  bordeaux: 'geoLandingHeroBordeaux2026',
  lyon: 'geoLandingHeroLyon2026',
};

const CAS_CLIENT_METIERS_BY_AREA: Record<ServiceAreaId, readonly CasClientMetierFilter[]> = {
  nantes: ['entreprise-btp', 'tous-corps-etat'],
  rennes: ['entreprise-btp', 'fonctions-support', 'metiers-bois'],
  bordeaux: ['entreprise-btp', 'moex', 'tous-corps-etat'],
  lyon: ['maitrise-oeuvre', 'moex'],
  'ile-de-france': ['entreprise-btp', 'maitrise-oeuvre', 'moex', 'fonctions-support'],
};

const FAQ_IDF: FAQItem[] = [
  {
    q: 'Où se déroulent les formations en Île-de-France ?',
    a: `Sessions collectives et intra en présentiel en Île-de-France : ${IDF_ZONE_INTERVENTION}. Siège à Paris (75012). Hors IDF : intra sur demande à Rennes, Nantes, Lyon et Bordeaux.`,
  },
  {
    q: 'La formation IA construction est-elle finançable par Constructys ?',
    a: `${FINANCEMENT_FORMULATION_PRUDENTE} Les plafonds et l’éligibilité dépendent de votre situation. Un devis est transmis après échange.`,
  },
  {
    q: 'Intervenez-vous à Paris et en petite et grande couronne ?',
    a: `Oui. Les sessions couvrent ${IDF_ZONE_INTERVENTION}. Pour un besoin centré sur Paris, voir aussi la <a href="${LINKS.formationIaParis}">formation IA à Paris</a>.`,
  },
  {
    q: 'Sur quels documents travaille-t-on en formation ?',
    a: 'Sur vos documents BTP réels : devis, DCE/CCTP, mémoires techniques, comptes rendus de chantier, DOE et emails. L’IA prépare, vos équipes valident.',
  },
  {
    q: 'Combien de professionnels avez-vous formés ?',
    a: 'OFC ne publie pas de cumul d’effectifs formés. Les indicateurs de satisfaction Qualiopi sont publiés sur la page indicateurs de résultats.',
  },
  {
    q: 'Comment choisir une formation selon mon métier ?',
    a: isParcoursMetiers2027Visible()
      ? `Le parcours métiers regroupe les modules par fonction ; le catalogue détaille durées et prérequis (4 h, 7 h ou 14 h selon la fiche).`
      : `Le catalogue des formations IA BTP détaille durées, prérequis et publics cibles (4 h, 7 h ou 14 h selon la fiche).`,
  },
];

function territoireCopy(area: ServiceArea): { title: string; body: string } {
  if (area.primary) {
    return {
      title: 'Interventions en Île-de-France',
      body: `Présentiel en sessions collectives et en intra-entreprise sur ${IDF_ZONE_INTERVENTION}. Les sessions collectives peuvent être organisées avec des organisations professionnelles, selon l’offre en cours. Intra sur demande à Rennes, Nantes, Lyon et Bordeaux — sans session collective publiée dans ces métropoles.`,
    };
  }
  return {
    title: `Intra-entreprise à ${area.villePrincipale}`,
    body: `Présentiel en intra-entreprise à ${area.villePrincipale} et sur ${area.metropoleLabel}, dans les locaux de l’entreprise ou un lieu convenu. Organisation sur demande. Aucune agence, aucun centre de formation local, aucune session collective annoncée dans cette métropole.`,
  };
}

function metroLead(area: ServiceArea): string {
  return getMetroEditorialForArea(area).editorialAngle;
}

export function getGeoLandingProfile(area: ServiceArea): GeoLandingProfile {
  const isIdf = area.primary;
  const faq = isIdf ? FAQ_IDF : getMetroEditorialForArea(area).faq;
  const territoire = territoireCopy(area);

  return {
    h1: isIdf
      ? 'Formation IA BTP en Île-de-France. Des sessions en présentiel pour vos équipes.'
      : `Formation IA BTP à ${area.villePrincipale}. Un intra en présentiel dans vos locaux.`,
    eyebrow: isIdf
      ? 'Île-de-France · Présentiel · Sessions collectives et intra · Qualiopi'
      : `${area.region} · Présentiel · Intra-entreprise · Qualiopi`,
    lead: isIdf
      ? 'Laure Olivié forme les PME du bâtiment, des travaux publics et de la maîtrise d’œuvre en présentiel en Île-de-France : devis, DCE, CCTP, comptes rendus et administratif sur vos documents réels.'
      : metroLead(area),
    presentielNote: isIdf
      ? 'Présentiel uniquement — sessions collectives et intra-entreprise en Île-de-France ; intra sur demande à Rennes, Nantes, Lyon et Bordeaux.'
      : `Présentiel en intra-entreprise à ${area.villePrincipale}, dans vos locaux ou un lieu convenu.`,
    photoKey: PHOTO_BY_AREA[area.id],
    locationValue: locationValueForArea(area),
    campaign: isIdf ? 'geo-idf' : `metro-${area.slug}`,
    offerCards: offerCardsForArea(area),
    useCases: USE_CASES_BY_AREA[area.id],
    casClientMetiers: CAS_CLIENT_METIERS_BY_AREA[area.id],
    showCasClientLocalisation: isIdf,
    faq,
    faqTitle: isIdf
      ? 'FAQ — formation IA BTP en Île-de-France'
      : `FAQ — formation IA BTP à ${area.villePrincipale}`,
    territoireTitle: territoire.title,
    territoireBody: territoire.body,
    ctaFinalLead: CTA_FINAL_LEAD,
  };
}

export const GEO_LANDING_FINANCEMENT_MENTION =
  'Prise en charge possible selon votre éligibilité, les critères de financement en vigueur et l’accord de votre OPCO. Un reste à charge peut s’appliquer.';

export const GEO_LANDING_QUALIOPI_LINE = QUALIOPI_MENTION;
