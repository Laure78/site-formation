import type { RoiMetierId, RoiTacheBibliotheque } from '@/lib/simulateur-roi/types';

/** Bibliothèque indicative — aucun gain de temps n’est attribué automatiquement. */
export const ROI_TACHES_BIBLIOTHEQUE: readonly RoiTacheBibliotheque[] = [
  { id: 'dir-analyse-docs', metier: 'direction', libelle: 'Analyse de documents' },
  { id: 'dir-reunions', metier: 'direction', libelle: 'Préparation de réunions' },
  { id: 'dir-synthese', metier: 'direction', libelle: 'Synthèse d’informations' },
  { id: 'dir-reporting', metier: 'direction', libelle: 'Reporting' },
  { id: 'dir-procedures', metier: 'direction', libelle: 'Rédaction de procédures' },
  { id: 'cdt-cr', metier: 'conduite-travaux', libelle: 'Comptes rendus de chantier' },
  { id: 'cdt-cctp', metier: 'conduite-travaux', libelle: 'Analyse CCTP' },
  { id: 'cdt-actions', metier: 'conduite-travaux', libelle: 'Suivi des actions' },
  { id: 'cdt-ppsps', metier: 'conduite-travaux', libelle: 'Préparation des PPSPS' },
  { id: 'cdt-reserves', metier: 'conduite-travaux', libelle: 'Suivi des réserves' },
  { id: 'cdt-doe', metier: 'conduite-travaux', libelle: 'Constitution des DOE' },
  { id: 'ca-dce', metier: 'charge-affaires', libelle: 'Analyse DCE' },
  { id: 'ca-ccap', metier: 'charge-affaires', libelle: 'Analyse CCAP' },
  { id: 'ca-memoire', metier: 'charge-affaires', libelle: 'Mémoire technique' },
  { id: 'ca-devis', metier: 'charge-affaires', libelle: 'Préparation des devis' },
  { id: 'ca-relances', metier: 'charge-affaires', libelle: 'Relances commerciales' },
  { id: 'moe-pieces', metier: 'maitrise-oeuvre', libelle: 'Analyse des pièces écrites' },
  { id: 'moe-cctp', metier: 'maitrise-oeuvre', libelle: 'Assistance à la rédaction des CCTP' },
  { id: 'moe-offres', metier: 'maitrise-oeuvre', libelle: 'Analyse des offres' },
  { id: 'moe-cr', metier: 'maitrise-oeuvre', libelle: 'Comptes rendus' },
  { id: 'moe-opr', metier: 'maitrise-oeuvre', libelle: 'OPR' },
  { id: 'moe-reserves', metier: 'maitrise-oeuvre', libelle: 'Suivi des réserves' },
  { id: 'sup-mails', metier: 'fonctions-support', libelle: 'Courriers et emails' },
  { id: 'sup-relances', metier: 'fonctions-support', libelle: 'Relances' },
  { id: 'sup-admin', metier: 'fonctions-support', libelle: 'Traitement administratif' },
  { id: 'sup-heures', metier: 'fonctions-support', libelle: 'Relevés d’heures' },
  { id: 'sup-paie', metier: 'fonctions-support', libelle: 'Préparation de données pour la paie' },
  { id: 'sup-synthese', metier: 'fonctions-support', libelle: 'Synthèse de documents' },
];

export const ROI_METIERS: readonly { id: RoiMetierId; libelle: string }[] = [
  { id: 'direction', libelle: 'Direction / dirigeants' },
  { id: 'conduite-travaux', libelle: 'Conducteurs de travaux' },
  { id: 'charge-affaires', libelle: 'Chargés d’affaires' },
  { id: 'maitrise-oeuvre', libelle: 'Maîtres d’œuvre et AMO bâtiment' },
  { id: 'fonctions-support', libelle: 'Fonctions support / assistantes' },
  { id: 'autre', libelle: 'Autre (RH, études…)' },
];

export function tachesPourMetier(metier: RoiMetierId): readonly RoiTacheBibliotheque[] {
  return ROI_TACHES_BIBLIOTHEQUE.filter((item) => item.metier === metier);
}
