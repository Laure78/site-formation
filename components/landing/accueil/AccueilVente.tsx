import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import { CtaDevis } from '@/components/CtaDevis';
import { CtaVisio } from '@/components/CtaVisio';
import { AccueilFaqMaquetteList } from './AccueilFaqMaquetteList';
import { contactDevisHref } from '@/lib/contact-href';
import { FAQ_ITEMS_HOME } from '@/lib/faq';
import { CPB_NOM_COMPLET } from '@/lib/cpb';
import { getEquipeFormateurs } from '@/lib/formateurs';
import { FormationCostCalculatorSection } from '@/components/simulateur-cout/FormationCostCalculatorSection';
import { LINKS } from '@/lib/internal-links';
import { getAccueilZonesInterventionCartes } from '@/lib/service-areas';
import { getProchaineSessionParFormation } from '@/lib/dates-lieux/prochaine-session';
import { formatSessionDateFr } from '@/lib/session-date-format';
import {
  POSITIONNEMENT_EQUIPE_FORMATEURS,
  POSITIONNEMENT_EQUIPE_SECTION,
  POSITIONNEMENT_TERRAIN_LAURE,
} from '@/lib/positionnement-experience-btp';
import { SITE } from '@/lib/site-config';
import styles from './AccueilVente.module.css';

const EXPERTISE_PAR_FORMATEUR = new Map(
  POSITIONNEMENT_EQUIPE_FORMATEURS.map((formateur) => [formateur.id, formateur.expertise]),
);

function getAccueilEquipeFormateurs() {
  const all = getEquipeFormateurs();
  const laure = all.find((formateur) => formateur.id === 'laure-olivie');
  const others = all.filter((formateur) => formateur.id !== 'laure-olivie');
  return laure ? [laure, ...others] : [...all];
}

export function AccueilTerrain() {
  const laure = POSITIONNEMENT_TERRAIN_LAURE;
  return (
    <section className={styles.inner} id="accueil-experience-terrain" aria-labelledby="accueil-experience-terrain-title">
      <div className={styles.bio}>
        <Image src={laure.photo.src} width={laure.photo.width} height={laure.photo.height}
          alt={laure.photo.alt} sizes="(min-width: 700px) 155px, 85px" />
        <div>
          <p className={styles.kicker}>{laure.signatureName} · Fondatrice et formatrice</p>
          <h2 id="accueil-experience-terrain-title">« {laure.h2} »</h2>
          <p>
            J’ai dirigé ALIA BTP dans les Yvelines. Avec mon équipe, je forme les dirigeants et les
            équipes du bâtiment, des travaux publics et de la maîtrise d’œuvre à utiliser ChatGPT et
            Claude sur leurs documents métiers : devis, DCE, CCTP, comptes rendus et dossiers de réception.
          </p>
          <div className={styles.links}>
            <Link href={laure.ctaHref}>Mon parcours</Link>
            <Link href={LINKS.casClients}>Voir les cas clients</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AccueilEquipe() {
  const equipe = getAccueilEquipeFormateurs();
  if (equipe.length === 0) return null;

  return (
    <section className={styles.tint} id="accueil-equipe-btp" aria-labelledby="accueil-equipe-btp-title">
      <div className={styles.inner}>
        <p className={styles.kicker}>Équipe pédagogique</p>
        <h2 id="accueil-equipe-btp-title">Une équipe de formateurs experts du BTP</h2>
        <p className={styles.equipeLead}>
          {`${POSITIONNEMENT_EQUIPE_SECTION.h2}. Les sessions se déroulent en présentiel, en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux.`}
        </p>
        <Link
          href={LINKS.formateurs}
          className={`${styles.featured} ${styles.equipeCard}`}
          aria-label={POSITIONNEMENT_EQUIPE_SECTION.ctaLabel}
        >
          <ul className={styles.equipeFaces}>
            {equipe.map((formateur) => {
              const portrait = formateur.portrait;
              const nom = `${formateur.prenom} ${formateur.nom}`;
              const expertise =
                EXPERTISE_PAR_FORMATEUR.get(formateur.id) ?? formateur.intitule;
              return (
                <li key={formateur.id} className={styles.equipeFace}>
                  <span className={styles.equipePortrait}>
                    {portrait.kind === 'photo' ? (
                      <Image
                        src={portrait.src}
                        width={portrait.width}
                        height={portrait.height}
                        alt=""
                        sizes="72px"
                        style={{
                          objectPosition: portrait.objectPosition ?? '50% 18%',
                        }}
                      />
                    ) : (
                      <span className={styles.equipeInitials} aria-hidden>
                        {portrait.initials}
                      </span>
                    )}
                  </span>
                  <strong>{nom}</strong>
                  <span>{expertise}</span>
                </li>
              );
            })}
          </ul>
          <span className={styles.featuredFoot}>
            <span>Profils, programmes et zones d’intervention</span>
            <span className={styles.featuredCta}>
              {POSITIONNEMENT_EQUIPE_SECTION.ctaLabel}
              <ArrowRight aria-hidden size={18} />
            </span>
          </span>
        </Link>
        <div className={styles.equipeActions}>
          <CtaVisio src="accueil-equipe" className={styles.mainBtn} />
          <a className={styles.textLink} href="#accueil-formats">
            Choisir un format intra ou en session collective
          </a>
        </div>
      </div>
    </section>
  );
}

export function AccueilZones() {
  const zones = getAccueilZonesInterventionCartes();
  return (
    <section className={styles.inner} id="accueil-zones-intervention" aria-labelledby="accueil-zones-title">
      <h2 id="accueil-zones-title">Nous intervenons directement dans votre entreprise</h2>
      <p className={styles.zonesLead}>
        Nos formations en intelligence artificielle sont dispensées en présentiel dans vos locaux, avec des
        programmes adaptés aux besoins des entreprises du bâtiment, des travaux publics et de la maîtrise d’œuvre.
      </p>
      <ul className={styles.zones}>
        {zones.map((zone) => (
          <li key={zone.id}>
            <Link className={styles.zoneCard} href={zone.href}>
              <strong>{zone.title}</strong>
              <span>{zone.regionHint}</span>
              <em>{zone.modalite}</em>
            </Link>
          </li>
        ))}
      </ul>
      <p className={styles.links}>
        <Link href={LINKS.formationIaIntraEntrepriseBtp}>Organiser une formation intra-entreprise</Link>
        <Link href={LINKS.formationIleDeFrance}>Formation IA BTP en Île-de-France</Link>
      </p>
    </section>
  );
}

export async function AccueilFormats() {
  const prochaines = Object.values(await getProchaineSessionParFormation()).sort((a, b) =>
    a.sessionDate.localeCompare(b.sessionDate),
  );
  const prochaine = prochaines[0];

  return (
    <section className={styles.inner} id="accueil-formats" aria-labelledby="titre-formats">
      <h2 id="titre-formats">Quel format convient à votre entreprise ?</h2>
      <div className={styles.formats}>
        <div>
          <h3>Former mon équipe dans nos locaux</h3>
          <p>En intra, nous adaptons les exercices à vos métiers et à vos dossiers. Nous intervenons
            en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux.</p>
          <div className={styles.actions}>
            <CtaDevis href={contactDevisHref({ src: 'accueil-intra' })} className={styles.mainBtn} />
            <Link className={styles.textLink} href={LINKS.formationIaIntraEntrepriseBtp}>Les modalités de l’intra</Link>
          </div>
        </div>
        <div>
          <h3>Inscrire un collaborateur en session collective</h3>
          <p>
            {`Votre collaborateur rejoint un groupe en présentiel en Île-de-France, au ${SITE.adresse.rue}, ${SITE.adresse.cp} ${SITE.adresse.ville}. Des sessions sont aussi organisées avec nos partenaires FFB Artisans et ${CPB_NOM_COMPLET}.`}
          </p>
          {prochaine ? (
            <p>
              Prochaine session : {prochaine.formationTitle} — {formatSessionDateFr(prochaine.sessionDate)}.
            </p>
          ) : null}
          <div className={styles.actions}>
            <Link className={styles.outline} href={LINKS.datesEtLieux}>Voir les dates des sessions collectives</Link>
            <Link className={styles.textLink} href={LINKS.financement}>Financement OPCO selon éligibilité</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AccueilSimulateurSection() {
  return (
    <section className={styles.inner} id="accueil-simulateur" aria-label="Simulateur de tarif">
      <FormationCostCalculatorSection variant="full" headingLevel="h2" />
    </section>
  );
}

export function AccueilVeilleAoEncart() {
  return (
    <section className={styles.inner} id="accueil-veille-ao" aria-labelledby="accueil-veille-ao-title">
      <div className={styles.veilleEncart}>
        <p className={styles.veilleKicker}>
          <Search aria-hidden="true" size={16} />
          Veille appels d’offres
        </p>
        <h2 id="accueil-veille-ao-title">Repérez les marchés publics du BTP à partir des avis officiels</h2>
        <p className={styles.veilleLead}>
          Travaux, architecture et ingénierie, en Île-de-France et partout en France.
        </p>
        <Link
          href={LINKS.appelsOffres}
          className={styles.veilleBtn}
          aria-label="Consulter la veille des appels d'offres BTP"
        >
          Consulter la veille
          <ArrowRight aria-hidden="true" size={18} className={styles.veilleArrow} />
        </Link>
        <div className={styles.veillePanel}>
          <p>Sources officielles</p>
          <ul>
            <li>
              <strong>BOAMP</strong>
              <span>annonces des marchés publics français</span>
            </li>
            <li>
              <strong>TED</strong>
              <span>marchés publics européens</span>
            </li>
            <li>
              <strong>DECP</strong>
              <span>données des marchés déjà attribués</span>
            </li>
          </ul>
        </div>
        <p className={styles.veilleMention}>
          Informations indicatives : seul l’avis officiel fait foi.
        </p>
      </div>
    </section>
  );
}

export function AccueilQuestions() {
  return (
    <section className={styles.inner} id="accueil-faq" aria-labelledby="accueil-faq-heading">
      <h2 id="accueil-faq-heading">Avant de choisir votre formation</h2>
      <div className={styles.questions}><AccueilFaqMaquetteList items={FAQ_ITEMS_HOME} /></div>
    </section>
  );
}

export function AccueilContact() {
  return (
    <section className={styles.inner} aria-labelledby="accueil-cta-final">
      <div className={styles.close}>
        <div>
          <h2 id="accueil-cta-final">Quel document prend le plus de temps à votre équipe ?</h2>
          <p>Indiquez-nous le métier concerné, le nombre de participants, la ville et la tâche à travailler.</p>
          <p>Exemple de demande — « Je souhaite former six conducteurs de travaux à la rédaction de comptes rendus de chantier, dans nos locaux à Versailles. »</p>
        </div>
        <div className={styles.closeActions}>
          <CtaDevis href={contactDevisHref({ src: 'accueil-cta-final' })} className={styles.whiteBtn} />
          <span>Vous préférez en discuter ?</span>
          <CtaVisio src="accueil-cta-final" variant="inline" className={styles.rdv} />
        </div>
      </div>
    </section>
  );
}
