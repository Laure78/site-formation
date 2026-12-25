/**
 * Sujets du rendez-vous découverte + présélection selon `?src=` (aucune donnée perso).
 */

export const BOOKING_TOPICS = [
  { value: 'former-equipes', label: "Former mes équipes à l'intelligence artificielle" },
  { value: 'assistants-metier', label: 'Créer des assistants IA métier' },
  { value: 'agents-ia', label: 'Développer des agents IA' },
  { value: 'autre', label: 'Autre demande' },
] as const;

export type BookingTopic = (typeof BOOKING_TOPICS)[number]['value'];

const LEGACY_TOPIC_LABELS: Record<string, string> = {
  'appels-offres': "Répondre aux appels d'offres avec l'IA",
  'suivi-chantier': 'Améliorer le suivi de chantier',
  'maitrise-oeuvre': "Utiliser l'IA en maîtrise d'œuvre",
  amo: "Utiliser l'IA en assistance à maîtrise d'ouvrage",
  automatiser: 'Automatiser des tâches répétitives',
  'application-metier': "Développer une application métier avec l'IA",
  'formation-sur-mesure': 'Organiser une formation sur mesure',
  financement: 'Étudier les possibilités de financement',
  partenariat: 'Échanger sur un partenariat',
};

const SRC_TOPIC_RULES: { test: RegExp; topic: BookingTopic }[] = [
  { test: /agents-ia|agent/, topic: 'agents-ia' },
  { test: /assistants-ia|assistant/, topic: 'assistants-metier' },
  { test: /partenariat|nous-rejoindre|recrut|financement|constructys|opco/, topic: 'autre' },
  { test: /formation|catalogue|dirigeant|equipe|appel|dce|chantier|moe|amo|automatis|application-metier|intra|sur-mesure/, topic: 'former-equipes' },
];

export function isBookingTopic(value: string | null | undefined): value is BookingTopic {
  return BOOKING_TOPICS.some((t) => t.value === value);
}

export function topicLabel(value: string | null | undefined): string {
  if (!value) return 'Autre demande';
  return BOOKING_TOPICS.find((t) => t.value === value)?.label ?? LEGACY_TOPIC_LABELS[value] ?? 'Autre demande';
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
