import Image from 'next/image';
import Link from 'next/link';
import { ExternalLinkAnchor } from '@/components/ExternalLink';
import { QualiopiBadge } from '@/components/QualiopiLogo';
import { GoogleWordmark } from '@/components/landing/GoogleWordmark';
import {
  HERO_REASSURANCE_FRANCE_NUM,
  HERO_REASSURANCE_GOOGLE,
  HERO_REASSURANCE_LINKS,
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

/** Bande compacte de réassurance sous le hero — preuves sourcées uniquement. */
export function HeroReassuranceBanner() {
  const google = HERO_REASSURANCE_GOOGLE;
  const satisfaction = HERO_REASSURANCE_SATISFACTION;
  const qualiopi = HERO_REASSURANCE_QUALIOPI;
  const franceNum = HERO_REASSURANCE_FRANCE_NUM;
  const links = HERO_REASSURANCE_LINKS;

  return (
    <aside className={styles.banner} aria-label="Preuves et garanties">
      <div className={styles.band}>
        <ExternalLinkAnchor
          href={google.href}
          className={styles.googleLink}
          aria-label={google.ariaLabel}
          title="Consulter les avis Google de l’organisme Laure Olivié"
        >
          <GoogleWordmark className={styles.googleWordmark} />
          <GoogleStars rating={google.rating} />
          <span className={styles.line}>{google.lineLabel}</span>
        </ExternalLinkAnchor>

        <Link href={satisfaction.href} className={styles.satisfactionLink}>
          {satisfaction.lineLabel}
        </Link>

        <div className={styles.badges}>
          {qualiopi.visible ? (
            <Link
              href={qualiopi.href}
              className={styles.badgeLink}
              title="Certification Qualiopi — actions de formation"
            >
              <QualiopiBadge className={styles.qualiopiBadge} />
            </Link>
          ) : null}
          <ExternalLinkAnchor
            href={franceNum.href}
            className={styles.badgeLink}
            title="Fiche Activateur France Num — Laure Olivié"
          >
            <Image
              src={franceNum.logo.src}
              alt={franceNum.logo.alt}
              width={franceNum.logo.width}
              height={franceNum.logo.height}
              className={styles.franceNumLogo}
              sizes="48px"
              loading="lazy"
            />
          </ExternalLinkAnchor>
        </div>
      </div>

      <p className={styles.links}>
        <Link href={links.avisClients.href}>{links.avisClients.label}</Link>
        <Link href={links.certificatQualiopi.href}>{links.certificatQualiopi.label}</Link>
      </p>
    </aside>
  );
}
