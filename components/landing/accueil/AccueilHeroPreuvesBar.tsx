'use client';

import Image from 'next/image';
import { CountUp } from '@/components/motion/CountUp';
import {
  ACCUEIL_HERO_GOOGLE_RATING,
  ACCUEIL_HERO_PROFESSIONNELS_FORMES,
} from '@/data/accueil-hero';
import { indicateursResultats } from '@/lib/data/indicateurs-resultats';
import { PHOTOS } from '@/lib/photos';
import styles from './AccueilVente.module.css';

function StarRow({ note }: { note: number }) {
  const full = Math.round(note);
  return (
    <span className={styles.proofStars} aria-hidden>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < full ? styles.proofStarOn : styles.proofStarOff}>
          ★
        </span>
      ))}
    </span>
  );
}

/**
 * Barre de preuves sous les CTA hero — 3 colonnes quand les données sont disponibles.
 * Google / volume formés : n’affichent rien tant que les valeurs restent null (pas d’invention).
 */
export function AccueilHeroPreuvesBar() {
  const noteSatisfaction = indicateursResultats.noteSatisfaction;
  const googleReady =
    ACCUEIL_HERO_GOOGLE_RATING.note != null && ACCUEIL_HERO_GOOGLE_RATING.avisCount != null;
  const formesReady = ACCUEIL_HERO_PROFESSIONNELS_FORMES != null;
  const qualiopi = PHOTOS.qualiopiLogoOfficiel;

  return (
    <ul className={styles.proofBar} aria-label="Preuves et garanties">
      {googleReady ? (
        <li className={styles.proofCell}>
          <StarRow note={ACCUEIL_HERO_GOOGLE_RATING.note!} />
          <p className={styles.proofValue}>
            <CountUp
              to={ACCUEIL_HERO_GOOGLE_RATING.note!}
              decimals={1}
              duration={1200}
              suffix="/5"
            />
          </p>
          <p className={styles.proofLabel}>
            <CountUp to={ACCUEIL_HERO_GOOGLE_RATING.avisCount!} duration={1200} /> avis Google
          </p>
        </li>
      ) : null}

      <li className={styles.proofCell}>
        <Image
          src={qualiopi.src}
          alt={qualiopi.alt}
          width={qualiopi.width}
          height={qualiopi.height}
          className={styles.proofQualiopi}
          sizes="120px"
          loading="lazy"
        />
        <p className={styles.proofLabel}>Actions de formation</p>
      </li>

      <li className={styles.proofCell}>
        <p className={styles.proofValue}>
          <CountUp to={noteSatisfaction} decimals={2} duration={1200} suffix="/5" />
        </p>
        <p className={styles.proofLabel}>de satisfaction</p>
        {formesReady ? (
          <p className={styles.proofLabel}>
            <CountUp to={ACCUEIL_HERO_PROFESSIONNELS_FORMES!} duration={1200} /> professionnels
            formés
          </p>
        ) : null}
      </li>
    </ul>
  );
}
