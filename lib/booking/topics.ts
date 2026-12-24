/**
 * Sujets du rendez-vous découverte + présélection selon `?src=` (aucune donnée perso).
 */

export const BOOKING_TOPICS = [
  { value: 'former-equipes', label: "Former mes équipes à l'intelligence artificielle" },
  { value: 'appels-offres', label: "Répondre aux appels d'offres avec l'IA" },
  { value: 'suivi-chantier', label: 'Améliorer le suivi de chantier' },
  { value: 'maitrise-oeuvre', label: "Utiliser l'IA en maîtrise d'œuvre" },
  { value: 'amo', label: "Utiliser l'IA en assistance à maîtrise d'ouvrage" },
  { value: 'assistants-metier', label: 'Créer des assistants IA métier' },
  { value: 'agents-ia', label: 'Développer des agents IA' },
  { value: 'automatiser', label: 'Automatiser des tâches répétitives' },
  { value: 'application-metier', label: "Développer une application métier avec l'IA" },
  { value: 'formation-sur-mesure', label: 'Organiser une formation sur mesure' },
  { value: 'financement', label: 'Étudier les possibilités de financement' },
  { value: 'partenariat', label: 'Échanger sur un partenariat' },
  { value: 'autre', label: 'Autre demande' },
] as const;

export type BookingTopic = (typeof BOOKING_TOPICS)[number]['value'];

const SRC_TOPIC_RULES: { test: RegExp; topic: BookingTopic }[] = [
  { test: /appel|dce|ao-|veille-ao|memoire-technique/, topic: 'appels-offres' },
  { test: /conducteur|conduite-travaux|suivi-chantier|chantier|cr-chantier/, topic: 'suivi-chantier' },
  { test: /maitrise-oeuvre|moe|opc/, topic: 'maitrise-oeuvre' },
  { test: /assistance-maitrise|amo/, topic: 'amo' },
  { test: /agents-ia|agent/, topic: 'agents-ia' },
  { test: /assistants-ia|assistant/, topic: 'assistants-metier' },
  { test: /automatis/, topic: 'automatiser' },
  { test: /application-metier|developpement-web|sans-coder/, topic: 'application-metier' },
  { test: /financement|constructys|opco/, topic: 'financement' },
  { test: /partenariat|nous-rejoindre|recrut/, topic: 'partenariat' },
  { test: /intra|sur-mesure/, topic: 'formation-sur-mesure' },
  { test: /formation|catalogue|dirigeant|equipe/, topic: 'former-equipes' },
];

export function isBookingTopic(value: string | null | undefined): value is BookingTopic {
  return BOOKING_TOPICS.some((t) => t.value === value);
}

export function topicLabel(value: string | null | undefined): string {
  return BOOKING_TOPICS.find((t) => t.value === value)?.label ?? 'Autre demande';
}

/** Déduit le sujet depuis la page d'origine (`?src=`). */
export function topicFromSrc(src: string | null | undefined): BookingTopic {
  const normalized = (src ?? '').trim().toLowerCase();
  if (!normalized || normalized === 'direct' || normalized === 'unspecified') {
    return 'former-equipes';
  }
  for (const rule of SRC_TOPIC_RULES) {
    if (rule.test.test(normalized)) return rule.topic;
  }
  return 'former-equipes';
}

export const BOOKING_HEADCOUNT = [
  { value: '1', label: '1 personne' },
  { value: '2-5', label: '2 à 5 personnes' },
  { value: '6-12', label: '6 à 12 personnes' },
  { value: '13-25', label: '13 à 25 personnes' },
  { value: '25+', label: 'Plus de 25 personnes' },
  { value: 'a-definir', label: 'À définir' },
] as const;
