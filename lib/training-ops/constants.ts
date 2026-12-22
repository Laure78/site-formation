import type {
  ChecklistItemStatus,
  DocumentCategory,
  TrainingModality,
  TrainingSessionStatus,
} from '@/lib/training-ops/types';

export const SESSION_STATUS_LABELS: Record<TrainingSessionStatus, string> = {
  brouillon: 'Brouillon',
  a_preparer: 'En préparation',
  planifiee: 'Planifiée',
  confirmee: 'Confirmée (publiée sur le site)',
  en_cours: 'En cours',
  terminee: 'Terminée — à clôturer',
  cloturee: 'Clôturée',
  annulee: 'Annulée',
};

export const ATTENDANCE_STATUS_LABELS: Record<
  import('@/lib/training-ops/types').AttendanceStatus,
  string
> = {
  a_renseigner: 'Non renseigné',
  present: 'Présent',
  absent: 'Absent',
  partiel: 'Partiel',
};

export const SESSION_STATUS_TONES: Record<
  TrainingSessionStatus,
  'slate' | 'amber' | 'blue' | 'emerald' | 'violet' | 'red'
> = {
  brouillon: 'slate',
  a_preparer: 'amber',
  planifiee: 'blue',
  confirmee: 'emerald',
  en_cours: 'violet',
  terminee: 'emerald',
  cloturee: 'slate',
  annulee: 'red',
};

/** Libellés historiques inclus pour les sessions déjà enregistrées. Création : présentiel uniquement. */
export const MODALITY_LABELS: Record<TrainingModality, string> = {
  presentiel: 'Présentiel',
  distanciel: 'Distanciel (historique)',
  hybride: 'Hybride (historique)',
};

export const SESSION_CREATE_MODALITIES: TrainingModality[] = ['presentiel'];

export const CHECKLIST_STATUS_LABELS: Record<ChecklistItemStatus, string> = {
  a_faire: 'À faire',
  en_attente: 'En attente',
  incomplet: 'Incomplet',
  complet: 'Complet',
  non_applicable: 'Non applicable',
};

export const DOCUMENT_CATEGORY_LABELS: Record<DocumentCategory, string> = {
  convention: 'Convention',
  programme: 'Programme',
  convocation: 'Convocation',
  emargement: 'Feuille d’émargement',
  evaluation: 'Évaluation',
  bilan_formateur: 'Bilan formateur',
  attestation: 'Attestation',
  certificat: 'Certificat',
  facture: 'Facture',
  document_client: 'Document client',
  autre: 'Autre document',
};

export const SESSION_TABS = [
  { id: 'overview', label: '01 Vue d’ensemble' },
  { id: 'planning', label: '02 Informations pratiques' },
  { id: 'formateur', label: '03 Formateur' },
  { id: 'participants', label: '04 Participants' },
  { id: 'invitations', label: '05 Invitations' },
  { id: 'programme', label: '06 Programme' },
  { id: 'supports', label: '07 Ressources' },
  { id: 'emargements', label: '08 Présences' },
  { id: 'evaluations', label: '09 Évaluations' },
  { id: 'satisfaction', label: '10 Satisfaction' },
  { id: 'documents', label: '11 Documents' },
  { id: 'bilan', label: '12 Bilan' },
  { id: 'attestations', label: 'Attestations' },
  { id: 'suivi', label: 'Suivi administratif' },
  { id: 'historique', label: 'Historique' },
] as const;
