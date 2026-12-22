import {
  EXERCICE_CR_META,
  EXERCICE_CR_NOTES_AFFICHEES,
} from '@/lib/accueil-exercice-cr-chantier';
import styles from './AccueilExerciceCrChantier.module.css';

export function AccueilExerciceNotesCard() {
  return (
    <article className={styles.notesCard}>
      <h3>Avant l’IA — Les notes du conducteur de travaux</h3>
      <p className={styles.mention}>Cas fictif</p>
      <dl className={styles.meta}>
        <div>
          <dt className={styles.srOnly}>Opération</dt>
          <dd>Opération : {EXERCICE_CR_META.operation}</dd>
        </div>
        <div>
          <dt className={styles.srOnly}>Programme</dt>
          <dd>Programme : {EXERCICE_CR_META.programme}</dd>
        </div>
        <div>
          <dt className={styles.srOnly}>Bâtiment</dt>
          <dd>Bâtiment : {EXERCICE_CR_META.batiment}</dd>
        </div>
        <div>
          <dt className={styles.srOnly}>Réunion</dt>
          <dd>Réunion de chantier : {EXERCICE_CR_META.reunionLabel}</dd>
        </div>
        <div>
          <dt className={styles.srOnly}>Document</dt>
          <dd>Document : {EXERCICE_CR_META.document}</dd>
        </div>
      </dl>
      <p className={styles.notes}>{EXERCICE_CR_NOTES_AFFICHEES}</p>
    </article>
  );
}
