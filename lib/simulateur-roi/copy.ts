import { LINKS } from '@/lib/internal-links';
import { SITE_FUNDING_COPY, SITE_TVA_FORMATION } from '@/lib/site-config';

export const SIMULATEUR_ROI_PATH = LINKS.simulateurRoiFormationIaBtp;

export const SIMULATEUR_ROI_TITLE = 'Simulateur ROI formation IA BTP';

export const SIMULATEUR_ROI_H1 =
  'Simulateur de retour sur investissement d’une formation IA BTP';

export const SIMULATEUR_ROI_SURTITRE = 'OUTIL GRATUIT POUR LES ENTREPRISES DU BTP';

export const SIMULATEUR_ROI_SOUS_TITRE =
  'Estimez le temps potentiellement libéré par l’intelligence artificielle et comparez sa valorisation avec les coûts de formation, d’abonnement et de déploiement.';

export const SIMULATEUR_ROI_MENTION =
  'Simulation indicative, personnalisable et non contractuelle.';

export const SIMULATEUR_ROI_META_DESCRIPTION =
  'Estimez le potentiel de retour sur investissement d’une formation IA pour votre entreprise du BTP. Temps libéré, coûts, abonnements et scénarios personnalisés.';

export const SIMULATEUR_ROI_DISCLAIMER =
  'Cette simulation repose sur les hypothèses renseignées par l’utilisateur. Elle estime la valorisation économique d’un temps potentiellement libéré et ne constitue ni une garantie de productivité, ni une économie financière certaine, ni un engagement de résultat.';

export const SIMULATEUR_ROI_CAPACITE =
  'Une heure libérée n’est pas une économie de trésorerie. Le temps peut être réaffecté à la préparation des chantiers, au suivi des clients, à la prospection, au contrôle des dossiers, à la réduction de la charge administrative ou à des tâches à plus forte valeur ajoutée.';

export const SIMULATEUR_ROI_TVA = `Saisissez les montants dans une base cohérente avec la situation de TVA de votre entreprise. Les tarifs catalogue OFC sont indiqués HT. TVA exonérée, ${SITE_TVA_FORMATION.articleLabel}.`;

export const SIMULATEUR_ROI_FINANCEMENT = `${SITE_FUNDING_COPY.opcoConstructysSelonEligibilite} Le financement confirmé est à 0 € par défaut. Aucune prise en charge n’est déduite tant qu’elle n’est pas confirmée.`;

export const SIMULATEUR_ROI_FAQ = [
  {
    q: 'Le simulateur calcule-t-il une économie d’argent certaine ?',
    a: 'Non. Il valorise un temps potentiellement libéré à partir de vos hypothèses. Ce temps peut être réaffecté à d’autres activités. Ce n’est ni une économie de trésorerie automatique, ni une garantie de productivité.',
  },
  {
    q: 'Les tâches proposées ont-elles un gain de temps prédéfini ?',
    a: 'Non. La bibliothèque sert uniquement à nommer les tâches. Vous renseignez vous-même les durées, les fréquences et le temps de relecture humaine. Un livrable IA doit être relu et validé.',
  },
  {
    q: 'Le financement OPCO est-il déduit automatiquement ?',
    a: 'Non. Le financement confirmé vaut 0 € par défaut. Vous ne saisissez un montant que s’il est confirmé. Une prise en charge OPCO (Atlas, Constructys, OPCO EP) reste possible selon éligibilité, sans garantie.',
  },
  {
    q: 'Faut-il un compte ou une adresse e-mail pour utiliser l’outil ?',
    a: 'Non. Le calcul s’effectue dans votre navigateur. Aucun compte, e-mail ou nom d’entreprise n’est exigé. Le PDF se télécharge sans identification.',
  },
  {
    q: 'Quelle différence avec le simulateur de coût de formation ?',
    a: 'Le simulateur de coût estime le budget pédagogique à partir de la grille tarifaire. Ce simulateur ROI compare une valorisation théorique du temps avec les coûts de formation, d’abonnement et de déploiement. Les deux outils sont complémentaires.',
  },
  {
    q: 'Les formations se déroulent-elles à distance ?',
    a: 'Non. Les formations catalogue OFC sont en présentiel, en Île-de-France (sessions collectives à Paris 12e ou intra dans vos locaux). Un intra peut être étudié sur demande à Bordeaux, Lyon, Nantes et Rennes.',
  },
] as const;

export const SIMULATEUR_ROI_FAQ_SCHEMA = SIMULATEUR_ROI_FAQ;
