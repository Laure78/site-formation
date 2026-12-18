'use client';

import { useId, useState } from 'react';
import {
  TEMOIGNAGES_SECTION,
  temoignages,
  type TemoignageAccueil,
} from '@/data/temoignages';
import styles from './AccueilTemoignagesSection.module.css';

function StarRow({ note }: { note: number }) {
  const full = Math.max(0, Math.min(5, Math.round(note)));
  return (
    <span className={styles.stars} aria-label={`${note} sur 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < full ? styles.starOn : styles.starOff} aria-hidden>
          ★
        </span>
      ))}
    </span>
  );
}

function TemoignageCard({ avis }: { avis: TemoignageAccueil }) {
  const [expanded, setExpanded] = useState(false);
  const excerptId = useId();
  const needsToggle = avis.extrait.length > 180;

  return (
    <article className={styles.card}>
      <div className={styles.cardTop}>
        <StarRow note={avis.note} />
        <time className={styles.date}>{avis.date}</time>
      </div>
      <h3 className={styles.cardTitle}>{avis.titre}</h3>
      <p
        id={excerptId}
        className={`${styles.excerpt} ${expanded ? styles.excerptOpen : styles.excerptClamp}`}
      >
        {avis.extrait}
      </p>
      {needsToggle ? (
        <button
          type="button"
          className={styles.moreBtn}
          aria-expanded={expanded}
          aria-controls={excerptId}
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? 'Voir moins' : 'Voir plus'}
        </button>
      ) : null}
      <p className={styles.author}>
        {avis.prenom} {avis.initiale}.
      </p>
    </article>
  );
}

/** Grille d’avis fixe — pas de défilement auto. Masquée si `temoignages` est vide. */
export function AccueilTemoignagesSection() {
  if (temoignages.length === 0) {
    return null;
  }

  return (
    <section
      className={styles.section}
      id="accueil-temoignages"
      aria-labelledby="accueil-temoignages-title"
    >
      <div className={styles.inner}>
        <p className={styles.eyebrow}>{TEMOIGNAGES_SECTION.eyebrow}</p>
        <h2 id="accueil-temoignages-title" className={styles.title}>
          {TEMOIGNAGES_SECTION.title}
        </h2>
        <div className={styles.grid}>
          {temoignages.map((avis) => (
            <TemoignageCard key={avis.id} avis={avis} />
          ))}
        </div>
      </div>
    </section>
  );
}
