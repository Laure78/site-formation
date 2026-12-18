import Link from 'next/link';
import { CtaVisio } from '@/components/CtaVisio';
import { SECTION_BLEUE_EQUIPE } from '@/data/section-bleue-equipe';
import { LINKS } from '@/lib/internal-links';
import styles from './AccueilSectionBleueEquipe.module.css';

/** Section bleue pleine — conversion équipe + lien catalogue. */
export function AccueilSectionBleueEquipe() {
  return (
    <section
      className={styles.section}
      id="accueil-formation-equipe"
      aria-labelledby="accueil-formation-equipe-title"
    >
      <div className={styles.glow} aria-hidden />
      <div className={styles.inner}>
        <div className={styles.card}>
          <h2 id="accueil-formation-equipe-title" className={styles.title}>
            {SECTION_BLEUE_EQUIPE.title}
          </h2>

          <ol className={styles.list}>
            {SECTION_BLEUE_EQUIPE.items.map((item) => (
              <li key={item.id} className={styles.item}>
                <span className={styles.num} aria-hidden>
                  {item.id}
                </span>
                <div className={styles.itemCopy}>
                  <p className={styles.itemTitle}>{item.title}</p>
                  <p className={styles.itemBody}>{item.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className={styles.actions}>
            <CtaVisio
              src="accueil-section-bleue"
              className={styles.primaryBtn}
            />
            <Link href={LINKS.formations} className={styles.catalogLink}>
              Voir le catalogue →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
