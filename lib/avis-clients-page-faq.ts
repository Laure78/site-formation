import type { FAQItem } from '@/lib/faq';
import { PREUVES } from '@/lib/constants';
import { LINKS } from '@/lib/internal-links';
import { SCHEMA_GOOGLE_REVIEW_SUBMIT_URL, SCHEMA_GOOGLE_REVIEWS_VIEW_URL } from '@/lib/schema-constants';

/** FAQ page `/avis-clients` — alignée sur le contenu réellement affiché. */
export const FAQ_AVIS_CLIENTS_PAGE: readonly FAQItem[] = [
  {
    q: 'Où consulter les avis sur les formations de Laure Olivié ?',
    a: `La fiche <a href="${SCHEMA_GOOGLE_REVIEWS_VIEW_URL}" rel="noopener noreferrer" target="_blank">Google Business Profile</a> regroupe tous les avis publics. Cette page <a href="${LINKS.avisClients}">avis clients</a> en propose une sélection (jusqu'à 12 extraits) lorsque l'accès technique ou les droits de republication le permettent ; sinon elle renvoie vers Google pour lire l'intégralité des témoignages.`,
  },
  {
    q: 'Quelle est la différence entre la note Google et les indicateurs Qualiopi ?',
    a: `La note affichée sur Google provient des avis laissés sur la fiche Maps (consultation publique). Les indicateurs OFC (${PREUVES.satisfaction}/5, ${PREUVES.repondants} répondants, période ${PREUVES.periode}) proviennent des questionnaires de satisfaction à l'issue des sessions et sont détaillés sur <a href="${LINKS.indicateursResultats}">indicateurs de résultats</a>.`,
  },
  {
    q: 'Comment déposer un avis après une formation ?',
    a: `Après votre session en présentiel, vous pouvez publier un avis sur Google via le lien officiel : <a href="${SCHEMA_GOOGLE_REVIEW_SUBMIT_URL}" rel="noopener noreferrer" target="_blank">laisser un avis Google</a>. Les retours détaillés sur nos <a href="${LINKS.retoursFormations}">interventions</a> sont aussi présentés sur le hub retours de formation.`,
  },
];