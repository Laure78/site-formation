import { Calculator, LineChart, Wallet } from 'lucide-react';
import { contactDevisHref } from '@/lib/contact-href';
import { getPillarPageContentUpdatedAt } from '@/lib/content-updated-at';
import { FINANCEMENT_FORMULATION_PRUDENTE } from '@/lib/financement-copy';
import type { FormateurProfilePageSpec } from '@/lib/formateurs/formateur-profile-page-spec';
import type { FormateurProfile } from '@/lib/formateurs';
import {
  MARC_EXPERTISE_CARDS,
  MARC_FORMATIONS_SECTION_ID,
  MARC_MAILLAGE,
  MARC_MODULE_FORMATION_CARDS,
  MARC_PUBLIC_CIBLE,
  getMarcDelcourtFaqItems,
} from '@/lib/formateurs/marc-delcourt/marc-delcourt-content';
import { getMarcDelcourtPageJsonLd } from '@/lib/formateurs/marc-delcourt/marc-delcourt-schema';
import { isParcoursMetiers2027Visible } from '@/lib/parcours-metiers-2027-visibility';

const EXPERTISE_SECTION_ID = 'marc-expertises';
const PARCOURS_SECTION_ID = 'marc-parcours';
const PEDAGOGIE_SECTION_ID = 'marc-pedagogie';

export function buildMarcDelcourtPageSpec(formateur: FormateurProfile): FormateurProfilePageSpec {
  const parcoursVisible = isParcoursMetiers2027Visible();
  const informHref = contactDevisHref({
    src: 'formateur-marc-delcourt',
    objet: 'devis',
  });
  const programmeHref = contactDevisHref({
    src: 'formateur-marc-delcourt',
    objet: 'demander-programme',
  });

  return {
    displayName: 'Marc D.',
    jsonLdId: 'schema-marc-delcourt-profile',
    getPageJsonLd: getMarcDelcourtPageJsonLd,
    h1Id: 'marc-delcourt-h1',
    contentUpdatedAt: getPillarPageContentUpdatedAt('/formateurs/marc-d'),
    hero: {
      badge: 'Formateur métier BTP',
      subtitle: 'Gestion économique et rentabilité des PME du BTP',
      lead:
        'Ancien dirigeant d’entreprise de travaux publics, Marc D. accompagne les professionnels du BTP sur le calcul des prix de revient, la fixation des prix de vente, l’analyse des marges et le pilotage de la trésorerie.',
      portraitBadge: 'Formateur métier',
      primaryCta: 'visio',
      secondaryFormationsHref: `#${MARC_FORMATIONS_SECTION_ID}`,
      secondaryFormationsLabel: parcoursVisible
        ? 'Voir ses modules'
        : 'Voir les thématiques',
      visioSrc: 'formateur-marc-delcourt-hero',
    },
    stats: [
      {
        key: 'direction',
        value: '15 ans',
        label: 'à la direction d’une entreprise de travaux publics',
      },
      {
        key: 'modules',
        value: '2 modules',
        label: parcoursVisible
          ? 'sur programmation (DIR-01, DIR-03)'
          : 'gestion économique BTP',
      },
      {
        key: 'zone',
        value: 'Paris 12e · IDF · métropoles',
        label: 'sessions collectives à Paris 12e, intra IDF et métropoles sur demande',
      },
    ],
    nav: [
      { href: `#${EXPERTISE_SECTION_ID}`, label: 'Expertises' },
      { href: `#${PARCOURS_SECTION_ID}`, label: 'Parcours' },
      { href: `#${PEDAGOGIE_SECTION_ID}`, label: 'Pédagogie' },
      { href: `#${MARC_FORMATIONS_SECTION_ID}`, label: 'Modules' },
    ],
    expertise: {
      sectionId: EXPERTISE_SECTION_ID,
      headingId: 'marc-expertise-heading',
      title: 'Une expertise au service de la rentabilité des PME du BTP',
      intro:
        'Dans le bâtiment et les travaux publics, maîtriser ses coûts, fixer des prix de vente cohérents et anticiper les besoins de trésorerie sont des enjeux essentiels.',
      gridClassName: 'md:grid-cols-3',
      icons: {
        prix: Calculator,
        marges: LineChart,
        tresorerie: Wallet,
      },
      cards: MARC_EXPERTISE_CARDS.map((card) => ({
        ...card,
        example:
          card.key === 'prix'
            ? 'Construire un prix de vente à partir d’un prix de revient détaillé.'
            : card.key === 'marges'
              ? 'Analyser l’écart entre marge prévisionnelle et marge réelle sur un chantier type.'
              : 'Établir un plan de trésorerie simple sur 3 mois.',
      })),
    },
    parcours: {
      sectionId: PARCOURS_SECTION_ID,
      headingId: 'marc-parcours-heading',
      title: 'Parcours professionnel',
      steps: (formateur.experiences ?? []).map((step) => ({
        periode: step.periode,
        titre: step.titre,
        detail: step.detail,
      })),
    },
    pedagogie: {
      sectionId: PEDAGOGIE_SECTION_ID,
      headingId: 'marc-pedagogie-heading',
      title: 'Méthodes et exercices pratiques',
      items: [
        'Études de cas issus de la gestion d’entreprise BTP.',
        'Exercices sur le calcul des prix de revient et la construction du prix de vente.',
        'Outils de pilotage : marges, tableaux de bord et anticipation de trésorerie.',
        'Approche concrète, sans jargon inutile — adaptée aux dirigeants de PME.',
      ],
    },
    formations: {
      kind: 'modules',
      sectionId: MARC_FORMATIONS_SECTION_ID,
      headingId: 'marc-formations-heading',
      title: 'Les formations en gestion BTP de Marc D.',
      introNote: parcoursVisible
        ? 'Modules du parcours métiers — sur programmation. Demandez le programme pour cadrer votre besoin.'
        : 'Thématiques de gestion des PME du BTP. Demandez le programme pour cadrer votre besoin.',
      cardContentByCode: MARC_MODULE_FORMATION_CARDS,
    },
    zones: {
      headingId: 'marc-zones-heading',
      title: 'Zones d’intervention',
    },
    audience: {
      headingId: 'marc-public-heading',
      title: 'À qui s’adressent les formations de Marc D. ?',
      items: MARC_PUBLIC_CIBLE,
      modaliteLine: `Formations en présentiel, en session collective ou en intra. ${FINANCEMENT_FORMULATION_PRUDENTE}`,
    },
    faq: {
      title: 'Questions fréquentes sur Marc D. et ses formations BTP',
      getItems: getMarcDelcourtFaqItems,
    },
    closing: {
      kind: 'announced',
      title: 'Modules — demandez le programme',
      body: `Équipe pédagogique de l’organisme de formation Laure Olivié, certifié Qualiopi au titre des actions de formation. ${FINANCEMENT_FORMULATION_PRUDENTE}`,
      informHref,
      informLabel: 'Demander un devis',
      programmeHref,
    },
    maillage: MARC_MAILLAGE,
  };
}
