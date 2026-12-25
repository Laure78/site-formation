/**
 * Contenus éditoriaux des pages métropoles — `/formation-ia-btp-{ville}`.
 */
import type { FAQItem } from '@/lib/faq';
import { FINANCEMENT_FORMULATION_PRUDENTE } from '@/lib/financement-copy';
import { LINKS } from '@/lib/internal-links';
import type { ServiceArea, ServiceAreaId } from '@/lib/service-areas';
import { SERVICE_AREAS } from '@/lib/service-areas';
import { MARQUE_COMMERCIALE } from '@/lib/marque-identite';
import { QUALIOPI_MENTION } from '@/lib/qualiopi-info';

export type MetroEditorialProfile = {
  readonly editorialAngle: string;
  readonly pourquoiIa: readonly string[];
  readonly casUsageMetiers: readonly string[];
  readonly faq: readonly FAQItem[];
  readonly ressources: readonly { href: string; label: string }[];
};

function ressourcesCommunes() {
  return [
    { href: LINKS.claudeAiBtp, label: 'Guide Claude AI pour le BTP' },
    { href: LINKS.formationChatgptBtp, label: 'Formation ChatGPT BTP (pilier outil)' },
    { href: LINKS.formationIaConducteurDeTravaux, label: 'Guide conducteur de travaux × IA' },
    { href: LINKS.retoursFormations, label: 'Retours de formation et interventions' },
  ] as const;
}

const BORDEAUX: MetroEditorialProfile = {
  editorialAngle:
    'À Bordeaux Métropole, nous accompagnons les équipes du bâtiment, de la rénovation et de la conduite de travaux qui veulent structurer devis, comptes rendus et dossiers marchés avec ChatGPT et Claude — en session intra, sur leurs propres documents.',
  pourquoiIa: [
    'Réduire le temps passé sur les courriers, relances et comptes rendus entre deux visites de chantier.',
    'Structurer les comptes rendus de réunion et de chantier avec une trame reproductible.',
    'Faciliter la lecture des CCTP et pièces marché sur des opérations de rénovation ou de construction neuve.',
    'Préparer des mémoires techniques et notes méthodes plus lisibles pour vos réponses commerciales.',
    'Organiser le suivi documentaire sans multiplier les versions non contrôlées.',
    'Poser les bases d’assistants IA métiers relus et validés par vos conducteurs de travaux.',
  ],
  casUsageMetiers: [
    'Devis et chiffrage après visite — second œuvre et enveloppe du bâtiment',
    'Comptes rendus de chantier et synthèses pour MOA / MOE',
    'Analyse de DCE, CCTP et CCAP sur opérations tertiaires ou logements',
    'PPSPS — structuration des rubriques à partir de vos modèles',
    'DOE et check-lists de fin de chantier',
    'Courriers contractuels et relances fournisseurs',
  ],
  faq: [
    {
      q: 'Proposez-vous des sessions collectives à Bordeaux ?',
      a: 'Non. À Bordeaux Métropole, nous intervenons en <strong>intra-entreprise</strong>, dans vos locaux ou un lieu convenu avec vous. Les sessions collectives restent programmées en <a href="/formation-ia-btp-ile-de-france">Île-de-France</a>.',
    },
    {
      q: 'Qui anime les formations à Bordeaux ?',
      a: `${MARQUE_COMMERCIALE} mobilise des formateurs de l’équipe couvrant Bordeaux Métropole — voir la section formateurs sur cette page et le hub <a href="${LINKS.formateurs}">/formateurs</a>.`,
    },
    {
      q: 'La formation est-elle finançable ?',
      a: `${FINANCEMENT_FORMULATION_PRUDENTE} Selon votre branche : Constructys pour le BTP ou OPCO Atlas pour bureaux d’études et maîtrise d’œuvre. Détails : <a href="${LINKS.financement}">financement formation</a>.`,
    },
    {
      q: 'Travaille-t-on sur nos documents réels ?',
      a: 'Oui. Les exercices portent sur vos devis, extraits de DCE, CR ou courriers — anonymisés si besoin. Chaque production est relue et validée par votre équipe avant envoi.',
    },
  ],
  ressources: [
    { href: LINKS.formationConduiteTravauxSuiviChantier, label: 'Fiche formation IA conduite de travaux (7 h)' },
    ...ressourcesCommunes(),
  ],
};

const LYON: MetroEditorialProfile = {
  editorialAngle:
    'Sur la Métropole de Lyon, l’offre s’adresse aux entreprises de construction, aux bureaux d’études techniques et aux équipes de maîtrise d’œuvre qui veulent accélérer l’analyse des pièces de marché, des quantitatifs et du suivi de chantier — sans déléguer la décision à l’IA.',
  pourquoiIa: [
    'Préparer des brouillons de CCTP, notes techniques et courriers MOE plus rapidement.',
    'Croiser CCTP, DPGF et mémoires techniques dans les phases ACT.',
    'Structurer les comptes rendus de chantier et les synthèses pour l’OPC/MOE.',
    'Gagner du temps sur la gestion documentaire multi-lots.',
    'Clarifier les relances et visas en attente sur un planning lisible.',
    'Expérimenter des assistants IA sur des tâches MOE encadrées (relecture humaine).',
  ],
  casUsageMetiers: [
    'Analyse DCE, CCTP, CCAP et DPGF',
    'Comparatif d’offres et brouillon de rapport d’analyse',
    'Rédaction de CCTP et fiches techniques',
    'Comptes rendus de réunion de chantier',
    'OS, avenants — structuration des brouillons',
    'Courriers MOA / MOE et suivi des réserves',
  ],
  faq: [
    {
      q: 'Formez-vous les bureaux d’études et la maîtrise d’œuvre à Lyon ?',
      a: `Oui. Le catalogue inclut notamment la <a href="${LINKS.formationIaMaitriseOeuvre}">formation IA maîtrise d’œuvre</a> et les usages Claude/ChatGPT sur DCE et pièces d’exécution. Intervention en intra à Lyon et sur la métropole.`,
    },
    {
      q: 'Y a-t-il un calendrier de sessions collectives à Lyon ?',
      a: 'Non. Les dates des sessions collectives publiées concernent l’Île-de-France. À Lyon, l’organisation passe par un devis intra-entreprise adapté à votre effectif.',
    },
    {
      q: 'Quels outils sont enseignés ?',
      a: 'ChatGPT et Claude — méthode CRAFT (Contexte, Rôle, Action, Format, Ton). Pas d’outil non présent au catalogue.',
    },
    {
      q: 'Comment demander un devis pour la métropole lyonnaise ?',
      a: `<a href="${LINKS.contact}">Demandez un devis</a> ou réservez une <a href="${LINKS.prendreRdv}">rendez-vous découverte gratuit</a> pour cadrer effectif, niveau et financement.`,
    },
  ],
  ressources: [
    { href: LINKS.iaAnalyseOffresMoe, label: 'Analyser les offres MOE avec l’IA' },
    { href: LINKS.iaRedactionCctp, label: 'Rédiger un CCTP avec l’IA' },
    ...ressourcesCommunes(),
  ],
};

const NANTES: MetroEditorialProfile = {
  editorialAngle:
    'À Nantes Métropole, les formations ciblent les équipes de travaux publics, d’études de prix et de conduite de chantier qui enchaînent quantitatifs, dossiers marchés et reporting terrain.',
  pourquoiIa: [
    'Structurer les devis et notes de chiffrage issus du métré.',
    'Accélérer la première lecture des DCE sur marchés de travaux.',
    'Harmoniser les comptes rendus et fiches de suivi entre équipes terrain et bureau.',
    'Préparer des mémoires techniques plus lisibles pour les réponses commerciales.',
    'Suivre les situations et relances avec des trames partagées.',
    'Poser des assistants IA sur des tâches récurrentes (relances, synthèses).',
  ],
  casUsageMetiers: [
    'Devis et études de prix',
    'Analyse DCE / CCTP sur marchés TP',
    'Comptes rendus de chantier VRD ou génie civil',
    'PPSPS et documents QSE',
    'Situations de travaux — contrôle et formulation',
    'Plannings de travaux — brouillons de communication interne',
  ],
  faq: [
    {
      q: 'Intervenez-vous sur des entreprises de travaux publics à Nantes ?',
      a: `Oui. Les sessions s’appuient sur le <a href="${LINKS.formations}">catalogue formations IA BTP</a> (niveau débutant 4 h, sessions avancées 7 h, approfondi 14 h) et sur des cas TP / voirie / réseaux, selon votre métier.`,
    },
    {
      q: 'Où se déroule la formation ?',
      a: 'En présentiel, en intra-entreprise : dans vos locaux à Nantes ou sur Nantes Métropole, ou dans un lieu convenu avec vous.',
    },
    {
      q: 'La certification Qualiopi s’applique-t-elle ?',
      a: `Oui — ${QUALIOPI_MENTION}. Même organisme, mêmes exigences qualité que pour les sessions en Île-de-France.`,
    },
    {
      q: 'Peut-on former uniquement les chargés d’affaires ou conducteurs ?',
      a: 'Oui. Le contenu est ajusté au public (commercial, conduite de travaux, études de prix) lors du cadrage en amont.',
    },
  ],
  ressources: [
    { href: LINKS.formationIaAppelsOffresBtp, label: 'Formation IA appels d’offres BTP' },
    { href: LINKS.iaDevis, label: 'Devis BTP avec l’IA' },
    ...ressourcesCommunes(),
  ],
};

const RENNES: MetroEditorialProfile = {
  editorialAngle:
    'Sur Rennes Métropole, nous aidons les PME du BTP à structurer leur gestion documentaire, leurs échanges clients et leurs premiers assistants IA métiers — en restant sur des exercices concrets et vérifiables.',
  pourquoiIa: [
    'Réduire le temps consacré aux emails, courriers et relances administratives.',
    'Classer et résumer des dossiers chantier pour un accès plus rapide.',
    'Uniformiser devis et propositions commerciales.',
    'Préparer des comptes rendus et PV plus lisibles.',
    'Tester des assistants IA sur des tâches support (sans automatiser sans contrôle).',
    'Former plusieurs métiers d’une même PME sur une session intra cohérente.',
  ],
  casUsageMetiers: [
    'Devis et propositions — TPE et PME du bâtiment',
    'Comptes rendus et courriers clients',
    'Analyse de pièces contractuelles (extraits CCTP / CCAP)',
    'Mémoires techniques courts',
    'Suivi des réserves et relances',
    'Assistants IA personnalisés (niveau avancé / approfondi)',
  ],
  faq: [
    {
      q: 'À partir de combien de participants organisez-vous une session à Rennes ?',
      a: 'Le catalogue prévoit des groupes (généralement 5 à 12 participants selon la formation ; 8 à 12 pour le niveau débutant Les bases de l’IA). Pour un effectif plus restreint, le cadrage se fait au devis.',
    },
    {
      q: 'Proposez-vous le niveau approfondi (14 h) à Rennes ?',
      a: `Oui, selon les formateurs disponibles sur la zone et le programme choisi (applications métier, agents IA). Voir le <a href="${LINKS.formations}">catalogue</a> et les formateurs listés ci-dessous.`,
    },
    {
      q: 'Les sessions sont-elles en français et sur le terrain BTP ?',
      a: 'Oui. Pédagogie en français, exercices sur documents bâtiment / TP, relecture humaine obligatoire.',
    },
    {
      q: 'Comment prendre rendez-vous avant un devis ?',
      a: `<a href="${LINKS.prendreRdv}">Prenez RDV</a> (15 minutes, rendez-vous découverte gratuit) pour préciser objectifs, public et modalités intra à Rennes.`,
    },
  ],
  ressources: [
    { href: LINKS.formationAssistantsIaPersonnalisesBtp, label: 'Créer ses assistants IA (7 h)' },
    { href: LINKS.formationIaDirigeantPmeBtp, label: 'Formation IA dirigeant PME BTP' },
    ...ressourcesCommunes(),
  ],
};

const METRO_EDITORIAL: Record<ServiceAreaId, MetroEditorialProfile | null> = {
  'ile-de-france': null,
  bordeaux: BORDEAUX,
  lyon: LYON,
  nantes: NANTES,
  rennes: RENNES,
};

export function getMetroEditorialForArea(area: ServiceArea): MetroEditorialProfile {
  const profile = METRO_EDITORIAL[area.id];
  if (!profile) {
    throw new Error(`Page métropole non définie pour ${area.id}`);
  }
  return profile;
}

export function getAllMetroFormationAreas(): readonly ServiceArea[] {
  return (Object.keys(METRO_EDITORIAL) as ServiceAreaId[])
    .filter((id) => METRO_EDITORIAL[id] !== null)
    .map((id) => SERVICE_AREAS[id]);
}