/**
 * Règles commerciales de livraison — catalogue IA BTP.
 * Présentiel · groupe · intra & sessions collectives.
 * Sessions collectives : Île-de-France. Intra : IDF + métropoles listées dans `lib/service-areas.ts`.
 * L’inscription d’une personne à une session collective est autorisée.
 */
import { IDF_DEPARTEMENTS_LISTE, IDF_ZONE_INTERVENTION, PREUVES } from '@/lib/constants';
import { FORMATIONS_COUNT } from '@/data/formations';
import {
  siteFormationModaliteEncart,
  siteMetropolesIntraListe,
  siteModalitesPedagogiquesGlobales,
} from '@/lib/service-areas';

/** Email commercial public — alias de CONTACT (voir `lib/constants.ts`). */
export { CONTACT as BUSINESS_CONTACT } from '@/lib/constants';

export const BUSINESS_DELIVERY = {
  mode: 'Présentiel uniquement',
  location: 'Île-de-France et métropoles intra',
  audience: 'Formation en groupe',
  formats: ['Intra-entreprise', 'Sessions collectives'] as const,
  /** Titre / accroche courte. */
  headline: 'Formations IA BTP en présentiel dans votre entreprise',
  /** Phrase complète de cadrage commercial (catalogue IA BTP). */
  body: `Sessions en groupe, en intra-entreprise ou en sessions collectives. Vous pouvez vous inscrire à une session collective. Aucun accompagnement individuel n’est proposé. ${siteModalitesPedagogiquesGlobales()}`,
  /** Ligne compacte hero / bandeaux. */
  compact: siteFormationModaliteEncart(),
  /** Variante avec séparateurs middle dots (UI dense). */
  compactDots: siteFormationModaliteEncart(),
  /** Phrase longue (fiches, FAQ). */
  standard: siteModalitesPedagogiquesGlobales(),
  /** Effectif sans minimum inventé. */
  effectifGroupe:
    'Formation en groupe — effectif selon la formation et le format choisi.',
  /** Zone détaillée. */
  zone: IDF_ZONE_INTERVENTION,
  departementsListe: IDF_DEPARTEMENTS_LISTE,
} as const;

/** Stats satisfaction — délègue à PREUVES / indicateurs. */
export const trainingStats = {
  satisfaction: PREUVES.satisfaction,
  respondents: PREUVES.repondants,
  period: PREUVES.periode,
} as const;

/** Catalogue — nombre réel (source `data/formations.ts`). */
export const catalogStats = {
  trainingCount: FORMATIONS_COUNT,
} as const;

/** FAQ cadrage commercial (réponses plain text / HTML simple). */
export const BUSINESS_DELIVERY_FAQ = [
  {
    q: 'Intervenez-vous partout en France ?',
    a: `Non. Le catalogue IA BTP est en présentiel : sessions collectives en Île-de-France, intra-entreprise en Île-de-France et, sur demande, à ${siteMetropolesIntraListe()}.`,
  },
  {
    q: 'Proposez-vous des formations à distance ?',
    a: 'Non. Le catalogue IA BTP est dispensé en présentiel.',
  },
  {
    q: 'Puis-je suivre une formation individuellement ?',
    a: 'Vous pouvez vous inscrire à une session collective. Aucun accompagnement individuel n’est proposé. Les sessions collectives sont proposées selon les dates programmées et les places disponibles.',
  },
  {
    q: 'Dans quelles zones intervenez-vous ?',
    a: `Paris et les départements d’Île-de-France (75, 77, 78, 91, 92, 93, 94, 95) pour les sessions collectives et l’intra. Intra-entreprise sur demande à ${siteMetropolesIntraListe()}.`,
  },
] as const;

/** Départements IDF pour filtres des sessions collectives (dates et lieux). */
export const IDF_DEPARTEMENT_OPTIONS = [
  { value: '75', label: '75 — Paris' },
  { value: '77', label: '77 — Seine-et-Marne' },
  { value: '78', label: '78 — Yvelines' },
  { value: '91', label: '91 — Essonne' },
  { value: '92', label: '92 — Hauts-de-Seine' },
  { value: '93', label: '93 — Seine-Saint-Denis' },
  { value: '94', label: '94 — Val-de-Marne' },
  { value: '95', label: '95 — Val-d’Oise' },
  { value: 'hors-idf', label: 'Hors Île-de-France' },
] as const;

export const FORMATION_FORMAT_OPTIONS = [
  { value: 'intra', label: 'Intra-entreprise' },
  { value: 'inter', label: 'Session collective' },
  { value: 'indetermine', label: 'Je ne sais pas encore' },
] as const;

export const HORS_IDF_MESSAGE =
  `Les sessions collectives sont en Île-de-France. En intra-entreprise, nous intervenons aussi à ${siteMetropolesIntraListe()}, sur demande.` as const;
