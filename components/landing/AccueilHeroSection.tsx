import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CtaDevis } from '@/components/CtaDevis';
import { CtaVisio } from '@/components/CtaVisio';
import { HeroReassuranceBanner } from '@/components/landing/HeroReassuranceBanner';
import { LINKS } from '@/lib/internal-links';
import {
  ACCUEIL_HERO_EYEBROW,
  ACCUEIL_HERO_GEO,
  ACCUEIL_HERO_H1_LINE1,
  ACCUEIL_HERO_H1_LINE2,
  ACCUEIL_HERO_LEAD,
  getAccueilChoixMetierCards,
  getAccueilMoeFeatured,
} from '@/lib/accueil-config';
import { PHOTOS } from '@/lib/photos';
import styles from './accueil/AccueilVente.module.css';

const exemples: Record<string, string> = {
  dce: 'Lister les pièces à remettre et retrouver chaque exigence dans le dossier.',
  chantier: 'Transformer les notes de réunion en tableau des actions à suivre.',
  debuter: 'Rédiger une relance personnalisée à partir d’un devis resté sans réponse.',
};

export function AccueilHeroSection() {
  const photo = PHOTOS.accueilHeroEquipeBtp;
  return (
    <section id="accueil-hero" className={styles.hero} aria-labelledby="titre-accueil">
      <div className={styles.inner}>
        <p className={styles.kicker}>{ACCUEIL_HERO_EYEBROW}</p>
        <h1 id="titre-accueil" className={styles.heroTitle}>
          <span className={styles.heroTitleLine1}>{ACCUEIL_HERO_H1_LINE1}</span>
          {' '}
          <span className={styles.heroTitleLine2}>{ACCUEIL_HERO_H1_LINE2}</span>
        </h1>
        <div className={styles.heroCopy}>
          <p className={styles.lead}>{ACCUEIL_HERO_LEAD}</p>
          <p className={styles.heroGeo}>{ACCUEIL_HERO_GEO}</p>
          <div className={`${styles.actions} ${styles.heroActions}`}>
            <CtaDevis className={styles.mainBtn} />
            <CtaVisio
              src="accueil-hero"
              variant="secondary"
              className={styles.outline}
            />
          </div>
          <p className={styles.links}>
            <Link href={`${LINKS.formations}#catalogue-formations`}>Découvrir les formations</Link>
            <Link href={LINKS.formationIaIntraEntrepriseBtp}>Organiser une formation intra-entreprise</Link>
          </p>
        </div>
        <div className={styles.heroProof}>
          <HeroReassuranceBanner />
        </div>
        <div className={`${styles.heroMedia} ofc-media-frame overflow-hidden rounded-[12px]`}>
          <Image
            className={`${styles.heroImage} ofc-media-zoom`}
            src={photo.src}
            width={photo.width}
            height={photo.height}
            alt={photo.alt}
            priority
            fetchPriority="high"
            sizes="(max-width: 899px) 94vw, (max-width: 1280px) 44vw, 610px"
          />
        </div>
      </div>
    </section>
  );
}

export function AccueilChoixSection() {
  const choix = getAccueilChoixMetierCards();
  const moe = getAccueilMoeFeatured();
  return (
    <section id="accueil-formations-ia" className={styles.inner} aria-labelledby="accueil-formations-ia-title">
      <div id="formations-parcours" className={styles.heading}>
        <h2 id="accueil-formations-ia-title">Que voulez-vous faire avec l’IA ?</h2>
        <Link className={styles.textLink} href={LINKS.formations + '#catalogue-formations'}>
          Tout le catalogue <ArrowRight size={17} aria-hidden />
        </Link>
      </div>
      {moe ? (
        <Link
          href={moe.href}
          className={styles.featured}
          aria-labelledby="accueil-moe-featured-title"
        >
          <div>
            <p className={styles.kicker}>{moe.eyebrow}</p>
            <h3 id="accueil-moe-featured-title">{moe.title}</h3>
            <p>{moe.lead}</p>
          </div>
          <span className={styles.featuredFoot}>
            <span>{[moe.duree, moe.tarifLine].filter(Boolean).join(' · ')}</span>
            <span className={styles.featuredCta}>
              {moe.ctaLabel}
              <ArrowRight aria-hidden size={18} />
            </span>
          </span>
        </Link>
      ) : null}
      {choix.length > 0 && (
        <ul className={styles.cards} id="accueil-choix-metier">
          {choix.map((carte) => (
            <li key={carte.id}>
              <Link href={carte.href} className={styles.card}>
                <span className={styles.kicker}>{carte.theme}</span>
                <h3>{carte.task}</h3>
                <p>{exemples[carte.id] ?? carte.theme}</p>
                <span className={styles.cardFoot}>
                  <span>{[carte.duree, carte.tarifLine].filter(Boolean).join(' · ')}</span>
                  <ArrowRight aria-hidden size={19} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <Link className={styles.textLink} href={LINKS.datesEtLieux}>Voir les dates des sessions collectives</Link>
    </section>
  );
}
