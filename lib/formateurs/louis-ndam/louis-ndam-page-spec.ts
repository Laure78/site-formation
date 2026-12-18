import { BarChart3, FileSearch, GraduationCap, Shield } from 'lucide-react';
import { contactDevisHref } from '@/lib/contact-href';
import { getPillarPageContentUpdatedAt } from '@/lib/content-updated-at';
import { FINANCEMENT_FORMULATION_PRUDENTE } from '@/lib/financement-copy';
import type { FormateurProfilePageSpec } from '@/lib/formateurs/formateur-profile-page-spec';
import type { FormateurProfile } from '@/lib/formateurs';
import {
  LOUIS_DIPLOMES,
  LOUIS_ENTREPRENEURIAT_NOTE,
  LOUIS_EXPERTISE_CARDS,
  LOUIS_FORMATIONS_INTRO,
  LOUIS_HERO_BADGE,
  LOUIS_HERO_LEAD,
  LOUIS_HERO_SUBTITLE,
  LOUIS_MAILLAGE,
  LOUIS_NDAM_EXPERTISE_SECTION_ID,
  LOUIS_NDAM_FORMATIONS_SECTION_ID,
  LOUIS_NDAM_OUTILS_SECTION_ID,
  LOUIS_NDAM_PARCOURS_SECTION_ID,
  LOUIS_OUTILS,
  LOUIS_PARCOURS_STEPS,
  LOUIS_PEDAGOGIE_CARDS,
  LOUIS_PORTRAIT_CAPTION,
  LOUIS_PUBLIC_CIBLE,
  LOUIS_REASSURANCE,
  LOUIS_SECTION_NAV,
  getLouisNdamFaqItems,
} from '@/lib/formateurs/louis-ndam/louis-ndam-content';
import { getLouisNdamPageJsonLd } from '@/lib/formateurs/louis-ndam/louis-ndam-schema';

export function buildLouisNdamPageSpec(formateur: FormateurProfile): FormateurProfilePageSpec {
  void formateur;
  return {
    displayName: 'Louis N.',
    jsonLdId: 'schema-louis-ndam-profile',
    getPageJsonLd: getLouisNdamPageJsonLd,
    h1Id: 'louis-ndam-h1',
    contentUpdatedAt: getPillarPageContentUpdatedAt('/formateurs/louis-n'),
    hero: {
      badge: LOUIS_HERO_BADGE,
      subtitle: LOUIS_HERO_SUBTITLE,
      lead: LOUIS_HERO_LEAD,
      portraitCaption: LOUIS_PORTRAIT_CAPTION,
      primaryCta: 'organiser',
      organiserHref: contactDevisHref({
        src: 'formateur-louis-ndam',
        objet: 'organiser-formation',
      }),
      secondaryFormationsHref: `#${LOUIS_NDAM_FORMATIONS_SECTION_ID}`,
      secondaryFormationsLabel: 'Découvrir ses formations',
      visioSrc: 'formateur-louis-ndam-hero',
    },
    stats: LOUIS_REASSURANCE.map((item) => ({
      key: item.key,
      value: item.value,
      label: item.label,
    })),
    nav: LOUIS_SECTION_NAV.map((item) => ({ href: item.href, label: item.label })),
    expertise: {
      sectionId: LOUIS_NDAM_EXPERTISE_SECTION_ID,
      headingId: 'louis-expertise-heading',
      title: 'Quatre compétences pour vos projets BTP',
      intro:
        'Des expertises de pilotage, de risques et d’IA appliquée aux documents du BTP — illustrées par des exemples pédagogiques, pas par des missions clients.',
      gridClassName: 'sm:grid-cols-2',
      icons: {
        reporting: BarChart3,
        risques: Shield,
        ao: FileSearch,
        pedagogie: GraduationCap,
      },
      cards: LOUIS_EXPERTISE_CARDS.map((card) => ({
        key: card.key,
        title: card.title,
        body: card.body,
        example: card.example,
      })),
    },
    parcours: {
      sectionId: LOUIS_NDAM_PARCOURS_SECTION_ID,
      headingId: 'louis-parcours-heading',
      title: 'Références professionnelles',
      steps: LOUIS_PARCOURS_STEPS.map((step) => ({
        periode: step.periode,
        org: step.org,
        titre: step.titre,
        detail: step.detail,
      })),
      asideNote: LOUIS_ENTREPRENEURIAT_NOTE,
    },
    diplomes: {
      headingId: 'louis-diplomes-heading',
      title: 'Diplômes et certifications',
      items: LOUIS_DIPLOMES.map((item) => ({
        key: item.label,
        label: item.label,
        detail: item.detail,
        kind: item.label.includes('badge') || item.label.includes('Claude')
          ? 'badge'
          : item.label.includes('Préparation')
            ? 'en-cours'
            : item.label.includes('Certification')
              ? 'certification'
              : 'diplome',
      })),
    },
    outils: {
      sectionId: LOUIS_NDAM_OUTILS_SECTION_ID,
      headingId: 'louis-outils-heading',
      title: 'Des outils choisis selon vos usages',
      intro:
        'ChatGPT et Claude sont les outils enseignés dans le catalogue Laure Olivié. Les autres outils reflètent les pratiques de pilotage et d’analyse documentaire.',
      items: LOUIS_OUTILS,
    },
    pedagogie: {
      headingId: 'louis-pedagogie-heading',
      title: 'Une pédagogie ancrée dans vos documents métier',
      cards: LOUIS_PEDAGOGIE_CARDS,
    },
    formations: {
      kind: 'catalogue-niv',
      sectionId: LOUIS_NDAM_FORMATIONS_SECTION_ID,
      headingId: 'louis-formations-heading',
      title: 'Choisir une formation IA BTP',
      intro: LOUIS_FORMATIONS_INTRO,
    },
    zones: {
      headingId: 'louis-zones-heading',
      title: 'Zones d’intervention',
    },
    audience: {
      headingId: 'louis-public-heading',
      title: 'Publics accompagnés',
      items: LOUIS_PUBLIC_CIBLE,
      modaliteLine: `Présentiel selon zones et disponibilités. ${FINANCEMENT_FORMULATION_PRUDENTE}`,
    },
    faq: {
      title: 'Questions fréquentes sur Louis N.',
      getItems: getLouisNdamFaqItems,
    },
    closing: {
      kind: 'available',
      title: 'Formez vos équipes à l’IA appliquée au BTP',
      body: `Équipe pédagogique de l’organisme de formation Laure Olivié, certifié Qualiopi au titre des actions de formation. Ateliers animés par Louis N. — en présentiel en Île-de-France et en métropoles selon disponibilités. ${FINANCEMENT_FORMULATION_PRUDENTE}`,
      visioSrc: 'formateur-louis-ndam-closing',
    },
    maillage: LOUIS_MAILLAGE,
  };
}
