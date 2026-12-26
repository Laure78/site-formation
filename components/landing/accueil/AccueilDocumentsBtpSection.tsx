import { AnimationDocumentsBTP } from '@/components/landing/accueil/AnimationDocumentsBTP';
import { OFC_SECTION_INNER } from '@/lib/ofc-section-classes';
import styles from './AccueilDocumentsBtpSection.module.css';

export function AccueilDocumentsBtpSection() {
  return (
    <section
      id="accueil-documents-btp"
      className={`${styles.section} ofc-px`}
      aria-labelledby="accueil-documents-btp-title"
    >
      <div className={`${OFC_SECTION_INNER} ${styles.inner}`}>
        <div className={styles.grid}>
          <div className={styles.copy}>
            <h2 id="accueil-documents-btp-title" className={styles.title}>
              De la demande au document relu
            </h2>
            <ol className={styles.list}>
              <li>Vous décrivez le document dont vous avez besoin.</li>
              <li>L’IA prépare une première version.</li>
              <li>Votre équipe vérifie, corrige et valide.</li>
            </ol>
          </div>
          <div className={styles.visual}>
            <AnimationDocumentsBTP />
            <p className={styles.note}>
              Exemples fictifs. L’IA peut se tromper : chaque document doit être relu par un professionnel.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
