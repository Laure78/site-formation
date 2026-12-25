/**
 * Page hub `/financement-formation` — métadonnées, FAQ, étapes (SSR).
 * Dernière vérification des sources officielles : 19 décembre 2026.
 */
import type { FAQItem } from '@/lib/faq';
import {
  ATLAS_CRITERES_AFFICHES,
  CONSTRUCTYS_2027,
  OPCO_EP_ARCHITECTURE_2026,
} from '@/lib/financement-formation-baremes';
import { LINKS } from '@/lib/internal-links';
import { SITE, SITE_FINANCEMENT, SITE_PAIEMENT, SITE_PAYMENT_COPY } from '@/lib/site-config';

export const FINANCEMENT_FORMATION_PATH = '/financement-formation' as const;

export const FINANCEMENT_FORMATION_PAGE_H1 =
  'Un financement OPCO selon éligibilité. Des démarches pour votre formation IA BTP.';

/** Segment title — suffixe « | Laure Olivié » ajouté par `createPageMetadata`. */
export const FINANCEMENT_FORMATION_META_TITLE = 'Financement formation IA BTP : OPCO';

export const FINANCEMENT_FORMATION_META_DESCRIPTION =
  'Barème Constructys 2027 et critères Atlas 2026. Simulateur et exemples de reste à charge. Prise en charge selon éligibilité, formation IA BTP en présentiel.';

/** Date de dernière vérification des informations (affichage + sitemap). */
export const FINANCEMENT_FORMATION_DATE_MODIFIED = '2026-12-25';

export const FINANCEMENT_FORMATION_HERO_SUBTITLE =
  'PME du bâtiment et des travaux publics, maîtrise d’œuvre, ingénierie, bureaux d’études et cabinets d’architecture : nous vous fournissons le devis, le programme et les justificatifs ; votre entreprise dépose sa demande auprès de son OPCO. Prise en charge selon éligibilité — sans garantie.';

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
    texte: 'Participer à la formation en présentiel : sessions collectives au 61 rue de Lyon, 75012 Paris, ou intra en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux.',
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
    a: `Les entreprises du bâtiment et des travaux publics relèvent en principe de <a href="${btp.url}">${btp.nom}</a>, au titre du plan de développement des compétences, selon éligibilité et convention collective. Barème Constructys 2027, valable pour les formations démarrant dès le 1er janvier 2027 : le Bâtiment indique ${CONSTRUCTYS_2027.batiment.moins11.plafondHoraireHt} € HT/h/stagiaire sous 11 salariés (plafond intra ${CONSTRUCTYS_2027.batiment.moins11.plafondIntraGroupeHeureHt} € HT/h/groupe) et ${CONSTRUCTYS_2027.batiment.de11aMoins50.plafondHoraireHt} € HT/h/stagiaire de 11 à 49 salariés (plafond intra ${CONSTRUCTYS_2027.batiment.de11aMoins50.plafondIntraGroupeHeureHt} € HT/h/groupe). Les Travaux Publics indiquent ${CONSTRUCTYS_2027.travauxPublics.plafondHoraireHt} € HT/h/stagiaire, dans la limite d’un budget annuel de ${CONSTRUCTYS_2027.travauxPublics.budgetAnnuelMoins50Ht} € HT. Sous réserve d’accord de votre OPCO. <a href="${btp.conditionsPriseEnChargeUrl}">Conditions Constructys</a>. Dossier complet via eGestion au moins ${jours} jours calendaires avant la formation.`,
  },
  {
    q: 'Quel financement pour les bureaux d’études ?',
    a: `Les bureaux d’études techniques et l’ingénierie (IDCC 1486) relèvent en général de l’<a href="${atlas.url}">${atlas.nom}</a>. Au 19 décembre 2026, les critères 2027 ne sont pas publiés. Les critères 2026 encore affichés indiquent, pour le plan de développement des compétences des moins de 50 salariés, ${ATLAS_CRITERES_AFFICHES.bureauxEtudes.moins11PlafondAnnuelHt} € HT/an sous 11 salariés et ${ATLAS_CRITERES_AFFICHES.bureauxEtudes.de11a49PlafondAnnuelHt} € HT/an de 11 à 49 salariés. <a href="${atlas.criteresBureauxEtudesUrl}">Critères bureaux d’études</a> · <a href="${atlas.planDevCompetencesUrl}">plan de développement des compétences</a>.`,
  },
  {
    q: 'Quel financement pour les cabinets d’architecture ?',
    a: `Les salariés d’un cabinet d’architecture (IDCC ${OPCO_EP_ARCHITECTURE_2026.idcc}) relèvent en principe de l’<a href="${ep.url}">${ep.nom}</a>. Au 19 décembre 2026, la fiche architecture affiche encore les critères 2026 : plafond annuel de ${OPCO_EP_ARCHITECTURE_2026.plafondAnnuelMoins11Ht} € HT sous 11 salariés et de ${OPCO_EP_ARCHITECTURE_2026.plafondAnnuel11a49Ht} € HT de 11 à 49 salariés, avec un coût horaire selon le type d’action. Les critères 2027 ne sont pas publiés. <a href="${ep.criteresArchitectureUrl}">Critères entreprises d’architecture</a>.`,
  },
  {
    q: 'Une formation IA de 4 heures peut-elle être prise en charge ?',
    a: `Cela dépend de votre OPCO, de votre branche et des règles en vigueur. La fiche OPCO EP architecture 2026 indique une durée minimale de ${OPCO_EP_ARCHITECTURE_2026.dureeMinimaleHeures} h. Les critères économistes Atlas 2026 excluent les formations de moins de 3,5 h. Aucune prise en charge n’est garantie. Catalogue niveau 1 : 4 h, selon éligibilité.`,
  },
  {
    q: 'Le FSE+ peut-il financer une formation IA ?',
    a: `${FINANCEMENT_FORMATION_FSE_DISCLAIMER} Pour l’${atlas.nom}, les campagnes FSE+ 2026-2027 sur l’intelligence artificielle relèvent de critères publics (durée minimale 3 h 30, Qualiopi, dépôt avant engagement, subrogation sur ce dispositif) — <a href="${atlas.fseBeneficierUrl}">bénéficier du FSE+ (Atlas)</a> · <a href="${atlas.fseFaqUrl}">FAQ FSE+ Atlas</a>. ${SITE.raisonSociale} ne pratique pas la subrogation : le FSE+ Atlas ne doit pas être considéré comme un financement automatique de nos sessions tant que les circuits ne sont pas compatibles.`,
  },
  {
    q: `Quel est le délai de dépôt d’un dossier ${btp.nom} ?`,
    a: `Pour les actions qui démarrent à partir du 1er janvier 2027, le dossier complet doit parvenir à Constructys au moins ${jours} jours calendaires avant le début de la formation, via eGestion. Un dossier hors délai n’est pas financé. <a href="${btp.conditionsPriseEnChargeUrl}">Conditions officielles</a>.`,
  },
  {
    q: 'Quels documents fournissez-vous ?',
    a: 'Devis, programme de formation, convention de formation, convocation, feuille d’émargement, certificat de réalisation et facture, selon les exigences de votre OPCO.',
  },
  {
    q: 'Pratiquez-vous la subrogation ?',
    a: `Non, sauf accord écrit d’OFC. L’entreprise règle OFC (acompte de ${SITE_PAIEMENT.tauxAcomptePourcent} % à la commande, solde de ${SITE_PAIEMENT.tauxSoldePourcent} % selon le devis) puis peut se faire rembourser par son OPCO selon l’accord de financement et l’éligibilité. ${SITE_PAYMENT_COPY.acompteSoldeCourt} Certains dispositifs européens (FSE+) peuvent imposer d’autres circuits côté OPCO : vérifiez avec votre financeur. Voir aussi les <a href="${LINKS.cgv}">CGV</a>.`,
  },
  {
    q: 'Vos formations sont-elles éligibles au CPF ?',
    a: 'Non. Nos formations s’adressent aux salariés d’entreprises, en présentiel (sessions collectives à Paris 12e, intra en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux) ; elles ne sont pas éligibles au CPF.',
  },
  {
    q: 'Comment connaître le reste à charge de mon entreprise ?',
    a: `Le reste à charge dépend des plafonds publiés, de votre effectif, du tarif de la formation et de l’accord du financeur. Le barème Constructys 2027 et les critères Atlas et OPCO EP encore affichés pour 2026 sont détaillés plus haut sur cette page. Sous réserve d’accord de votre OPCO. Votre conseiller ${btp.nom}, ${atlas.nom} ou ${ep.nom} reste référent. Nous préparons le devis et les pièces pédagogiques.`,
  },
];

export const FINANCEMENT_FORMATION_EN_BREF = `${SITE.marque} dispense des formations IA en présentiel (sessions collectives au 61 rue de Lyon, 75012 Paris ; intra en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux), certifiées Qualiopi (n° ${SITE.qualiopi.numero}), condition requise pour une demande de prise en charge OPCO selon éligibilité. Selon votre convention collective, votre financeur est en général ${btp.nom} (BTP), ${atlas.nom} (bureaux d’études, ingénierie, économistes) ou ${ep.nom} (architecture). Aucune prise en charge n’est garantie.`;

export const FINANCEMENT_FORMATION_BLOG_FSE = LINKS.blogFse2027FormationIaBtp;

export function financementFormationNdaMention(): string {
  return `NDA ${SITE.nda} — cet enregistrement ne vaut pas agrément de l’État.`;
}