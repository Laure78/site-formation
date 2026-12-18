import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CtaDevis } from '@/components/CtaDevis';
import { AccueilHeroPreuvesBar } from '@/components/landing/accueil/AccueilHeroPreuvesBar';
import { HeroWordReveal } from '@/components/motion/HeroWordReveal';
import { Reveal } from '@/components/motion/Reveal';
import { contactDevisHref } from '@/lib/contact-href';
import { LINKS } from '@/lib/internal-links';
import {
  ACCUEIL_HERO_EYEBROW,
  ACCUEIL_HERO_H1,
  ACCUEIL_HERO_LEAD,
  getAccueilChoixMetierCards,
  getAccueilMoeFeatured,
} from '@/lib/accueil-config';
import { ACCUEIL_HERO_METIER_PILLS } from '@/data/accueil-hero';
import { formatAnneesExperienceBTPCourt } from '@/lib/data/indicateurs-resultats';
import { PHOTOS } from '@/lib/photos';
import styles from './accueil/AccueilVente.module.css';

const exemples: Record<string, string> = {
  dce: 'Lister les pièces à remettre et retrouver chaque exigence dans le dossier.',
  chantier: 'Transformer les notes de réunion en tableau des actions à suivre.',
  debuter: 'Rédiger une relance personnalisée à partir d’un devis resté sans réponse.',
};

/** Découpe le H1 pour colorer « pour le BTP » sans changer le texte. */
function splitHeroH1(h1: string): { before: string; accent: string } {
  const marker = ' pour le BTP';
  const idx = h1.lastIndexOf(marker);
  if (idx === -1) return { before: h1, accent: '' };
  return { before: h1.slice(0, idx), accent: h1.slice(idx + 1) };
}

export function AccueilHeroSection() {
  const photo = PHOTOS.studioLight;
  const { before, accent } = splitHeroH1(ACCUEIL_HERO_H1);
  const beforeWords = before.trim().split(/\s+/).filter(Boolean).length;

  return (
    <section id="accueil-hero" className={styles.hero} aria-labelledby="titre-accueil">
      <div className={styles.inner}>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <ul className={styles.metierPills} aria-label="Métiers concernés">
              {ACCUEIL_HERO_METIER_PILLS.map((label) => (
                <li key={label}>
                  <span className={styles.metierPill}>{label}</span>
                </li>
              ))}
            </ul>

            <p className={styles.kicker}>{ACCUEIL_HERO_EYEBROW}</p>

            <h1 id="titre-accueil" className={styles.heroTitle}>
              <HeroWordReveal text={before.trim()} />
              {accent ? (
                <>
                  {' '}
                  <HeroWordReveal
                    text={accent}
                    delay={beforeWords * 0.06}
                    wordClassName={styles.heroTitleAccent}
                  />
                </>
              ) : null}
            </h1>

            <p className={styles.lead}>{ACCUEIL_HERO_LEAD}</p>

            <div className={styles.actions}>
              <CtaDevis
                className={`${styles.mainBtn} ${styles.heroPrimaryBtn}`}
                href={contactDevisHref({ src: 'accueil-hero' })}
              />
              <Link
                className={`${styles.outline} ${styles.heroSecondaryBtn}`}
                href="#accueil-formations-ia"
                data-cta="voir-formations"
              >
                Voir les formations
              </Link>
            </div>

            <AccueilHeroPreuvesBar />

            <p className={styles.signature}>
              <Link href="#accueil-experience-terrain">Laure Olivié</Link>
              {' · '}
              {formatAnneesExperienceBTPCourt()} dans le BTP
              {' · '}
              Ancienne dirigeante d’une entreprise de travaux publics
            </p>
          </div>

          <div className={styles.heroMedia}>
            <Image
              className={styles.heroImage}
              src={photo.src}
              width={photo.width}
              height={photo.height}
              alt={photo.alt}
              priority
              fetchPriority="high"
              sizes="(max-width: 899px) 72vw, (max-width: 1250px) 40vw, 480px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function AccueilChoixSection() {
  const choix = getAccueilChoixMetierCards();
  const moe = getAccueilMoeFeatured();
  return (
    <section
      id="accueil-formations-ia"
      className={styles.inner}
      aria-labelledby="accueil-formations-ia-title"
    >
      <div id="formations-parcours" className={styles.heading}>
        <h2 id="accueil-formations-ia-title">Que voulez-vous faire avec l’IA ?</h2>
        <Link className={styles.textLink} href={LINKS.formations + '#catalogue-formations'}>
          Tout le catalogue <ArrowRight size={17} aria-hidden />
        </Link>
      </div>
      {moe ? (
        <Reveal>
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
              <span className={styles.cardPill}>
                {[moe.duree, moe.tarifLine].filter(Boolean).join(' · ')}
              </span>
              <span className={styles.featuredCta}>
                {moe.ctaLabel}
                <ArrowRight aria-hidden size={18} />
              </span>
            </span>
          </Link>
        </Reveal>
      ) : null}
      {choix.length > 0 && (
        <ul className={styles.cards} id="accueil-choix-metier">
          {choix.map((carte, index) => {
            const meta = [carte.duree, carte.tarifLine].filter(Boolean).join(' · ');
            return (
              <Reveal key={carte.id} as="li" delay={0.08 * index}>
                <Link href={carte.href} className={styles.card}>
                  <span className={styles.kicker}>{carte.theme}</span>
                  <h3>{carte.task}</h3>
                  <p>{exemples[carte.id] ?? carte.theme}</p>
                  <span className={styles.cardFoot}>
                    {meta ? <span className={styles.cardPill}>{meta}</span> : null}
                    <ArrowRight aria-hidden size={19} className={styles.cardArrow} />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      )}
      <Link className={styles.textLink} href={LINKS.datesEtLieux}>
        Voir les dates des sessions inter
      </Link>
    </section>
  );
}
