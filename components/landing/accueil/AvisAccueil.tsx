import Link from 'next/link';
import { getAvisAccueilReviews } from '@/data/googleReviews';
import { GoogleGLogo } from '@/components/avis-clients/GoogleGLogo';
import { StarRating } from '@/components/avis-clients/StarRating';
import {
  GOOGLE_PROFILE_PUBLIC_CONSULTATION,
  formatGoogleConsultationDateFr,
} from '@/lib/avis-clients-google-public';
import { formatNumberFr } from '@/lib/format-number-fr';
import { LINKS } from '@/lib/internal-links';
import styles from './AvisAccueil.module.css';

function formatExtraitAffiche(fullText: string, extrait: string): string {
  const start = fullText.indexOf(extrait);
  const prefix = start > 0 ? '(…) ' : '';
  const suffix = start >= 0 && start + extrait.length < fullText.length ? ' (…)' : '';
  return `${prefix}${extrait}${suffix}`;
}

/** 3 avis Google d’accueil — catalogue `/avis-clients`, sans balisage Review. */
export function AvisAccueil() {
  const reviews = getAvisAccueilReviews();
  if (reviews.length === 0) return null;

  const { rating, userRatingsTotal, consultedAtIso } = GOOGLE_PROFILE_PUBLIC_CONSULTATION;
  const dateReleve = formatGoogleConsultationDateFr(consultedAtIso);

  return (
    <section className={styles.section} aria-labelledby="avis-accueil-title">
      <div className={styles.inner}>
        <h2 id="avis-accueil-title" className={styles.title}>
          Ce qu’en disent les participants
        </h2>
        <div className={styles.meta}>
          <GoogleGLogo size={18} />
          <span className={styles.rating}>
            {formatNumberFr(rating, 1)}/5
            <StarRating rating={rating} size={16} />
          </span>
          <span>
            {userRatingsTotal} avis Google · relevé le {dateReleve}
          </span>
        </div>

        <ul className={styles.grid}>
          {reviews.map((review) => {
            const extrait = review.extraitAccueil?.trim() ?? '';
            const subtitle = [review.optionalRole, review.date].filter(Boolean).join(' · ');
            return (
              <li key={review.id}>
                <article className={styles.card}>
                  <header className={styles.cardHead}>
                    <div>
                      <p className={styles.author}>{review.author}</p>
                      <p className={styles.roleDate}>{subtitle}</p>
                    </div>
                    <StarRating rating={review.rating} size={14} />
                  </header>
                  <blockquote className={styles.quote}>
                    « {formatExtraitAffiche(review.text, extrait)} »
                  </blockquote>
                </article>
              </li>
            );
          })}
        </ul>

        <p className={styles.footer}>
          <Link href={LINKS.avisClients} className={styles.link}>
            Lire tous les avis
          </Link>
        </p>
      </div>
    </section>
  );
}
