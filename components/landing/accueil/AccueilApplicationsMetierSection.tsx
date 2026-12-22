import { ApplicationsMetierBtpCards, ApplicationsMetierBtpHubActions } from '@/components/applications-btp/ApplicationsMetierBtpCards';
import styles from './AccueilVente.module.css';

const MENTIONS = ['Accès gratuit', 'Sans inscription', 'Données fictives modifiables'] as const;

/** Démonstrations d’applications métier — après l’exercice d’accueil, avant le parcours de Laure. */
export function AccueilApplicationsMetierSection() {
  return (
    <section
      className={styles.tint}
      id="accueil-applications-metier-btp"
      aria-labelledby="accueil-applications-metier-btp-title"
    >
      <div className={styles.inner}>
        <p className={styles.kicker}>Démonstration interactive</p>
        <h2 id="accueil-applications-metier-btp-title">
          Et si vous créiez votre propre application métier BTP&nbsp;?
        </h2>
        <p className={styles.lead} style={{ maxWidth: '68ch' }}>
          Vos équipes envoient encore leurs relevés d’heures sur WhatsApp&nbsp;? Vous multipliez les
          fichiers Excel pour suivre vos chantiers&nbsp;?
        </p>
        <p className="mt-3 max-w-[68ch] text-[0.96rem] leading-relaxed text-[#42526B]">
          Testez quatre exemples d’applications métier et découvrez comment créer un outil adapté à
          votre entreprise avec l’IA, sans savoir programmer.
        </p>

        <div className="mt-6">
          <ApplicationsMetierBtpCards placement="homepage" />
        </div>

        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#42526B]">
          {MENTIONS.map((mention) => (
            <li key={mention} className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#377CF3]" aria-hidden />
              {mention}
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <ApplicationsMetierBtpHubActions placement="homepage" />
        </div>
      </div>
    </section>
  );
}
