import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CtaVisio } from '@/components/CtaVisio';
import { DisclaimerGains } from '@/components/formation/DisclaimerGains';
import { HeroReassuranceBanner } from '@/components/landing/HeroReassuranceBanner';
import { LINKS } from '@/lib/internal-links';
import {
  ACCUEIL_CAS_CLIENT_SLUGS,
  ACCUEIL_HERO_ACCROCHE,
  ACCUEIL_HERO_EYEBROW,
  ACCUEIL_HERO_GEO,
  ACCUEIL_HERO_H1,
  ACCUEIL_HERO_LEAD,
  getAccueilChoixMetierCards,
  getAccueilMoeFeatured,
} from '@/lib/accueil-config';
import { getCasClientHubCards } from '@/lib/cas-clients-hub-presentation';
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
        <div className={styles.heroGrid}>
          <div>
            <p className={styles.kicker}>{ACCUEIL_HERO_EYEBROW}</p>
            <p className={styles.accroche}>{ACCUEIL_HERO_ACCROCHE}</p>
            <h1 id="titre-accueil">
              <PublicHeroTitleText title={ACCUEIL_HERO_H1} />
            </h1>
            <p className={styles.lead}>{ACCUEIL_HERO_LEAD}</p>
            <p className={styles.heroGeo}>{ACCUEIL_HERO_GEO}</p>
            <div className={styles.actions}>
              <CtaVisio src="accueil-hero" variant="primary" className={styles.mainBtn} />
              <Link className={styles.outline} href={LINKS.formations} data-cta="voir-formations">
                Découvrir les formations
              </Link>
            </div>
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
        <HeroReassuranceBanner />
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

export function AccueilCasClientsSection() {
  const bySlug = new Map(getCasClientHubCards().map((card) => [card.slug, card]));
  const cards = ACCUEIL_CAS_CLIENT_SLUGS.map((slug) => bySlug.get(slug)).filter(
    (card): card is NonNullable<typeof card> => card != null,
  );
  if (cards.length === 0) return null;
  const showGains = cards.some((card) => card.resultatKind === 'mesure');

  return (
    <section
      id="accueil-cas-clients"
      className={`${styles.tint}`}
      aria-labelledby="accueil-cas-clients-title"
    >
      <div className={styles.inner}>
        <div className={styles.heading}>
          <h2 id="accueil-cas-clients-title">Cas clients</h2>
          <Link className={styles.textLink} href={LINKS.casClients}>
            Tous les cas clients <ArrowRight size={17} aria-hidden />
          </Link>
        </div>
        <ul className={styles.cards}>
          {cards.map((card) => (
            <li key={card.slug}>
              <Link href={card.href} className={styles.card}>
                <span className={styles.kicker}>
                  {[card.secteur, card.localisation].filter(Boolean).join(' · ')}
                </span>
                <h3>{card.title}</h3>
                <p>{card.contexte}</p>
                {card.resultat ? <p className={styles.casResultat}>{card.resultat}</p> : null}
                <span className={styles.cardFoot}>
                  <span>
                    {[card.modalite, card.dureeLabel].filter(Boolean).join(' · ')}
                  </span>
                  <ArrowRight aria-hidden size={19} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {showGains ? <DisclaimerGains className="mt-3" /> : null}
        <p className={styles.intraInvite}>
          <Link href={LINKS.formationIaIntraEntrepriseBtp}>
            Dirigeant ou responsable formation ? Organisez une session dans vos locaux
          </Link>
        </p>
      </div>
    </section>
  );
}
