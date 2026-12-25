/**
 * Landing — formation IA pour RH et responsables formation BTP.
 * Intention distincte de `/formation-ia-intra-entreprise-btp` (modalité)
 * et de `/ressources/guide-rh-btp-ia-ofc` (cas d’usage RH génériques).
 */
import type { FAQItem } from '@/lib/faq';
import { LINKS } from '@/lib/internal-links';
import { createPageMetadata } from '@/lib/seo';
import { SITE_FUNDING_COPY } from '@/lib/site-config';

export const FORMATION_IA_RH_PATH = LINKS.formationIaRhResponsableFormationBtp;

export const FORMATION_IA_RH_H1 =
  'Formation IA pour RH et responsables formation BTP' as const;

export const FORMATION_IA_RH_META_TITLE =
  'Formation IA responsable formation BTP | Laure Olivié' as const;

export const FORMATION_IA_RH_META_DESCRIPTION =
  'Formation IA responsable formation BTP : plan par métier, sessions intra et catalogue Qualiopi. Présentiel Paris 12e, intra IDF et métropoles. Demander un devis.' as const;

export const FORMATION_IA_RH_INTRO =
  'Vous construisez le plan de formation d’une entreprise du bâtiment ou des travaux publics ? Cette page aide à relier les métiers, les niveaux et les fiches catalogue — bases de l’IA, usages chantier, maîtrise d’œuvre, assistants — pour une session collective à Paris 12e ou une intra en présentiel en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux.' as const;

export function formationIaRhMetadata() {
  return createPageMetadata({
    title: 'Formation IA responsable formation BTP',
    titleAbsolute: FORMATION_IA_RH_META_TITLE,
    description: FORMATION_IA_RH_META_DESCRIPTION,
    descriptionFinal: true,
    path: FORMATION_IA_RH_PATH,
    openGraphTitle: FORMATION_IA_RH_META_TITLE,
    openGraphDescription: FORMATION_IA_RH_META_DESCRIPTION,
    appendAuthorSuffix: false,
    openGraphType: 'website',
  });
}

export function getFormationIaRhFaq(): FAQItem[] {
  return [
    {
      q: 'Cette page remplace-t-elle le catalogue des formations ?',
      a: `Non. Elle oriente les RH et responsables formation vers les fiches publiées. Le détail des programmes, durées et tarifs reste sur le <a href="${LINKS.formations}">catalogue</a>.`,
    },
    {
      q: 'Peut-on former plusieurs métiers dans une même session intra ?',
      a: `Oui, sous réserve d’adapter les exercices. L’organisation d’une session dédiée est décrite sur la page <a href="${LINKS.formationIaIntraEntrepriseBtp}">formation IA intra-entreprise BTP</a>.`,
    },
    {
      q: 'Les formations sont-elles éligibles au CPF ?',
      a: `${SITE_FUNDING_COPY.cpfIneligible}. ${SITE_FUNDING_COPY.pasFormationIndividuelle}`,
    },
    {
      q: 'Comment étudier une prise en charge OPCO ?',
      a: `${SITE_FUNDING_COPY.opcoConstructysSelonEligibilite} Détail : <a href="${LINKS.financement}">financement des formations</a>.`,
    },
    {
      q: 'Existe-t-il un guide pour les cas d’usage RH hors formation catalogue ?',
      a: `Oui : le <a href="${LINKS.guideRhBtpIaOfc}">guide RH BTP et IA</a> présente des cas d’usage (recrutement, onboarding, organisation). Il ne remplace pas une action de formation catalogue.`,
    },
  ];
}
