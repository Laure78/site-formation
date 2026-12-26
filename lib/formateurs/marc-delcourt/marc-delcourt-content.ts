/**
 * Contenu éditorial — fiche `/formateurs/marc-d` (vérifié, sans invention).
 */
import type { FAQItem } from '@/lib/faq';
import { FINANCEMENT_FORMULATION_PRUDENTE } from '@/lib/financement-copy';
import { LINKS } from '@/lib/internal-links';
import {
  filterLinksWhenParcoursMetiersHidden,
  isParcoursMetiers2027Visible,
} from '@/lib/parcours-metiers-2027-visibility';
import { PHOTOS } from '@/lib/photos';
import { MARC_DELCOURT_PROFILE_SEO } from '@/lib/formateurs/formateur-profile-seo-metadata';
import type { FormateurProfileModuleCardContent } from '@/lib/formateurs/profile-module-card-content';

export const MARC_DELCOURT_SLUG = 'marc-d' as const;

export const MARC_DELCOURT_PATH = `/formateurs/${MARC_DELCOURT_SLUG}` as const;

export const MARC_DELCOURT_METADATA = MARC_DELCOURT_PROFILE_SEO;

export const MARC_DELCOURT_EN_BREF =
  'Marc D. est formateur pour l’organisme de formation Laure Olivié, certifié Qualiopi. Ancien dirigeant de travaux publics (15 ans), il accompagne les PME du bâtiment sur le prix de revient, les marges et la trésorerie — présentiel, sessions collectives à Paris 12e, intra en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux.';

export const MARC_FORMATIONS_SECTION_ID = 'marc-formations' as const;

/** Contenus cartes modules — affectations `DIR-*` (parcours 2027). */
export const MARC_MODULE_FORMATION_CARDS: Record<
  string,
  FormateurProfileModuleCardContent
> = {
  'DIR-01': {
    photo: PHOTOS.accueilIaChantierLaptopPlansBtp2026,
    accroche:
      'Mieux connaître ses coûts pour construire des offres commercialement et économiquement cohérentes.',
    themes: [
      'Coûts directs et indirects',
      'Prix de revient',
      'Construction du prix de vente',
      'Marge et rentabilité',
    ],
  },
  'DIR-03': {
    photo: PHOTOS.accueilReferencePartenairesLaureOFC2026,
    accroche:
      'Mieux anticiper les besoins financiers de son entreprise et les décalages de paiement.',
    themes: [
      'Prévisions d’encaissement',
      'Décaissements de l’entreprise',
      'Besoins de trésorerie',
      'Anticipation des tensions financières',
    ],
  },
};

export const MARC_EXPERTISE_CARDS = [
  {
    key: 'prix',
    title: 'Prix de revient et chiffrage',
    body: 'Identifier les coûts directs et indirects, comprendre les composantes du prix de revient et construire des prix de vente cohérents.',
  },
  {
    key: 'marges',
    title: 'Rentabilité et pilotage des marges',
    body: 'Comprendre les écarts entre les coûts prévisionnels et les coûts réels afin de mieux éclairer les décisions de gestion.',
  },
  {
    key: 'tresorerie',
    title: 'Trésorerie et pilotage financier',
    body: 'Anticiper les décalages entre les dépenses de chantier et les encaissements clients.',
  },
] as const;

export const MARC_PUBLIC_CIBLE = [
  'Dirigeants de PME du bâtiment et des travaux publics',
  'Chargés d’affaires',
  'Responsables administratifs et financiers',
  'Responsables de gestion',
  'Collaborateurs amenés à participer au pilotage économique d’une PME du BTP',
] as const;

const MARC_MAILLAGE_ALL = [
  { href: LINKS.formateurs, label: 'Nos formateurs' },
  { href: LINKS.parcoursDirigeantPmeBtp, label: 'Parcours dirigeant de PME BTP' },
  { href: LINKS.iaDevis, label: 'Formation IA devis et chiffrage' },
  { href: LINKS.formations, label: 'Catalogue des formations' },
  { href: LINKS.financement, label: 'Financement Constructys' },
  { href: LINKS.aPropos, label: 'Présentation de l’organisme' },
] as const;

export const MARC_MAILLAGE = filterLinksWhenParcoursMetiersHidden(MARC_MAILLAGE_ALL);

export function getMarcDelcourtFaqItems(): readonly FAQItem[] {
  return [
    {
      q: 'Qui est Marc D. ?',
      a: 'Marc D. est un formateur spécialisé dans la direction et la gestion des PME du BTP. Ancien dirigeant d’une entreprise de travaux publics pendant 15 ans, il intervient notamment sur les problématiques de prix de revient, de marges et de trésorerie.',
    },
    {
      q: 'Quelles formations propose Marc D. ?',
      a: isParcoursMetiers2027Visible()
        ? 'Deux formations sont prévues : calculer ses prix de revient et fixer ses prix de vente (module DIR-01), ainsi qu’organiser sa trésorerie et anticiper ses besoins (module DIR-03). Demandez le programme pour cadrer votre besoin.'
        : 'Marc D. intervient sur les thématiques de gestion des PME du BTP : prix de revient, marges et trésorerie. Consultez le catalogue des formations ou échangez par téléphone pour cadrer votre besoin.',
    },
    {
      q: 'Pourquoi se former au calcul des prix de revient dans le BTP ?',
      a: 'Le calcul du prix de revient permet de mieux connaître les coûts d’une prestation ou d’un chantier, de construire un prix de vente cohérent et d’évaluer sa rentabilité prévisionnelle.',
    },
    {
      q: 'Où se déroulent les formations ?',
      a: 'Les formations sont prévues en présentiel : sessions collectives au 61 rue de Lyon, 75012 Paris, et intra-entreprise dans les locaux de l’entreprise en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux.',
    },
    {
      q: 'Quel organisme propose ces formations ?',
      a: `Les formations sont proposées par l’organisme de formation Laure Olivié, certifié Qualiopi au titre des actions de formation.`,
    },
    {
      q: 'Une prise en charge par Constructys est-elle possible ?',
      a: `${FINANCEMENT_FORMULATION_PRUDENTE} Voir le <a href="${LINKS.financement}">guide financement Constructys</a> pour les conditions applicables.`,
    },
  ];
}