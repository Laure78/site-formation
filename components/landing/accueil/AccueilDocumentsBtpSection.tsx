import { AnimationDocumentsBTP } from '@/components/landing/accueil/AnimationDocumentsBTP';
import vente from '@/components/landing/accueil/AccueilVente.module.css';
import styles from './AccueilDocumentsBtpSection.module.css';

export function AccueilDocumentsBtpSection() {
  return (
    <section
      id="accueil-documents-btp"
      className={`${vente.inner} ${styles.section}`}
      aria-labelledby="accueil-documents-btp-title"
    >
      <div className={styles.grid}>
        <div className={styles.copy}>
          <h2 id="accueil-documents-btp-title">De la demande au document relu</h2>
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
    </section>
  );
}
