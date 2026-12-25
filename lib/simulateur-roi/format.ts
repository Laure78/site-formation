/**
 * Affichage — jamais réinjecté dans les totaux.
 */

const EURO = new Intl.NumberFormat('fr-FR', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

const EURO_CENTIMES = new Intl.NumberFormat('fr-FR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const HEURES = new Intl.NumberFormat('fr-FR', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

const POURCENT = new Intl.NumberFormat('fr-FR', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

export function formatEuro(centimes: number): string {
  const euros = centimes / 100;
  const formatted = centimes % 100 === 0 ? EURO.format(euros) : EURO_CENTIMES.format(euros);
  return `${formatted} €`;
}

export function formatHeures(heures: number): string {
  return `${HEURES.format(heures)} h`;
}

export function formatPourcent(valeur: number | null): string {
  if (valeur == null || !Number.isFinite(valeur)) return 'Non calculable';
  return `${POURCENT.format(valeur)} %`;
}

export function formatMois(valeur: number | null): string {
  if (valeur == null || !Number.isFinite(valeur)) {
    return 'Équilibre non atteint avec ces hypothèses';
  }
  return `${POURCENT.format(valeur)} mois`;
}

export const METIER_LIBELLES: Record<string, string> = {
  direction: 'Direction',
  'conduite-travaux': 'Conduite de travaux',
  'charge-affaires': 'Chargés d’affaires',
  'maitrise-oeuvre': 'Maîtrise d’œuvre et AMO bâtiment',
  'fonctions-support': 'Fonctions support',
  autre: 'Autre métier',
};
