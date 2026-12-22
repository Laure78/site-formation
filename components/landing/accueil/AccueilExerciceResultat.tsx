import {
  EXERCICE_CR_ACTIONS,
  EXERCICE_CR_INDICATEURS,
  EXERCICE_CR_MAILS,
  EXERCICE_CR_META,
  EXERCICE_CR_SYNTHESE,
  EXERCICE_CR_SYNTHESE_DIRECTION,
  formatMailACopier,
} from '@/lib/accueil-exercice-cr-chantier';
import { AccueilExerciceCopyButton } from './AccueilExerciceCopyButton';
import styles from './AccueilExerciceCrChantier.module.css';

export function AccueilExerciceResultat({ withCopy = true }: { withCopy?: boolean }) {
  return (
    <div className={styles.resultCard}>
      <h3>Un compte rendu de chantier structuré et exploitable</h3>
      <p>
        Exemple de résultat préparé pour cette démonstration. Document à vérifier avant diffusion.
      </p>
      <ul className={styles.kpis}>
        {EXERCICE_CR_INDICATEURS.map((item) => (
          <li key={item.libelle}>
            <strong>{item.valeur}</strong>
            {item.libelle}
          </li>
        ))}
      </ul>

      <article>
        <h4 className={styles.blockTitle}>Compte rendu de réunion de chantier</h4>
        <p className={styles.meta}>
          {EXERCICE_CR_META.operation}
          <br />
          {EXERCICE_CR_META.programme} – Bâtiment {EXERCICE_CR_META.batiment}
          <br />
          Réunion du 8 mars 2027
          <br />
          Projet de compte rendu à valider
        </p>
        <h4 className={styles.blockTitle}>Synthèse</h4>
        <p>{EXERCICE_CR_SYNTHESE}</p>
      </article>

      <h4 className={styles.blockTitle}>Tableau de suivi des actions</h4>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <caption className={styles.srOnly}>
            Suivi des actions issues des notes de réunion, cas fictif
          </caption>
          <thead>
            <tr>
              <th scope="col">Lot</th>
              <th scope="col">Action à suivre</th>
              <th scope="col">Responsable</th>
              <th scope="col">Date ou condition</th>
              <th scope="col">Statut</th>
            </tr>
          </thead>
          <tbody>
            {EXERCICE_CR_ACTIONS.map((row) => (
              <tr key={`${row.lot}-${row.action}`}>
                <th scope="row" data-label="Lot">
                  {row.lot}
                </th>
                <td data-label="Action à suivre">{row.action}</td>
                <td data-label="Responsable">{row.responsable}</td>
                <td data-label="Date ou condition">{row.date}</td>
                <td data-label="Statut">
                  <span className={styles.badge} data-kind={row.kind}>
                    {row.statut}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Les actions de suivi proposées et les responsables non explicitement désignés doivent être
        validés en réunion.
      </p>

      <h4 className={styles.blockTitle}>Quel impact sur les autres corps d’état ?</h4>
      <div className={styles.deps}>
        <div className={styles.depMain}>
          <strong>Plâtrerie</strong>
          <p>5 jours de retard au R+2</p>
        </div>
        <div className={styles.depStem} aria-hidden />
        <div className={styles.depBranches}>
          <div className={styles.depBranch}>
            <strong>Électricité</strong>
            <p>Intervention bloquée dans trois logements</p>
          </div>
          <div className={styles.depBranch}>
            <strong>Peinture</strong>
            <p>Démarrage du 15 mars sous condition</p>
          </div>
        </div>
      </div>
      <p className={styles.srOnly}>
        Le retard de plâtrerie a deux conséquences distinctes : l’électricité est bloquée dans trois
        logements, et le démarrage de la peinture le 15 mars reste sous condition. Les notes ne
        permettent pas de conclure que la peinture dépend directement de la fin des travaux
        électriques.
      </p>
      <p>
        Le retard d’un seul corps d’état peut affecter plusieurs interventions. L’IA aide à repérer
        ces dépendances à partir des informations disponibles.
      </p>

      <div className={styles.alerts}>
        <article className={styles.alertCard}>
          <h4>Risque planning</h4>
          <p>
            Le retard du plaquiste bloque l’électricien et menace le démarrage de la peinture.
          </p>
          <p>
            Action proposée : faire confirmer les moyens supplémentaires et la date prévisionnelle de
            fin des cloisons.
          </p>
        </article>
        <article className={styles.alertCard}>
          <h4>Risque technique</h4>
          <p>Une infiltration a été constatée en toiture-terrasse.</p>
          <p>
            Action proposée : obtenir le diagnostic de l’étancheur avant d’identifier l’origine du
            désordre et les éventuels travaux correctifs.
          </p>
        </article>
        <article className={styles.alertCard}>
          <h4>Information manquante</h4>
          <p>La livraison des portes n’est pas confirmée.</p>
          <p>Action proposée : demander au menuisier une date prévisionnelle de livraison.</p>
        </article>
      </div>

      <details className={styles.accordion}>
        <summary>Voir la synthèse destinée à la direction</summary>
        <div className={styles.accordionBody}>
          <p>{EXERCICE_CR_SYNTHESE_DIRECTION}</p>
        </div>
      </details>

      <details className={styles.accordion}>
        <summary>Découvrir les mails de relance préparés avec l’IA</summary>
        <div className={styles.accordionBody}>
          {EXERCICE_CR_MAILS.map((mail) => (
            <article key={mail.id}>
              <h4 className={styles.blockTitle}>{mail.titre}</h4>
              <p>
                <strong>Objet :</strong> {mail.objet}
              </p>
              <pre className={styles.mailPre}>{mail.corps}</pre>
              {withCopy ? (
                <AccueilExerciceCopyButton
                  text={formatMailACopier(mail)}
                  label="Copier"
                  successLabel="Mail copié"
                />
              ) : null}
            </article>
          ))}
        </div>
      </details>
    </div>
  );
}
