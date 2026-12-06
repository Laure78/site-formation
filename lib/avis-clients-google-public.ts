/**
 * Note et volume d'avis Google Business Profile — repli lorsque l'API Places est indistponible.
 * Mettre à jour après consultation manuelle de la fiche (lien SCHEMA_GOOGLE_REVIEWS_VIEW_URL).
 * Distinct des indicateurs Qualiopi (questionnaires de satisfaction OFC).
 */
import type { AvisClientsAggregate, AvisClientsGoogleBlock } from '@/lib/google-reviews-page';
import { SCHEMA_GOOGLE_REVIEWS_VIEW_URL } from '@/lib/schema-constants';

/** Dernière consultation publique documentée (panneau Google, kgmid /g/11jp0ttzqx). */
export const GOOGLE_PROFILE_PUBLIC_CONSULTATION = {
  rating: 4.9,
  userRatingsTotal: 113,
  consultedAtIso: '2026-12-05',
} as const;

export type GoogleAggregateSource = 'places_api' | 'public_consultation';

export function buildGooglePublicConsultationAggregate(): AvisClientsAggregate {
  return {
    rating: GOOGLE_PROFILE_PUBLIC_CONSULTATION.rating,
    total: GOOGLE_PROFILE_PUBLIC_CONSULTATION.userRatingsTotal,
    placeName: 'Formation Intelligence Artificielle BTP I Laure Olivié',
    googleUrl: SCHEMA_GOOGLE_REVIEWS_VIEW_URL,
    lastUpdated: GOOGLE_PROFILE_PUBLIC_CONSULTATION.consultedAtIso,
  };
}

/** Préfère l'agrégat API ; sinon repli consultation manuelle documentée. */
export function resolveAvisClientsGoogleAggregate(google: AvisClientsGoogleBlock | null): {
  aggregate: AvisClientsAggregate;
  source: GoogleAggregateSource;
} {
  if (google && google.aggregate.rating > 0 && google.aggregate.total > 0) {
    return { aggregate: google.aggregate, source: 'places_api' };
  }
  return {
    aggregate: buildGooglePublicConsultationAggregate(),
    source: 'public_consultation',
  };
}

export function formatGoogleConsultationDateFr(isoDate: string): string {
  const d = new Date(`${isoDate}T12:00:00`);
  if (Number.isNaN(d.getTime())) return isoDate;
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(d);
}