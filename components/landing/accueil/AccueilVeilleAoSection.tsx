import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getAccueilVeilleAoHome } from '@/lib/ao/accueil-veille-home';
import { LINKS } from '@/lib/internal-links';
import styles from './AccueilVeilleAoSection.module.css';

export async function AccueilVeilleAoSection() {
  const data = await getAccueilVeilleAoHome();
  const showPreview = Boolean(data && data.cards.length > 0);

  return (
    <section
      className={styles.wrap}
      id="accueil-veille-ao"
      aria-labelledby="accueil-veille-ao-title"
    >
      <div className={`${styles.panel} ${showPreview ? '' : styles.panelSolo}`}>
        <div className={styles.grid}>
          <div className={styles.copy}>
            <p className={styles.kicker}>Veille gratuite, sans inscription</p>
            <h2 id="accueil-veille-ao-title" className={styles.title}>
              Trouvez vos prochains appels d&apos;offres BTP
            </h2>
            <p className={styles.lead}>
              Travaux et maîtrise d&apos;œuvre, en Île-de-France et partout en France. Des avis
              officiels réunis au même endroit.
            </p>

            <form
              className={styles.form}
              action={LINKS.appelsOffres}
              method="get"
              role="search"
            >
              <label className={styles.fieldLabel} htmlFor="accueil-veille-ao-q">
                Votre métier ou mot-clé
              </label>
              <input
                id="accueil-veille-ao-q"
                className={styles.field}
                type="search"
                name="q"
                placeholder="Ex. : rénovation, voirie"
                autoComplete="off"
              />

              <fieldset className={styles.zones}>
                <legend className={styles.srOnly}>Zone géographique</legend>
                <label className={styles.radio}>
                  <input type="radio" name="zone" value="idf" defaultChecked />
                  <span>Île-de-France</span>
                </label>
                <label className={styles.radio}>
                  <input type="radio" name="zone" value="france" />
                  <span>Toute la France</span>
                </label>
              </fieldset>

              <button
                className={styles.submit}
                type="submit"
                name="famille"
                value="all"
              >
                Voir les appels d&apos;offres
                <ArrowRight aria-hidden size={20} />
              </button>

              <div className={styles.direct}>
                <span className={styles.directLabel}>Accès direct :</span>
                <button
                  className={styles.directBtn}
                  type="submit"
                  name="famille"
                  value="travaux"
                >
                  Travaux BTP
                </button>
                <button
                  className={styles.directBtn}
                  type="submit"
                  name="famille"
                  value="archi_inge"
                >
                  Architecture &amp; ingénierie
                </button>
              </div>
            </form>
          </div>

          {showPreview && data ? (
            <div className={styles.preview}>
              <p className={styles.countRow}>
                <span className={styles.count}>{data.count.toLocaleString('fr-FR')}</span>
                <span className={styles.countMeta}>
                  <span className={styles.countLabel}>
                    consultations ouvertes en Île-de-France
                  </span>
                  {data.synchroLabel ? (
                    <span className={styles.synchro}>
                      Dernière synchro : {data.synchroLabel}
                    </span>
                  ) : null}
                </span>
              </p>
              <ul className={styles.cards}>
                {data.cards.map((card) => (
                  <li key={card.href}>
                    <Link href={card.href} className={styles.card}>
                      <span
                        className={`${styles.cardTitle} ${
                          card.titreToutMajuscules ? styles.cardTitleCaps : ''
                        }`}
                      >
                        {card.titre}
                      </span>
                      {card.acheteurLigne ? (
                        <span className={styles.cardBuyer}>{card.acheteurLigne}</span>
                      ) : null}
                      {card.dateLimiteLabel || card.sourceLabel ? (
                        <span className={styles.cardFoot}>
                          {card.dateLimiteLabel ? (
                            <span className={styles.cardDeadline}>
                              Date limite : {card.dateLimiteLabel}
                            </span>
                          ) : (
                            <span />
                          )}
                          {card.sourceLabel ? (
                            <span className={styles.cardSource}>{card.sourceLabel}</span>
                          ) : null}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <div className={styles.footer}>
          <p className={styles.sources}>
            Sources : BOAMP, TED, DECP. Informations indicatives : seul l&apos;avis officiel fait
            foi.
          </p>
          <Link href={LINKS.formationAO} className={styles.learn}>
            Apprendre à y répondre avec l&apos;IA
          </Link>
        </div>
      </div>
    </section>
  );
}
