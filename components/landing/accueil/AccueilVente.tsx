import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CtaDevis } from '@/components/CtaDevis';
import { CtaVisio } from '@/components/CtaVisio';
import { AccueilFaqMaquetteList } from './AccueilFaqMaquetteList';
import { AccueilParcoursMetiersAlerteTally } from './AccueilParcoursMetiersAlerteTally';
import { AccueilExempleTabs } from './AccueilExempleTabs';
import {
  isFormationCataloguePublished,
  isFormationCatalogueRetired,
} from '@/lib/formation-catalogue-publish';
import { libelleDisponibiliteParcoursMetier } from '@/lib/catalogue-2027/parcours-commercial-copy';
import { contactDevisHref } from '@/lib/contact-href';
import { FAQ_ITEMS_HOME } from '@/lib/faq';
import { CPB_NOM_COMPLET } from '@/lib/cpb';
import { getFormateursHubIaProfiles } from '@/lib/formateurs';
import { FormationCostCalculatorSection } from '@/components/simulateur-cout/FormationCostCalculatorSection';
import { LINKS } from '@/lib/internal-links';
import { getAccueilZonesInterventionCartes } from '@/lib/service-areas';
import { isParcoursMetiers2027Visible } from '@/lib/parcours-metiers-2027-visibility';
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
  const all = getFormateursHubIaProfiles();
  const laure = all.find((formateur) => formateur.id === 'laure-olivie');
  const others = all.filter((formateur) => formateur.id !== 'laure-olivie');
  return laure ? [laure, ...others] : [...all];
}

function formationExemplePubliee(code: 'NIV-02' | 'NIV-03' | 'NIV-05') {
  return isFormationCataloguePublished(code) && !isFormationCatalogueRetired(code);
}

export function AccueilExemple() {
  return (
    <section className={styles.tint} id="accueil-benefices-terrain" aria-labelledby="accueil-resultats-title">
      <div className={styles.inner}>
        <p className={styles.kicker}>Exercice de formation</p>
        <h2 id="accueil-resultats-title">Trois documents métiers, un résultat à relire</h2>
        <p className={styles.exempleMention}>Exemple fictif, résultat préparé à l’avance</p>
        <AccueilExempleTabs
          items={[
            {
              id: 'compte-rendu',
              label: 'Compte rendu',
              panel: (
                <>
                  <div className={styles.demo} id="accueil-methode-title">
                    <div>
                      <h3>Notes de réunion</h3>
                      <blockquote>
                        « Bâtiment B. Le menuisier envoie le plan de pose jeudi avant midi.
                        La date de livraison des portes reste à confirmer. »
                      </blockquote>
                    </div>
                    <div className={`${styles.sheet} ${styles.sheetCr}`}>
                      <h3>Suivi des actions · Bâtiment B</h3>
                      <table aria-label="Relevé de décisions du bâtiment B, exemple fictif">
                        <thead>
                          <tr>
                            <th scope="col">Action</th>
                            <th scope="col">Qui ?</th>
                            <th scope="col">Quand ?</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">Envoyer le plan de pose</th>
                            <td data-label="Qui ?">Menuisier</td>
                            <td data-label="Quand ?">Jeudi avant midi</td>
                          </tr>
                          <tr>
                            <th scope="row">Confirmer la date de livraison des portes</th>
                            <td data-label="Qui ?">À préciser</td>
                            <td data-label="Quand ?">À confirmer</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <p className={styles.check}>
                    <strong>Le point à vérifier</strong> — Jeudi midi concerne le plan de pose. La date de livraison
                    des portes reste à confirmer. Le conducteur de travaux relit le document avant diffusion.
                  </p>
                  {formationExemplePubliee('NIV-03') ? (
                    <Link className={styles.textLink} href={LINKS.formationConduiteTravauxSuiviChantier}>
                      Voir la formation IA et conduite de travaux
                    </Link>
                  ) : null}
                </>
              ),
            },
            {
              id: 'dce',
              label: 'DCE',
              panel: (
                <>
                  <div className={styles.demo}>
                    <div>
                      <h3>Extrait fictif de DCE</h3>
                      <p className={styles.exempleSourceMeta}>
                        Consultation : réhabilitation du groupe scolaire Les Tilleuls — lot 04 menuiseries extérieures.
                      </p>
                      <blockquote>
                        « Règlement de consultation : remise des offres le 12 mars avant 12 h. Visite de site
                        obligatoire le 26 février à 9 h. CCAP : délai d’exécution 16 semaines à compter de l’OS.
                        Pénalités de retard : 1/1 000 du montant HT par jour calendaire. CCTP : les menuiseries
                        doivent atteindre Uw ≤ 1,3 W/m².K. Le CCAP indique Uw ≤ 1,4. »
                      </blockquote>
                    </div>
                    <div className={styles.sheet}>
                      <h3>Points extraits du DCE</h3>
                      <table aria-label="Points extraits du DCE fictif du groupe scolaire Les Tilleuls">
                        <thead>
                          <tr>
                            <th scope="col">Point</th>
                            <th scope="col">Pièce</th>
                            <th scope="col">À retenir</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">Date limite de remise</th>
                            <td data-label="Pièce">RC</td>
                            <td data-label="À retenir">12 mars, 12 h</td>
                          </tr>
                          <tr>
                            <th scope="row">Visite de site</th>
                            <td data-label="Pièce">RC</td>
                            <td data-label="À retenir">Obligatoire, 26 février, 9 h</td>
                          </tr>
                          <tr>
                            <th scope="row">Délai d’exécution</th>
                            <td data-label="Pièce">CCAP</td>
                            <td data-label="À retenir">16 semaines après OS</td>
                          </tr>
                          <tr>
                            <th scope="row">Pénalités de retard</th>
                            <td data-label="Pièce">CCAP</td>
                            <td data-label="À retenir">1/1 000 HT / jour calendaire</td>
                          </tr>
                          <tr>
                            <th scope="row">Performance thermique</th>
                            <td data-label="Pièce">CCTP / CCAP</td>
                            <td data-label="À retenir">Écart : 1,3 et 1,4 W/m².K</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <p className={styles.check}>
                    <strong>Le point à vérifier</strong> — Le CCTP et le CCAP ne donnent pas la même exigence Uw.
                    Avant tout chiffrage, l’entreprise pose la question à la maîtrise d’œuvre. L’IA prépare
                    l’extraction ; le chargé d’affaires valide le dossier.
                  </p>
                  {formationExemplePubliee('NIV-02') ? (
                    <Link className={styles.textLink} href={LINKS.formationAO}>
                      Voir la formation IA et appels d’offres BTP
                    </Link>
                  ) : null}
                </>
              ),
            },
            {
              id: 'cctp',
              label: 'CCTP',
              panel: (
                <>
                  <div className={styles.demo}>
                    <div>
                      <h3>Notes fictives de maîtrise d’œuvre</h3>
                      <p className={styles.exempleSourceMeta}>
                        Opération : même groupe scolaire fictif — lot 04 menuiseries extérieures.
                      </p>
                      <blockquote>
                        « Remplacer les fenêtres du bâtiment A. Garder l’aspect actuel côté rue. Uw 1,3.
                        Pose en rénovation. Prévoir la dépose et l’évacuation. Joints à reprendre. Pas de
                        variante bois. Réception avec essais d’étanchéité. Attention : le DPGF parle encore
                        de 42 unités, le plan indice C en compte 40. »
                      </blockquote>
                    </div>
                    <div className={styles.sheet}>
                      <h3>Extrait de CCTP préparé</h3>
                      <table aria-label="Extrait de CCTP fictif préparé pour le lot menuiseries">
                        <thead>
                          <tr>
                            <th scope="col">Article</th>
                            <th scope="col">Prescription proposée</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">4.1 Objet</th>
                            <td data-label="Prescription proposée">
                              Dépose des menuiseries existantes du bâtiment A, fourniture et pose en rénovation
                            </td>
                          </tr>
                          <tr>
                            <th scope="row">4.2 Aspect</th>
                            <td data-label="Prescription proposée">Conserver l’aspect actuel des façades sur rue</td>
                          </tr>
                          <tr>
                            <th scope="row">4.3 Performance</th>
                            <td data-label="Prescription proposée">Uw ≤ 1,3 W/m².K, sous réserve de confirmation MOA</td>
                          </tr>
                          <tr>
                            <th scope="row">4.4 Matériau</th>
                            <td data-label="Prescription proposée">Variante bois non admise</td>
                          </tr>
                          <tr>
                            <th scope="row">4.5 Fin de chantier</th>
                            <td data-label="Prescription proposée">Essais d’étanchéité à la réception ; DOE à remettre</td>
                          </tr>
                          <tr>
                            <th scope="row">Hors CCTP</th>
                            <td data-label="Prescription proposée">Quantités : 40 ou 42 — à trancher avant diffusion DPGF</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <p className={styles.check}>
                    <strong>Le point à vérifier</strong> — Le CCTP ne doit pas figer 42 unités tant que le plan
                    indice C n’est pas rapproché du DPGF. La performance Uw 1,3 reste à confirmer avec le maître
                    d’ouvrage. L’IA prépare le brouillon ; le maître d’œuvre valide le CCTP avant envoi.
                  </p>
                  {formationExemplePubliee('NIV-05') ? (
                    <Link className={styles.textLink} href={LINKS.formationIaMaitriseOeuvre}>
                      Voir la formation IA et maîtrise d’œuvre
                    </Link>
                  ) : null}
                </>
              ),
            },
          ]}
        />
      </div>
    </section>
  );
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

export function AccueilFormats() {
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
          <div className={styles.actions}>
            <Link className={styles.outline} href={LINKS.datesEtLieux}>Voir les dates des sessions collectives</Link>
            <Link className={styles.textLink} href={LINKS.financement}>Financement OPCO selon éligibilité</Link>
          </div>
        </div>
      </div>
      <p className={styles.links}>
        <Link href={LINKS.simulateurCoutFormation}>Estimer le coût</Link>
      </p>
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
      <Link href={LINKS.appelsOffres} className={styles.simulateurEncart}>
        <div>
          <p className={styles.kicker}>Veille appels d’offres</p>
          <h2 id="accueil-veille-ao-title">Des appels d’offres BTP. Une veille à partir des avis officiels.</h2>
          <p>
            Identifiez les marchés publics de travaux et d’architecture / ingénierie, en Île-de-France
            et partout en France. Informations indicatives : seul l’avis officiel fait foi.
          </p>
        </div>
        <span className={styles.simulateurEncartCta}>
          <span>Sources : BOAMP, TED, DECP</span>
          <span className={styles.featuredCta}>
            Consulter la veille
            <ArrowRight aria-hidden size={18} />
          </span>
        </span>
      </Link>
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
      <aside className={styles.extra} aria-label="Autres accès">
        {isParcoursMetiers2027Visible() && (
          <div className={styles.links} id="accueil-parcours-metiers">
            <Link href={LINKS.parcoursMetiers}>{libelleDisponibiliteParcoursMetier()}</Link>
            <AccueilParcoursMetiersAlerteTally className={styles.alert} />
          </div>
        )}
        <div className={styles.links} id="accueil-ressources">
          <Link href={LINKS.ressources}>Guides et ressources</Link>
          <Link id="accueil-diagnostic-ia" href={LINKS.diagnostic}>Diagnostic IA gratuit</Link>
        </div>
      </aside>
    </section>
  );
}
