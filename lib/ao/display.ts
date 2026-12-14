import type { AoStatut } from '@/lib/ao/constants';

export function aoStatutLabel(statut: string): string {
  if (statut === 'en_cours') return 'En cours';
  if (statut === 'attribue') return 'Attribution';
  if (statut === 'cloture') return 'Clôturé';
  return statut;
}

export function aoStatutLabelLong(statut: string): string {
  if (statut === 'en_cours') return 'Avis en cours';
  if (statut === 'attribue') return 'Avis d’attribution';
  if (statut === 'cloture') return 'Avis clôturé';
  return statut;
}

export function aoStatutBadgeClass(statut: string): string {
  if (statut === 'en_cours') return 'bg-emerald-50 text-emerald-800 ring-emerald-200/80';
  if (statut === 'attribue') return 'bg-slate-100 text-slate-700 ring-slate-200/80';
  if (statut === 'cloture') return 'bg-amber-50 text-amber-900 ring-amber-200/80';
  return 'bg-slate-100 text-slate-700 ring-slate-200/80';
}

export function aoSourceLabel(source: string): string {
  if (source === 'boamp') return 'BOAMP';
  if (source === 'ted') return 'TED';
  if (source === 'decp') return 'DECP';
  return source;
}

/** Libellé de la colonne date selon le statut affiché. */
export function aoDateColumnLabel(statut: AoStatut | string | null | undefined): string {
  if (statut === 'attribue') return 'Notification';
  if (statut === 'cloture') return 'Date limite';
  return 'Date limite';
}

/** Date à afficher dans les listes (notification pour attributions). */
export function aoDateForList(avis: {
  statut: string;
  date_limite: string | null;
  date_publication: string | null;
}): string | null {
  if (avis.statut === 'attribue') {
    return avis.date_publication || avis.date_limite;
  }
  return avis.date_limite || avis.date_publication;
}
