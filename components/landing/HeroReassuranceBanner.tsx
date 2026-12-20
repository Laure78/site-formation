import Image from 'next/image';
import Link from 'next/link';
import { ExternalLinkAnchor } from '@/components/ExternalLink';
import { ClientsLogosMarquee } from '@/components/landing/ClientsLogosMarquee';
import { GoogleWordmark } from '@/components/landing/GoogleWordmark';
import {
  HERO_REASSURANCE_FRANCE_NUM,
  HERO_REASSURANCE_GOOGLE,
  HERO_REASSURANCE_QUALIOPI,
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

/** Bandeau de réassurance du hero — preuves sourcées uniquement. */
export function HeroReassuranceBanner() {
  const google = HERO_REASSURANCE_GOOGLE;
  const qualiopi = HERO_REASSURANCE_QUALIOPI;
  const franceNum = HERO_REASSURANCE_FRANCE_NUM;

  return (
    <aside className={styles.banner} aria-label="Preuves et garanties">
      <ul className={`${styles.grid}${qualiopi.visible ? ` ${styles.gridThree}` : ''}`}>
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
      </ul>
      <ClientsLogosMarquee placement="block" />
    </aside>
  );
}
