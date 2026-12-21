import type { AoStatut } from '@/lib/ao/constants';

/** Date ISO → français long (« 21 décembre 2026 »). */
export function formatDateFr(iso: string | null | undefined): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso.slice(0, 10);
  return d.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/** Remplace les dates ISO dans un texte (résumé) par le format français. */
export function formatResumeDatesFr(resume: string): string {
  return resume.replace(
    /\b(\d{4}-\d{2}-\d{2})(?:[T\s][0-9:.+-]+Z?)?\b/g,
    (raw, day: string) => {
      const formatted = formatDateFr(day);
      return formatted === '—' ? raw : formatted;
    }
  );
}

/** Badge urgence avant date limite (jours calendaires restants). */
export function aoUrgenceLimite(
  dateLimite: string | null | undefined,
  now: Date = new Date()
): 'j3' | 'j7' | null {
  if (!dateLimite) return null;
  const lim = new Date(dateLimite);
  if (Number.isNaN(lim.getTime())) return null;
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const end = new Date(lim.getFullYear(), lim.getMonth(), lim.getDate());
  const days = Math.round((end.getTime() - start.getTime()) / 86_400_000);
  if (days < 0) return null;
  if (days <= 3) return 'j3';
  if (days <= 7) return 'j7';
  return null;
}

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
  // Ne jamais substituer la date de publication à une échéance inconnue.
  return avis.date_limite;
}
