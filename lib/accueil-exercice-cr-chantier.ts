/**
 * Exercice pédagogique d’accueil — compte rendu de chantier avec l’IA.
 * Cas fictif, données préétablies. Aucun appel à un modèle d’IA.
 */

export const EXERCICE_CR_PLACEHOLDER_NOTES = '[COLLER ICI LES NOTES DE CHANTIER]' as const;

export const EXERCICE_CR_META = {
  operation: 'Résidence Les Jardins',
  programme: '42 logements collectifs',
  batiment: 'B',
  reunionLabel: 'lundi 8 mars 2027',
  reunionDateIso: '2027-03-08',
  document: 'notes brutes de réunion',
  nature: 'cas fictif',
} as const;

export const EXERCICE_CR_NOTES_CORPS = `R+2 – Plaquiste en retard de 5 jours.
Renfort de deux compagnons annoncé pour mercredi,
à confirmer.

Électricien bloqué dans trois logements.
Cloisons non terminées.

Menuisier : plans de pose à transmettre jeudi avant midi.
Toujours pas de confirmation pour la livraison des portes.

Infiltration constatée en toiture-terrasse.
Étancheur attendu mardi matin pour diagnostic.
Origine de l’infiltration inconnue.

Peintre prévu lundi prochain, uniquement si les cloisons
sont terminées.

La maîtrise d’ouvrage demande un planning actualisé
pour vendredi. Responsable de la mise à jour non désigné.` as const;

export const EXERCICE_CR_NOTES_AFFICHEES = `« ${EXERCICE_CR_NOTES_CORPS} »` as const;

export const EXERCICE_CR_NOTES_POUR_PROMPT = `Opération : ${EXERCICE_CR_META.operation}
Programme : ${EXERCICE_CR_META.programme}
Bâtiment : ${EXERCICE_CR_META.batiment}
Réunion de chantier : ${EXERCICE_CR_META.reunionLabel}
Document : ${EXERCICE_CR_META.document}
Nature : ${EXERCICE_CR_META.nature}

${EXERCICE_CR_NOTES_CORPS}` as const;

export const EXERCICE_CR_PROMPT = `Tu es un assistant spécialisé en conduite de travaux
et en coordination de chantier TCE.

Je vais te transmettre les notes brutes d’une réunion
de chantier.

Ta mission est de préparer un projet de compte rendu
professionnel destiné aux intervenants de l’opération.

1. Présente les informations générales du chantier.

2. Rédige une synthèse des faits marquants.

3. Crée un tableau de suivi comportant :
- Le lot concerné.
- Le constat.
- L’action à réaliser.
- Le responsable explicitement identifié.
- L’échéance.
- Le statut.

4. Identifie les dépendances entre les corps d’état.

5. Signale les risques de retard et les conséquences
potentielles sur le planning.

6. Distingue clairement :
- Les faits constatés.
- Les engagements confirmés.
- Les prévisions.
- Les hypothèses.
- Les informations manquantes.

7. Liste les points à faire valider avant diffusion.

8. Prépare deux projets de mails de relance :
- Un pour le plaquiste.
- Un pour le menuisier.

Règles impératives :

- Utilise exclusivement les informations fournies.
- N’invente aucune responsabilité.
- N’invente aucune date.
- Ne transforme pas une prévision en engagement.
- Ne déduis pas la cause d’un désordre sans diagnostic.
- Ne qualifie pas juridiquement les responsabilités.
- Indique « À préciser » lorsqu’une information manque.
- Calcule les dates relatives uniquement à partir de
  la date de réunion lorsqu’elles sont sans ambiguïté.
- Distingue les actions proposées des décisions actées.
- Signale toute incohérence éventuelle.

Présente un document clair, synthétique et directement
exploitable après validation du conducteur de travaux.

Notes de réunion :

${EXERCICE_CR_PLACEHOLDER_NOTES}` as const;

export function buildPromptSeul(): string {
  return EXERCICE_CR_PROMPT;
}

export function buildPromptAvecNotes(): string {
  return EXERCICE_CR_PROMPT.replace(
    EXERCICE_CR_PLACEHOLDER_NOTES,
    EXERCICE_CR_NOTES_POUR_PROMPT,
  );
}

export const EXERCICE_CR_LOTS = [
  'Plâtrerie',
  'Électricité',
  'Menuiserie',
  'Étanchéité',
  'Peinture',
] as const;

export type ExerciceCrStatutKind =
  | 'a-confirmer'
  | 'bloque'
  | 'attendu'
  | 'manquant'
  | 'sous-condition'
  | 'demande';

export type ExerciceCrAction = {
  lot: string;
  action: string;
  responsable: string;
  date: string;
  statut: string;
  kind: ExerciceCrStatutKind;
};

export const EXERCICE_CR_ACTIONS: readonly ExerciceCrAction[] = [
  {
    lot: 'Plâtrerie',
    action: 'Confirmer la mobilisation de deux compagnons',
    responsable: 'Responsable proposé : Plaquiste',
    date: 'Renfort envisagé le 10/03/2027',
    statut: 'À confirmer',
    kind: 'a-confirmer',
  },
  {
    lot: 'Électricité',
    action: 'Reprendre les travaux dans les trois logements',
    responsable: 'Électricien',
    date: 'Après achèvement des cloisons, date à déterminer',
    statut: 'Bloqué',
    kind: 'bloque',
  },
  {
    lot: 'Menuiserie',
    action: 'Transmettre les plans de pose',
    responsable: 'Menuisier',
    date: '11/03/2027 avant 12 h',
    statut: 'Attendu',
    kind: 'attendu',
  },
  {
    lot: 'Menuiserie',
    action: 'Obtenir la date de livraison des portes',
    responsable: 'Responsable du suivi : À préciser',
    date: 'À confirmer',
    statut: 'Information manquante',
    kind: 'manquant',
  },
  {
    lot: 'Étanchéité',
    action: 'Réaliser le diagnostic de l’infiltration',
    responsable: 'Étancheur',
    date: '09/03/2027 au matin',
    statut: 'Intervention attendue',
    kind: 'attendu',
  },
  {
    lot: 'Peinture',
    action: 'Vérifier les conditions de démarrage',
    responsable: 'Responsable du contrôle : À préciser',
    date: 'Démarrage envisagé le 15/03/2027',
    statut: 'Sous condition',
    kind: 'sous-condition',
  },
  {
    lot: 'Coordination',
    action: 'Transmettre le planning actualisé à la MOA',
    responsable: 'À préciser',
    date: 'Date demandée : 12/03/2027',
    statut: 'Demandé',
    kind: 'demande',
  },
] as const;

export const EXERCICE_CR_INDICATEURS = [
  { valeur: EXERCICE_CR_LOTS.length, libelle: 'lots concernés' },
  { valeur: 3, libelle: 'logements bloqués pour l’électricité' },
  { valeur: 5, libelle: 'jours de retard en plâtrerie' },
  { valeur: 1, libelle: 'infiltration à diagnostiquer' },
] as const;

export const EXERCICE_CR_SYNTHESE =
  'Un retard de cinq jours est constaté sur les travaux de plâtrerie au R+2. Cette situation bloque l’intervention de l’électricien dans trois logements et pourrait décaler le démarrage des travaux de peinture. Une infiltration a également été constatée en toiture-terrasse. Un diagnostic est attendu afin d’en déterminer l’origine. La maîtrise d’ouvrage demande un planning actualisé pour le vendredi 12 mars 2027.';

export const EXERCICE_CR_MAILS = [
  {
    id: 'plaquiste',
    titre: 'Mail 1 — Plaquiste',
    objet: 'Résidence Les Jardins – Avancement des cloisons R+2',
    corps: `Bonjour,

À la suite de notre réunion du 8 mars, pouvez-vous
nous confirmer la mobilisation des deux compagnons
supplémentaires envisagée pour le mercredi 10 mars ?

Merci également de nous communiquer votre date prévisionnelle
d’achèvement des cloisons au R+2.

Cette information est nécessaire pour organiser la reprise
des travaux électriques dans les trois logements concernés
et vérifier le maintien de l’intervention du peintre.

Cordialement,

La conduite de travaux`,
  },
  {
    id: 'menuisier',
    titre: 'Mail 2 — Menuisier',
    objet: 'Résidence Les Jardins – Plans de pose et livraison des portes',
    corps: `Bonjour,

À la suite de notre réunion du 8 mars, merci de nous
transmettre les plans de pose pour le jeudi 11 mars
avant 12 h.

Pouvez-vous également nous confirmer la date prévisionnelle
de livraison des portes afin d’actualiser le planning
des interventions ?

Cordialement,

La conduite de travaux`,
  },
] as const;

export function formatMailACopier(mail: (typeof EXERCICE_CR_MAILS)[number]): string {
  return `Objet : ${mail.objet}\n\n${mail.corps}`;
}

export const EXERCICE_CR_SYNTHESE_DIRECTION =
  'La plâtrerie accuse cinq jours de retard au R+2, avec un impact immédiat sur l’électricité et un risque de décalage de la peinture. Le renfort annoncé reste à confirmer. Un diagnostic d’infiltration est également attendu. Les priorités sont de sécuriser la reprise des travaux, d’obtenir la date de livraison des portes et de désigner le responsable de l’actualisation du planning demandé pour le 12 mars.';

export type QuizChoice = 'confirme' | 'contredit' | 'impossible';

export const QUIZ_CHOICES: readonly { id: QuizChoice; label: string }[] = [
  { id: 'confirme', label: 'Confirmé par les notes' },
  { id: 'contredit', label: 'Contredit par les notes' },
  { id: 'impossible', label: 'Impossible à confirmer' },
] as const;

export type ExerciceCrQuestion = {
  id: string;
  affirmation: string;
  bonneReponse: QuizChoice;
  explication: string;
  extraitSource: string;
};

export const EXERCICE_CR_QUESTIONS: readonly ExerciceCrQuestion[] = [
  {
    id: 'q1',
    affirmation: 'Le plaquiste accuse cinq jours de retard.',
    bonneReponse: 'confirme',
    explication: 'Le retard de cinq jours est explicitement mentionné.',
    extraitSource: 'R+2 – Plaquiste en retard de 5 jours.',
  },
  {
    id: 'q2',
    affirmation: 'Deux compagnons supplémentaires seront présents le mercredi 10 mars.',
    bonneReponse: 'impossible',
    explication: 'Le renfort est annoncé mais reste à confirmer.',
    extraitSource: 'Renfort de deux compagnons annoncé pour mercredi, à confirmer.',
  },
  {
    id: 'q3',
    affirmation: 'Le menuisier livrera les portes jeudi avant midi.',
    bonneReponse: 'impossible',
    explication:
      'L’échéance du jeudi avant midi concerne les plans de pose. La date de livraison des portes reste inconnue.',
    extraitSource:
      'Menuisier : plans de pose à transmettre jeudi avant midi. Toujours pas de confirmation pour la livraison des portes.',
  },
  {
    id: 'q4',
    affirmation: 'L’électricien peut intervenir immédiatement dans les trois logements.',
    bonneReponse: 'contredit',
    explication: 'Les cloisons inachevées bloquent actuellement l’intervention de l’électricien.',
    extraitSource: 'Électricien bloqué dans trois logements. Cloisons non terminées.',
  },
  {
    id: 'q5',
    affirmation: 'L’infiltration provient d’un défaut de la membrane d’étanchéité.',
    bonneReponse: 'impossible',
    explication: 'L’origine de l’infiltration est inconnue. Le diagnostic n’a pas encore été réalisé.',
    extraitSource:
      'Infiltration constatée en toiture-terrasse. Étancheur attendu mardi matin pour diagnostic. Origine de l’infiltration inconnue.',
  },
  {
    id: 'q6',
    affirmation: 'Le conducteur de travaux est chargé de transmettre le planning actualisé vendredi.',
    bonneReponse: 'impossible',
    explication:
      'La date demandée est connue, mais le responsable de l’actualisation du planning n’a pas été désigné.',
    extraitSource:
      'La maîtrise d’ouvrage demande un planning actualisé pour vendredi. Responsable de la mise à jour non désigné.',
  },
] as const;

export function scoreQuiz(answers: readonly (QuizChoice | null)[]): number {
  return EXERCICE_CR_QUESTIONS.reduce((score, question, index) => {
    return answers[index] === question.bonneReponse ? score + 1 : score;
  }, 0);
}

export function messageScoreQuiz(score: number): string {
  if (score >= 6) {
    return 'Vous avez distingué les faits établis des informations qui nécessitent une vérification.';
  }
  if (score >= 4) {
    return 'Vous avez identifié la majorité des points de vigilance. Consultez les corrections avant de valider le compte rendu.';
  }
  return 'Plusieurs informations nécessitent une nouvelle lecture des notes de chantier. Découvrez les points à vérifier.';
}

export function libelleChoixQuiz(choice: QuizChoice): string {
  return QUIZ_CHOICES.find((item) => item.id === choice)?.label ?? choice;
}
