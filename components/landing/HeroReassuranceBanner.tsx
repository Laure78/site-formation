import Image from 'next/image';
import Link from 'next/link';
import { ExternalLinkAnchor } from '@/components/ExternalLink';
import { GoogleWordmark } from '@/components/landing/GoogleWordmark';
import {
  HERO_REASSURANCE_EXPERIENCE,
  HERO_REASSURANCE_FRANCE_NUM,
  HERO_REASSURANCE_GOOGLE,
  HERO_REASSURANCE_PRESENTIEL,
  HERO_REASSURANCE_QUALIOPI,
  HERO_REASSURANCE_SATISFACTION,
} from '@/lib/hero-reassurance-banner';
import styles from './HeroReassuranceBanner.module.css';

function GoogleStars({ rating }: { rating: number }) {
  const fill = Math.max(0, Math.min(5, rating / 5));
  return (
    <span className={styles.stars} aria-hidden="true">
      {Array.from({ length: 5 }, (_, index) => {
        const starFill = Math.max(0, Math.min(1, fill * 5 - index));
        return (
          <span key={index} className={styles.star}>
            <span className={styles.starBase}>★</span>
            <span className={styles.starFill} style={{ width: `${starFill * 100}%` }}>
              ★
            </span>
          </span>
        );
      })}
    </span>
  );
}

/** Bandeau de réassurance du hero — grille 3×2, preuves sourcées uniquement. */
export function HeroReassuranceBanner() {
  const google = HERO_REASSURANCE_GOOGLE;
  const qualiopi = HERO_REASSURANCE_QUALIOPI;
  const franceNum = HERO_REASSURANCE_FRANCE_NUM;
  const experience = HERO_REASSURANCE_EXPERIENCE;
  const presentiel = HERO_REASSURANCE_PRESENTIEL;
  const satisfaction = HERO_REASSURANCE_SATISFACTION;

  return (
    <aside className={styles.banner} aria-label="Preuves et garanties">
      <ul className={styles.grid}>
        <li className={styles.cell}>
          <ExternalLinkAnchor
            href={google.href}
            className={styles.googleLink}
            title="Consulter les avis Google de l’organisme Laure Olivié"
          >
            <span className={styles.googleBrand}>
              <GoogleWordmark className={styles.googleWordmark} />
              <span className={styles.kicker}>Avis clients</span>
            </span>
            <span className={styles.googleMeta}>
              <span className={styles.figure}>{google.ratingLabel}</span>
              <GoogleStars rating={google.rating} />
              <span className={styles.figureSm}>{google.avisLabel}</span>
              <span className={styles.kicker}>Google</span>
            </span>
          </ExternalLinkAnchor>
        </li>

        {qualiopi.visible ? (
          <li className={`${styles.cell} ${styles.cellCenter}`}>
            <Link
              href={qualiopi.href}
              className={styles.logoLink}
              title="Certification Qualiopi — actions de formation"
            >
              <Image
                src={qualiopi.logo.src}
                alt={qualiopi.logo.alt}
                width={qualiopi.logo.width}
                height={qualiopi.logo.height}
                className={styles.qualiopiLogo}
                sizes="(max-width: 767px) 46vw, (max-width: 1023px) 42vw, 240px"
                loading="eager"
              />
            </Link>
          </li>
        ) : null}

        <li className={`${styles.cell} ${styles.cellCenter}`}>
          <ExternalLinkAnchor
            href={franceNum.href}
            className={styles.logoLink}
            title="Fiche Activateur France Num — Laure Olivié"
          >
            <Image
              src={franceNum.logo.src}
              alt={franceNum.logo.alt}
              width={franceNum.logo.width}
              height={franceNum.logo.height}
              className={styles.franceNumLogo}
              sizes="(max-width: 767px) 30vw, 128px"
              loading="eager"
            />
          </ExternalLinkAnchor>
        </li>

        <li className={styles.cell}>
          <p className={styles.stat}>
            <span className={styles.figure}>{experience.value}</span>
            <span className={styles.statLabel}>{experience.label}</span>
            <span className={styles.srOnly}>{experience.accessibleName}</span>
          </p>
        </li>

        <li className={styles.cell}>
          <p className={styles.stat}>
            <span className={styles.figure}>{presentiel.value}</span>
            <span className={styles.statLabel}>{presentiel.label}</span>
          </p>
        </li>

        <li className={styles.cell}>
          <Link href={satisfaction.href} className={styles.statLink}>
            <span className={styles.stat}>
              <span className={styles.figure}>{satisfaction.value}</span>
              <span className={styles.statCopy}>
                <span className={styles.statLabel}>{satisfaction.label}</span>
                <span className={styles.statDetail}>{satisfaction.detail}</span>
              </span>
            </span>
          </Link>
        </li>
      </ul>
    </aside>
  );
}
