/**
 * Formatage monétaire — affichage uniquement.
 * Les totaux restent en centimes entiers jusqu’à l’affichage.
 */

const NOMBRE_ENTIER = new Intl.NumberFormat('fr-FR', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const NOMBRE_CENTIMES = new Intl.NumberFormat('fr-FR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** Arrondi d’affichage au centime le plus proche — ne jamais réinjecter dans un total. */
export function arrondirCentimesAffichage(valeur: number): number {
  return Math.round(valeur);
}

export function formatEuroHtFromCentimes(
  centimes: number,
  options?: { forceCentimes?: boolean },
): string {
  const force = options?.forceCentimes === true || centimes % 100 !== 0;
  const formatted = force
    ? NOMBRE_CENTIMES.format(centimes / 100)
    : NOMBRE_ENTIER.format(centimes / 100);
  return `${formatted} € HT`;
}

export function formatEuroHtFromCentimesArrondis(centimesExact: number): string {
  return formatEuroHtFromCentimes(arrondirCentimesAffichage(centimesExact), {
    forceCentimes: true,
  });
}

export function libelleParticipant(count: number): string {
  return count <= 1 ? 'participant' : 'participants';
}

export function libelleCollaborateur(count: number): string {
  return count <= 1 ? 'collaborateur' : 'collaborateurs';
}

export function libelleHeure(count: number): string {
  return count <= 1 ? 'heure' : 'heures';
}

export function libelleGroupe(count: number): string {
  return count <= 1 ? 'groupe' : 'groupes';
}
