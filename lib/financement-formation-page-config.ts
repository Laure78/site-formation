/**
 * Page hub `/financement-formation` — métadonnées, FAQ, étapes (SSR).
 * Dernière vérification des sources officielles : 1er décembre 2026.
 */
import type { FAQItem } from '@/lib/faq';
import { LINKS } from '@/lib/internal-links';
import { SITE, SITE_FINANCEMENT } from '@/lib/site-config';

export const FINANCEMENT_FORMATION_PATH = '/financement-formation' as const;

export const FINANCEMENT_FORMATION_PAGE_H1 =
  'Financement de votre formation IA BTP : OPCO et FSE+';

/** Segment title — suffixe « | Laure Olivié » ajouté par `createPageMetadata`. */
export const FINANCEMENT_FORMATION_META_TITLE = 'Financement formation IA BTP : OPCO, FSE+';

export const FINANCEMENT_FORMATION_META_DESCRIPTION =
  'Formation IA BTP et maîtrise d’œuvre : financement Constructys, Atlas ou OPCO EP selon éligibilité. Organisme Qualiopi, présentiel en Île-de-France.';

/** Date de dernière vérification des informations (affichage + sitemap). */
export const FINANCEMENT_FORMATION_DATE_MODIFIED = '2026-12-01';

export const FINANCEMENT_FORMATION_HERO_SUBTITLE =
  'PME du bâtiment et des travaux publics, maîtrise d’œuvre, ingénierie et bureaux d’études : nous vous aidons à préparer votre dossier selon éligibilité — sans garantie de prise en charge.';

/** Formulation éditoriale unique — pages financement, FSE+ et FAQ associées. */
export const FINANCEMENT_FORMATION_FSE_PLUS_FORMULATION =
  'Des dispositifs FSE+ peuvent être mobilisés via votre OPCO, sous conditions et selon éligibilité ; ils ne constituent pas un financement automatique.' as const;

export const FINANCEMENT_FORMATION_FSE_DISCLAIMER = FINANCEMENT_FORMATION_FSE_PLUS_FORMULATION;

/** Incompatibilité commerciale — FSE+ Atlas et subrogation. */
export const FINANCEMENT_FORMATION_FSE_ATLAS_OFC = `Les dispositifs FSE+ de l’${SITE_FINANCEMENT.opcoMoe.nom} peuvent imposer la subrogation (prise en charge directe par l’OPCO). ${SITE.raisonSociale} ne pratique pas la subrogation dans le cadre de ses modalités commerciales actuelles : nos formations ne peuvent donc pas être présentées comme automatiquement finançables via le FSE+ Atlas tant que les modalités ne sont pas compatibles — contactez votre conseiller Atlas et ${SITE.marque} pour étudier les solutions selon éligibilité.`;

export const FINANCEMENT_FORMATION_OPCO_ROWS = [
  {
    activite: 'Bâtiment et travaux publics',
    opco: SITE_FINANCEMENT.opcoBtp.nom,
    opcoUrl: SITE_FINANCEMENT.opcoBtp.url,
    idcc: '—',
  },
  {
    activite: 'Bureaux d’études techniques et ingénierie',
    opco: SITE_FINANCEMENT.opcoMoe.nom,
    opcoUrl: SITE_FINANCEMENT.opcoMoe.url,
    idcc: 'IDCC 1486',
  },
  {
    activite: 'Économistes de la construction',
    opco: SITE_FINANCEMENT.opcoMoe.nom,
    opcoUrl: SITE_FINANCEMENT.opcoMoe.url,
    idcc: 'IDCC 3213',
  },
  {
    activite: 'Cabinets d’architecture',
    opco: SITE_FINANCEMENT.opcoEp.nom,
    opcoUrl: SITE_FINANCEMENT.opcoEp.url,
    idcc: 'IDCC 2332',
  },
] as const;

export const FINANCEMENT_FORMATION_ETAPES = [
  {
    n: 1,
    titre: 'Rendez-vous découverte',
    texte: 'Analyser votre besoin lors d’un rendez-vous découverte.',
  },
  {
    n: 2,
    titre: 'Identifier votre OPCO',
    texte: 'Identifier votre OPCO et vérifier les critères applicables à votre branche.',
  },
  {
    n: 3,
    titre: 'Devis et programme',
    texte: 'Recevoir votre devis et votre programme de formation.',
  },
  {
    n: 4,
    titre: 'Dépôt financeur',
    texte: 'Déposer votre demande de financement et respecter les conditions de contractualisation du financeur.',
  },
  {
    n: 5,
    titre: 'Formation',
    texte: 'Participer à la formation en présentiel en Île-de-France.',
  },
  {
    n: 6,
    titre: 'Justificatifs',
    texte: 'Recevoir les justificatifs nécessaires au règlement et au remboursement éventuel.',
  },
] as const;

export const FINANCEMENT_FORMATION_PARCOURS_ACCRORD =
  'Nous vous recommandons d’obtenir un accord écrit de prise en charge de votre OPCO avant le démarrage de la session, selon éligibilité.';

const { opcoBtp: btp, opcoMoe: atlas, opcoEp: ep } = SITE_FINANCEMENT;
const jours = SITE_FINANCEMENT.constructysDepotJoursCalendairesAvant;

export const FAQ_FINANCEMENT_FORMATION_PAGE: FAQItem[] = [
  {
    q: 'Quel OPCO finance les formations IA dans le BTP ?',
    a: `Les entreprises du bâtiment et des travaux publics relèvent en principe de <a href="${btp.url}">${btp.nom}</a>, au titre du plan de développement des compétences, selon éligibilité et convention collective. Conditions à jour : <a href="${btp.conditionsPriseEnChargeUrl}">conditions de prise en charge ${btp.nom}</a>. Dossier complet via eGestion au moins ${jours} jours calendaires avant la formation (règle 2026 — à confirmer sur le site officiel).`,
  },
  {
    q: 'Quel financement pour les bureaux d’études ?',
    a: `Les bureaux d’études techniques et l’ingénierie (IDCC 1486) relèvent en général de l’<a href="${atlas.url}">${atlas.nom}</a>. Les possibilités dépendent de l’effectif, de la branche professionnelle et des fonds disponibles — <a href="${atlas.criteresFinancementUrl}">critères de financement Atlas</a> · <a href="${atlas.planDevCompetencesUrl}">plan de développement des compétences</a>.`,
  },
  {
    q: 'Quel financement pour les cabinets d’architecture ?',
    a: `Les cabinets d’architecture (IDCC 2332) relèvent en principe de l’<a href="${ep.url}">${ep.nom}</a>. Une demande de prise en charge peut être étudiée selon les critères de leur branche — sans garantie. Le rattachement dépend de votre convention collective et de votre activité réelle.`,
  },
  {
    q: 'Une formation IA de 4 heures peut-elle être prise en charge ?',
    a: `Cela dépend de votre OPCO, de votre branche et des règles en vigueur : certaines campagnes ou branches imposent une durée minimale ou des plafonds. Aucune prise en charge n’est garantie. Cadrage possible en rendez-vous découverte — catalogue niveau 1 : 4 h selon éligibilité.`,
  },
  {
    q: 'Le FSE+ peut-il financer une formation IA ?',
    a: `${FINANCEMENT_FORMATION_FSE_DISCLAIMER} Pour l’${atlas.nom}, les campagnes FSE+ 2026-2027 sur l’intelligence artificielle relèvent de critères publics (durée minimale 3 h 30, Qualiopi, dépôt avant engagement, subrogation sur ce dispositif) — <a href="${atlas.fseBeneficierUrl}">bénéficier du FSE+ (Atlas)</a> · <a href="${atlas.fseFaqUrl}">FAQ FSE+ Atlas</a>. ${SITE.raisonSociale} ne pratique pas la subrogation : le FSE+ Atlas ne doit pas être considéré comme un financement automatique de nos sessions tant que les circuits ne sont pas compatibles.`,
  },
  {
    q: `Quel est le délai de dépôt d’un dossier ${btp.nom} ?`,
    a: `Pour les conditions 2026, le dossier complet doit en principe être transmis via eGestion au moins ${jours} jours calendaires avant le début de la formation. Vérifiez les <a href="${btp.conditionsPriseEnChargeUrl}">conditions officielles actualisées</a> et l’accord de votre conseiller avant engagement.`,
  },
  {
    q: 'Quels documents fournissez-vous ?',
    a: 'Devis, programme de formation, convention de formation, convocation, feuille d’émargement, certificat de réalisation et facture, selon les exigences de votre OPCO.',
  },
  {
    q: 'Pratiquez-vous la subrogation ?',
    a: 'Non, sauf accord écrit d’OFC. L’entreprise règle OFC (acompte à la signature de la convention, solde après la formation) puis peut se faire rembourser par son OPCO selon l’accord de financement et l’éligibilité. Certains dispositifs européens (FSE+) peuvent imposer d’autres circuits côté OPCO : vérifiez avec votre financeur. Voir aussi les <a href="/cgv">CGV</a>.',
  },
  {
    q: 'Vos formations sont-elles éligibles au CPF ?',
    a: 'Non. Nos formations s’adressent aux salariés d’entreprises en présentiel en Île-de-France ; elles ne sont pas éligibles au CPF.',
  },
  {
    q: 'Comment connaître le reste à charge de mon entreprise ?',
    a: `Le reste à charge dépend des plafonds et critères de votre OPCO, de votre effectif et de votre dossier — nous ne communiquons pas de barème de prise en charge sur cette page. Votre conseiller ${btp.nom}, ${atlas.nom} ou ${ep.nom} est référent ; nous préparons le devis et les pièces pédagogiques selon éligibilité.`,
  },
];

export const FINANCEMENT_FORMATION_EN_BREF = `${SITE.raisonSociale} (marque ${SITE.marque}) dispense des formations IA en présentiel en Île-de-France, certifiées Qualiopi (n° ${SITE.qualiopi.numero}), condition requise pour une demande de prise en charge OPCO selon éligibilité. Selon votre convention collective, votre financeur est en général ${btp.nom} (BTP), ${atlas.nom} (bureaux d’études, ingénierie, économistes) ou ${ep.nom} (architecture). Aucune prise en charge n’est garantie.`;

export const FINANCEMENT_FORMATION_BLOG_FSE = LINKS.blogFse2027FormationIaBtp;

export function financementFormationNdaMention(): string {
  return `NDA ${SITE.nda} — cet enregistrement ne vaut pas agrément de l’État.`;
}