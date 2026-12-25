/**
 * Équipe pédagogique publique — source unique pour /formateurs, l’accueil et le catalogue.
 * Les fiches restent dans `confirmed-profiles` et `catalogue-formateurs-profiles`.
 */
import { getFormateurAnimatedFormationLinks } from '@/lib/formateurs/formateur-animated-formations';
import { formateurPublicProfileHref } from '@/lib/formateurs/formateur-profile-href';
import { getFormateursHubProfiles } from '@/lib/formateurs/get-formateurs';
import {
  formatFormateurZonesLabel,
  getFormateurZonesIntervention,
} from '@/lib/formateurs/ia-formateurs-config';
import type { FormateurPortrait, FormateurProfile } from '@/lib/formateurs/types';
import { ACTIVE_SERVICE_AREAS } from '@/lib/service-areas';

export type EquipeFormateurCarte = {
  readonly id: FormateurProfile['id'];
  readonly nom: string;
  readonly experienceBtp: string;
  readonly formationsAnimees: readonly string[];
  readonly zone: string;
  readonly profileHref: string;
  readonly portrait: FormateurPortrait;
};

/** Photos de sessions — publiées uniquement avec accord écrit. Liste vide = bloc masqué. */
export type FormateurSessionPhoto = {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly accordEcrit: true;
};

export const FORMATEURS_SESSION_PHOTOS: readonly FormateurSessionPhoto[] = [];

export function getEquipeFormateurs(): readonly FormateurProfile[] {
  return getFormateursHubProfiles();
}

export function getEquipeFormateursCount(): number {
  return getEquipeFormateurs().length;
}

export function getFormateursSessionPhotosPubliees(): readonly FormateurSessionPhoto[] {
  return FORMATEURS_SESSION_PHOTOS.filter((photo) => photo.accordEcrit === true);
}

/** Liste exacte des zones d’intervention — ordre `ACTIVE_SERVICE_AREAS`. */
export function formateursZonesExactesLabel(): string {
  return ACTIVE_SERVICE_AREAS.map((zone) =>
    zone.id === 'ile-de-france' ? 'Île-de-France' : zone.villePrincipale,
  ).join(', ');
}

export function getEquipeFormateurCarte(formateur: FormateurProfile): EquipeFormateurCarte {
  const formations = getFormateurAnimatedFormationLinks(formateur).map((item) => item.titre);
  return {
    id: formateur.id,
    nom: `${formateur.prenom} ${formateur.nom}`,
    experienceBtp: formateur.parcours,
    formationsAnimees: formations,
    zone: formatFormateurZonesLabel(getFormateurZonesIntervention(formateur)) || 'Île-de-France',
    profileHref: formateurPublicProfileHref(formateur),
    portrait: formateur.portrait,
  };
}

export const FORMATEURS_CHOIX_FORMATEUR = {
  heading: 'Comment nous choisissons votre formateur',
  sentences: [
    'Nous retenons un formateur de l’équipe selon le programme choisi, le métier des participants et la zone d’intervention.',
    'Chaque formateur est choisi pour ses compétences en intelligence artificielle et sa connaissance du BTP, telles qu’elles figurent sur son profil.',
    'L’intervenant d’une session précise est confirmé au cas par cas, en présentiel en Île-de-France et, sur demande, à Rennes, Nantes, Lyon ou Bordeaux.',
  ],
} as const;
