/**
 * Zones d’intervention commerciales — source unique (présentiel, intra / inter).
 * Le siège administratif (Paris 12e) reste dans `lib/site-config.ts` — ne pas confondre avec une restriction commerciale.
 */

import type { FormateurZoneId } from '@/lib/formateurs/types';

/** Liste départements IDF — copie locale pour éviter cycle `constants` ↔ `site-config`. */
const IDF_DEPARTEMENTS_LISTE = '75, 77, 78, 91, 92, 93, 94, 95';

const IDF_ZONE_INTERVENTION = `Paris et toute l'Île-de-France (${IDF_DEPARTEMENTS_LISTE})`;

export type ServiceAreaId =
  | 'ile-de-france'
  | 'bordeaux'
  | 'lyon'
  | 'nantes'
  | 'rennes';

export type FormationNiveauId = 'debutant' | 'avance' | 'approfondi';

export type ServiceAreaSeo = {
  readonly metaTitle: string;
  readonly metaDescription: string;
  readonly keywords: readonly string[];
  readonly ogAlt: string;
};

export type ServiceArea = {
  readonly id: ServiceAreaId;
  readonly name: string;
  readonly slug: string;
  readonly villePrincipale: string;
  readonly region: string;
  readonly metropoleLabel: string;
  readonly path: string;
  readonly intraEntreprise: boolean;
  readonly interEntreprises: boolean;
  readonly intraSurDemande: boolean;
  readonly primary: boolean;
  readonly active: boolean;
  readonly areaServedSchema: readonly string[];
  readonly seo: ServiceAreaSeo;
};

/** Ordre d’affichage commercial — Paris / IDF puis métropoles intra. */
const METRO_AREAS_ORDER: readonly ServiceAreaId[] = [
  'ile-de-france',
  'rennes',
  'nantes',
  'lyon',
  'bordeaux',
];

export const SERVICE_AREAS: Record<ServiceAreaId, ServiceArea> = {
  'ile-de-france': {
    id: 'ile-de-france',
    name: 'Île-de-France',
    slug: 'ile-de-france',
    villePrincipale: 'Paris',
    region: 'Île-de-France',
    metropoleLabel: 'Paris et Île-de-France',
    path: '/formation-ia-btp-ile-de-france',
    intraEntreprise: true,
    interEntreprises: true,
    intraSurDemande: false,
    primary: true,
    active: true,
    areaServedSchema: [
      'Paris',
      'Île-de-France',
      ...IDF_DEPARTEMENTS_LISTE.split(', '),
    ],
    seo: {
      metaTitle: 'Formation IA BTP Île-de-France',
      metaDescription:
        'Formation IA pour le BTP en Île-de-France : devis, DCE et CR en présentiel. Qualiopi, financement OPCO possible selon éligibilité. Visio découverte 30 min.',
      keywords: [
        'formation IA bâtiment Île-de-France',
        'formation IA construction Île-de-France',
        'formation IA BTP IDF',
        'formation ChatGPT bâtiment',
        'Qualiopi Constructys',
      ],
      ogAlt:
        'Formation IA bâtiment et construction en Île-de-France — Laure Olivié, Qualiopi',
    },
  },
  bordeaux: {
    id: 'bordeaux',
    name: 'Bordeaux',
    slug: 'bordeaux',
    villePrincipale: 'Bordeaux',
    region: 'Nouvelle-Aquitaine',
    metropoleLabel: 'Bordeaux Métropole',
    path: '/formation-ia-btp-bordeaux',
    intraEntreprise: true,
    interEntreprises: false,
    intraSurDemande: true,
    primary: false,
    active: true,
    areaServedSchema: ['Bordeaux', 'Bordeaux Métropole'],
    seo: {
      metaTitle: 'IA BTP Bordeaux (intra) | ChatGPT et Claude',
      metaDescription:
        'Formez vos équipes du BTP à ChatGPT et Claude à Bordeaux. Formation IA en présentiel, dans votre entreprise. Organisme certifié Qualiopi.',
      keywords: [
        'formation IA BTP Bordeaux',
        'formation ChatGPT BTP Bordeaux',
        'formation Claude BTP Bordeaux',
        'formation IA bâtiment Bordeaux',
        'formation intra-entreprise BTP Bordeaux',
      ],
      ogAlt:
        'Formation IA BTP à Bordeaux — intra-entreprise, ChatGPT et Claude — Laure Olivié Qualiopi',
    },
  },
  lyon: {
    id: 'lyon',
    name: 'Lyon',
    slug: 'lyon',
    villePrincipale: 'Lyon',
    region: 'Auvergne-Rhône-Alpes',
    metropoleLabel: 'Métropole de Lyon',
    path: '/formation-ia-btp-lyon',
    intraEntreprise: true,
    interEntreprises: false,
    intraSurDemande: true,
    primary: false,
    active: true,
    areaServedSchema: ['Lyon', 'Métropole de Lyon'],
    seo: {
      metaTitle: 'IA BTP Lyon (intra) | ChatGPT et Claude',
      metaDescription:
        'Formation IA à Lyon pour les PME du BTP, bureaux d’études et maîtres d’œuvre. ChatGPT, Claude et applications métiers en intra-entreprise.',
      keywords: [
        'formation IA BTP Lyon',
        'formation IA maîtrise d’œuvre Lyon',
        'formation IA bureau d’études Lyon',
        'formation ChatGPT BTP Lyon',
        'formation entreprise construction Lyon',
      ],
      ogAlt:
        'Formation IA BTP à Lyon — PME construction, MOE et bureaux d’études — Laure Olivié',
    },
  },
  nantes: {
    id: 'nantes',
    name: 'Nantes',
    slug: 'nantes',
    villePrincipale: 'Nantes',
    region: 'Pays de la Loire',
    metropoleLabel: 'Nantes Métropole',
    path: '/formation-ia-btp-nantes',
    intraEntreprise: true,
    interEntreprises: false,
    intraSurDemande: true,
    primary: false,
    active: true,
    areaServedSchema: ['Nantes', 'Nantes Métropole'],
    seo: {
      metaTitle: 'IA BTP Nantes (intra) | ChatGPT et Claude',
      metaDescription:
        'Formation IA BTP à Nantes : devis, appels d’offres, études de prix et gestion de chantier. Interventions en présentiel dans votre entreprise.',
      keywords: [
        'formation IA BTP Nantes',
        'formation IA travaux publics Nantes',
        'formation ChatGPT BTP Nantes',
        'formation études de prix BTP Nantes',
        'formation intra-entreprise BTP Nantes',
      ],
      ogAlt:
        'Formation IA BTP à Nantes — travaux publics, études de prix et chantier — Laure Olivié',
    },
  },
  rennes: {
    id: 'rennes',
    name: 'Rennes',
    slug: 'rennes',
    villePrincipale: 'Rennes',
    region: 'Bretagne',
    metropoleLabel: 'Rennes Métropole',
    path: '/formation-ia-btp-rennes',
    intraEntreprise: true,
    interEntreprises: false,
    intraSurDemande: true,
    primary: false,
    active: true,
    areaServedSchema: ['Rennes', 'Rennes Métropole'],
    seo: {
      metaTitle: 'IA BTP Rennes (intra) | ChatGPT et Claude',
      metaDescription:
        'Développez les usages de l’IA dans votre PME du BTP à Rennes. ChatGPT, Claude et assistants métiers. Formation en intra-entreprise sur demande.',
      keywords: [
        'formation IA BTP Rennes',
        'formation IA PME bâtiment Rennes',
        'formation ChatGPT BTP Rennes',
        'formation gestion documentaire BTP Rennes',
        'formation intra-entreprise BTP Rennes',
      ],
      ogAlt:
        'Formation IA BTP à Rennes — PME du BTP, assistants IA métiers — Laure Olivié Qualiopi',
    },
  },
};

export const ACTIVE_SERVICE_AREAS = METRO_AREAS_ORDER.map((id) => SERVICE_AREAS[id]).filter(
  (z) => z.active,
);

export const SECONDARY_SERVICE_AREAS = ACTIVE_SERVICE_AREAS.filter((z) => !z.primary);

export const METRO_FORMATION_PAGE_PATHS = SECONDARY_SERVICE_AREAS.map((z) => z.path);

export function getServiceAreaById(id: ServiceAreaId): ServiceArea {
  return SERVICE_AREAS[id];
}

export function getServiceAreaByPath(path: string): ServiceArea | undefined {
  return ACTIVE_SERVICE_AREAS.find((z) => z.path === path);
}

/** Métropoles intra hors IDF, dans l’ordre d’affichage. */
export function siteMetropolesIntraLabels(): readonly string[] {
  return SECONDARY_SERVICE_AREAS.map((z) => z.villePrincipale);
}

/** « Rennes, Nantes, Lyon et Bordeaux » */
export function siteMetropolesIntraListe(): string {
  const labels = siteMetropolesIntraLabels();
  if (labels.length === 0) return '';
  if (labels.length === 1) return labels[0] ?? '';
  return `${labels.slice(0, -1).join(', ')} et ${labels[labels.length - 1]}`;
}

/** Liste courte pour encarts — « Paris, Rennes, Nantes, Lyon et Bordeaux ». */
export function siteZonesInterventionCourte(): string {
  return `Paris, ${siteMetropolesIntraListe()}`;
}

/** Mention géographique hero / pages commerciales. */
export function siteMentionGeographiqueIntra(): string {
  return `Formations intra-entreprise en présentiel à Paris, en Île-de-France, à ${siteMetropolesIntraListe()}.`;
}

/** Formulation commerciale de référence (pages pertinentes). */
export function siteFormulationCommercialePresentielEntreprise(): string {
  const labels = siteMetropolesIntraLabels();
  const last = labels.at(-1) ?? '';
  const head = labels.slice(0, -1).join(', ');
  return `Formation en présentiel directement dans votre entreprise à Paris, en Île-de-France, à ${head} ou ${last}.`;
}

/** Phrase catalogue — zone principale + extensions intra. */
export function sitePresentationZonesFormation(): string {
  return `Formations IA spécialisées BTP en présentiel à Paris, en Île-de-France, à ${siteMetropolesIntraListe()}.`;
}

/** Modalités pédagogiques commerciales (footer, fiches, GEO). */
export function siteModalitesPedagogiquesGlobales(): string {
  return `Formations en présentiel, en sessions collectives et en intra-entreprise en Île-de-France. Interventions en intra-entreprise à ${siteMetropolesIntraListe()}, sur demande.`;
}

/** Encart UI — lieu des sessions catalogue (sessions collectives limitées à l’IDF). */
export function siteFormationModaliteEncart(): string {
  return `Présentiel — sessions collectives et intra en Île-de-France · intra sur demande à ${siteMetropolesIntraListe()}`;
}

export function siteFormationModaliteDetail(): string {
  return (
    'Les formations sont dispensées en présentiel : en Île-de-France, en sessions collectives (lieu communiqué pour chaque session) ' +
    `ou en intra-entreprise dans les locaux de l’entreprise. À ${siteMetropolesIntraListe()}, nous intervenons en intra-entreprise sur demande, dans vos locaux ou un lieu convenu avec vous — sans calendrier de sessions collectives annoncé dans ces métropoles.`
  );
}

export function siteInterLieuCourt(): string {
  return 'sessions collectives en Île-de-France';
}

export function siteInterLieu(): string {
  return 'Sessions collectives en présentiel en Île-de-France uniquement';
}

export function siteInterLieuPrefix(): string {
  return 'Sessions collectives en Île-de-France';
}

/**
 * Périmètre commercial standard — FAQ globale et encarts catalogue.
 * Les pages département / historiques IDF peuvent conserver des formulations locales.
 */
export function perimetreFormationsCommercialStandard(): string {
  return (
    `Présentiel : sessions collectives et intra en Île-de-France (${IDF_ZONE_INTERVENTION}). ` +
    `Intra-entreprise sur demande à ${siteMetropolesIntraListe()} (métropoles concernées, sans session collective publiée hors IDF). ` +
    `Aucun accompagnement individuel — groupes en entreprise uniquement. Catalogue IA BTP : pas de formation à distance.`
  );
}

export function modaliteFormationsPresentielResume(): string {
  return `Sessions en intra ou en dates programmées en Île-de-France — intra sur demande dans les métropoles de ${siteMetropolesIntraListe()}.`;
}

export function modalitePositionnementCourt(): string {
  return `présentiel — IDF (sessions collectives et intra) · ${siteMetropolesIntraLabels().join(', ')} (intra sur demande)`;
}

/** CGV art. 6 — modalités de réalisation catalogue (source unique juridique + commercial). */
export function siteCgvModalitesRealisationCatalogue(): string {
  return (
    'Présentiel : en Île-de-France (Paris et départements 75, 77, 78, 91, 92, 93, 94, 95), en sessions collectives (lieu de formation communiqué à l’inscription, convocation au moins 7 jours avant la session) ou en intra-entreprise dans les locaux du client. ' +
    `À ${siteMetropolesIntraListe()} : intra-entreprise sur demande uniquement, dans les locaux du client ou un lieu convenu — sans session collective publiée dans ces métropoles. ` +
    'Pas de formation à distance dans le catalogue IA BTP.'
  );
}

export function libelleModalitePourZone(area: ServiceArea): string {
  if (area.primary) {
    return 'Sessions collectives et intra-entreprise en Île-de-France';
  }
  return `Intra-entreprise à ${area.villePrincipale} et sur ${area.metropoleLabel} — sur demande`;
}

export function enBrefFormationIntraVille(ville: string): string {
  return `Formez vos équipes à l’intelligence artificielle appliquée aux métiers du BTP, directement dans votre entreprise à ${ville} et dans sa métropole.`;
}

/** Correspondance hub formateurs (`FormateurZoneId`) ↔ zones commerciales. */
export function serviceAreaIdToFormateurZone(id: ServiceAreaId): FormateurZoneId | null {
  if (id === 'ile-de-france') return 'idf';
  return id;
}

export function formateurZoneToServiceAreaPath(zone: FormateurZoneId): string {
  if (zone === 'idf') return SERVICE_AREAS['ile-de-france'].path;
  return SERVICE_AREAS[zone].path;
}

/** Options formulaire — lieu de formation souhaité (une seule liste, sans doublon IDF). */
export const FORMATION_LOCATION_OPTIONS = [
  { value: 'paris-idf', label: 'Paris / Île-de-France' },
  ...SECONDARY_SERVICE_AREAS.map((z) => ({
    value: z.id,
    label: z.villePrincipale,
  })),
] as const;

export type FormationLocationValue = (typeof FORMATION_LOCATION_OPTIONS)[number]['value'];

export const FORMATION_LOCATION_VALUES = FORMATION_LOCATION_OPTIONS.map((o) => o.value);

export function formationLocationLabel(value: string): string | undefined {
  return FORMATION_LOCATION_OPTIONS.find((o) => o.value === value || o.label === value)?.label;
}

/** Schema.org areaServed — formations intra-entreprise (pas d’implantation locale). */
export function buildIntraEntrepriseAreaServedSchemaEntities(): Array<Record<string, string>> {
  return [
    { '@type': 'AdministrativeArea', name: 'Île-de-France' },
    ...SECONDARY_SERVICE_AREAS.map((z) => ({ '@type': 'City', name: z.villePrincipale })),
  ];
}

export type AccueilZoneCarte = {
  readonly id: ServiceAreaId;
  readonly title: string;
  readonly regionHint: string;
  readonly href: string;
  readonly modalite: string;
};

/** Cartes zones d’intervention — href vers pages locales existantes. */
export function getAccueilZonesInterventionCartes(): readonly AccueilZoneCarte[] {
  return ACTIVE_SERVICE_AREAS.map((area) => ({
    id: area.id,
    title: area.primary ? 'Paris et Île-de-France' : area.villePrincipale,
    regionHint: area.primary ? 'Siège et sessions collectives à Paris 12e' : area.region,
    href: area.path,
    modalite: area.primary
      ? 'Sessions collectives et intra-entreprise'
      : 'Intra-entreprise dans vos locaux, sur demande',
  }));
}
