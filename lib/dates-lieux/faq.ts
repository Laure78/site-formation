import { FINANCEMENT_FORMULATION_PRUDENTE, MODALITE_FORMATIONS_PRESENTIEL } from '@/lib/tarifs-sessions';
import { LINKS } from '@/lib/internal-links';

export const DATES_LIEUX_FAQ = [
  {
    q: 'Où ont lieu les sessions collectives ?',
    a: `Les sessions collectives ont lieu en présentiel, au 61 rue de Lyon, 75012 Paris. ${MODALITE_FORMATIONS_PRESENTIEL}`,
  },
  {
    q: 'Comment m’inscrire à une session collective ?',
    a: `Choisissez une date publiée et cliquez sur « S’inscrire ». Le formulaire de contact s’ouvre avec la formation et la date. L’équipe OFC confirme les places et vous adresse la suite (convention, convocation). Cela ne constitue pas une réservation définitive tant que la session n’est pas validée par écrit.`,
  },
  {
    q: 'Aucune date ne convient — que faire ?',
    a: `Utilisez le bloc « Être prévenu de la prochaine session » : formation souhaitée et email. Vous pouvez aussi demander un devis pour une session collective ou un format intra.`,
  },
  {
    q: 'Peut-on financer via l’OPCO ?',
    a: `Oui — ${FINANCEMENT_FORMULATION_PRUDENTE} Voir le détail sur <a href="${LINKS.financement}">financement Constructys formation IA BTP</a>.`,
  },
  {
    q: 'Comment être prévenu de la prochaine session ?',
    a: `Le bloc « Être prévenu de la prochaine session » enregistre la formation souhaitée et votre email, avec votre consentement. Vous serez recontacté dès qu’une date est publiée.`,
  },
] as const;
