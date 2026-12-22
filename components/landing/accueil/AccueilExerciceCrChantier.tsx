import Link from 'next/link';
import {
  ClipboardList,
  FileText,
  Mail,
  MessageSquareText,
  TableProperties,
} from 'lucide-react';
import { CtaDevis } from '@/components/CtaDevis';
import { contactDevisHref } from '@/lib/contact-href';
import { LINKS } from '@/lib/internal-links';
import { AccueilExerciceCrChantierClient } from './AccueilExerciceCrChantierClient';
import { AccueilExerciceNotesCard } from './AccueilExerciceNotesCard';
import { AccueilExerciceResultat } from './AccueilExerciceResultat';
import { EXERCICE_CR_PROMPT } from '@/lib/accueil-exercice-cr-chantier';
import styles from './AccueilExerciceCrChantier.module.css';
import pageStyles from './AccueilVente.module.css';

const COMPETENCES = [
  {
    titre: 'Compte rendu de chantier',
    texte: 'Structurer les notes et les décisions de réunion.',
    Icon: FileText,
  },
  {
    titre: 'Tableau de suivi des actions',
    texte: 'Identifier les intervenants et les échéances.',
    Icon: TableProperties,
  },
  {
    titre: 'Synthèse pour la direction',
    texte: 'Faire ressortir les blocages et les arbitrages nécessaires.',
    Icon: ClipboardList,
  },
  {
    titre: 'Mails de relance',
    texte: 'Préparer des demandes adaptées à chaque entreprise.',
    Icon: Mail,
  },
  {
    titre: 'Prompt métier réutilisable',
    texte: 'Reproduire la méthode lors des prochaines réunions.',
    Icon: MessageSquareText,
  },
] as const;

export function AccueilExerciceCrChantier() {
  return (
    <section
      className={`${pageStyles.tint} ${styles.section}`}
      id="accueil-benefices-terrain"
      aria-labelledby="accueil-resultats-title"
    >
      <div className={styles.inner} id="accueil-methode-title">
        <p className={styles.kicker}>Exercice de formation · Cas pratique BTP</p>
        <h2 className={styles.title} id="accueil-resultats-title">
          Du compte rendu de chantier
          <br />
          au <span className={styles.titleAccent}>pilotage des travaux avec l’IA</span>
        </h2>
        <p className={styles.lead}>
          Comment transformer des notes de réunion en compte rendu de chantier, identifier les actions
          à mener et anticiper les risques de retard avec ChatGPT ou Claude ?
        </p>
        <p className={styles.complement}>
          Découvrez un exemple d’exercice proposé aux conducteurs de travaux et aux maîtres d’œuvre.
        </p>
        <ul className={styles.badges}>
          <li>Conduite de travaux</li>
          <li>Maîtrise d’œuvre</li>
          <li>ChatGPT et Claude</li>
        </ul>
        <p className={styles.mention}>Démonstration interactive · Cas fictif</p>

        <noscript>
          <div className={styles.demo}>
            <AccueilExerciceNotesCard />
            <h3>Comment donner les bonnes consignes à l’IA ?</h3>
            <pre className={styles.promptPre}>{EXERCICE_CR_PROMPT}</pre>
            <AccueilExerciceResultat withCopy={false} />
            <p>
              L’IA prépare le document. Le professionnel vérifie les faits, les échéances et les
              responsabilités avant toute diffusion.
            </p>
          </div>
        </noscript>

        <div className={styles.jsDemo}>
          <AccueilExerciceCrChantierClient />
        </div>

        <h3 className={styles.blockTitle}>Ce que vos équipes apprennent à produire en formation</h3>
        <ul className={styles.skills}>
          {COMPETENCES.map((item) => {
            const Icon = item.Icon;
            return (
              <li key={item.titre} className={styles.skill}>
                <Icon size={18} aria-hidden />
                <strong>{item.titre}</strong>
                <span>{item.texte}</span>
              </li>
            );
          })}
        </ul>

        <div className={styles.ctaBox}>
          <h3>
            Et si vos équipes travaillaient sur leurs propres documents de chantier ?
          </h3>
          <p>
            En formation, vos collaborateurs apprennent à utiliser ChatGPT et Claude sur leurs
            documents métiers, à construire leurs propres prompts et à vérifier les résultats obtenus.
          </p>
          <p className={styles.ctaNote}>
            Exercices réalisés à partir de documents autorisés, anonymisés ou de cas fictifs.
          </p>
          <div className={styles.actions}>
            <Link
              className={`${styles.btn} ${styles.btnPrimary}`}
              href={LINKS.formationConduiteTravauxSuiviChantier}
            >
              Découvrir la formation IA Conducteur de travaux →
            </Link>
            <CtaDevis
              variant="secondary"
              href={contactDevisHref({ src: 'accueil-exercice-cr' })}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
