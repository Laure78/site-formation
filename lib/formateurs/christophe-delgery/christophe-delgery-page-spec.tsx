import {
  Bot,
  FileSearch,
  GraduationCap,
  HardHat,
  Workflow,
} from 'lucide-react';
import { FormateurChristopheCatalogueGrid } from '@/components/formateurs/christophe-delgery/FormateurChristopheCatalogueGrid';
import { FormateurProfileSectionHeading } from '@/components/formateurs/profile/FormateurProfileSectionHeading';
import { FORMATEUR_PROFILE_EXPERTISE_CARD } from '@/components/formateurs/profile/formateur-profile-section-styles';
import { contactDevisHref } from '@/lib/contact-href';
import { FORMATEUR_PROFILE_CONTENT_UPDATED_AT } from '@/lib/content-updated-at';
import type { FormateurProfilePageSpec } from '@/lib/formateurs/formateur-profile-page-spec';
import { getFormateurProfileComputedStats } from '@/lib/formateurs/formateur-profile-computed-stats';
import type { FormateurProfile } from '@/lib/formateurs';
import {
  CHRISTOPHE_ANCHOR_NAV,
  CHRISTOPHE_DELGERY_DISPLAY_NAME,
  CHRISTOPHE_DIPLOMES,
  CHRISTOPHE_EXPERTISE_CARDS,
  CHRISTOPHE_EXPERTISE_INTRO,
  CHRISTOPHE_EXPERTISE_SECTION_ID,
  CHRISTOPHE_FINANCEMENT_MENTION,
  CHRISTOPHE_FORMATIONS_INTRO,
  CHRISTOPHE_FORMATIONS_SECTION_ID,
  CHRISTOPHE_HERO_BADGE,
  CHRISTOPHE_HERO_INTRO,
  CHRISTOPHE_HERO_SUBTITLE,
  CHRISTOPHE_MAILLAGE,
  CHRISTOPHE_OUTILS_FORMATION,
  CHRISTOPHE_OUTILS_PRATIQUE,
  CHRISTOPHE_OUTILS_SECTION_ID,
  CHRISTOPHE_PARCOURS_SECTION_ID,
  CHRISTOPHE_PEDAGOGIE,
  CHRISTOPHE_PEDAGOGIE_PILIERS,
  CHRISTOPHE_PEDAGOGIE_SECTION_ID,
  CHRISTOPHE_PUBLIC_CIBLE,
  CHRISTOPHE_REALISATIONS,
  CHRISTOPHE_REALISATIONS_SECTION_ID,
  CHRISTOPHE_STAT_HEURES_AUTO,
  CHRISTOPHE_UTILISATEURS_METIERS,
  getChristopheDelgeryFaqItems,
} from '@/lib/formateurs/christophe-delgery/christophe-delgery-content';
import { getChristopheDelgeryPageJsonLd } from '@/lib/formateurs/christophe-delgery/christophe-delgery-schema';
import { OFC_TYPE_BODY } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER, ofcSectionClasses } from '@/lib/ofc-section-classes';

export function buildChristopheDelgeryPageSpec(
  formateur: FormateurProfile,
): FormateurProfilePageSpec {
  const stats = getFormateurProfileComputedStats(formateur);
  const catalogueStatLabel =
    stats.formationCount > 0
      ? `${stats.formationCount} programmes catalogue IA BTP — ${stats.niveauxLabel}`
      : 'Programmes catalogue IA BTP — selon disponibilités';

  const organiserHref = contactDevisHref({
    src: 'formateur-christophe-delgery',
    objet: 'organiser-formation',
  });

  return {
    displayName: CHRISTOPHE_DELGERY_DISPLAY_NAME,
    jsonLdId: 'schema-christophe-delgery-profile',
    getPageJsonLd: getChristopheDelgeryPageJsonLd,
    h1Id: 'christophe-delgery-h1',
    contentUpdatedAt: FORMATEUR_PROFILE_CONTENT_UPDATED_AT,
    hero: {
      badge: CHRISTOPHE_HERO_BADGE,
      subtitle: CHRISTOPHE_HERO_SUBTITLE,
      lead: CHRISTOPHE_HERO_INTRO,
      portraitBadge: 'Consultant-formateur',
      primaryCta: 'organiser',
      organiserHref,
      secondaryFormationsHref: `#${CHRISTOPHE_FORMATIONS_SECTION_ID}`,
      secondaryFormationsLabel: 'Voir ses formations',
      visioSrc: 'formateur-christophe-delgery-hero',
    },
    stats: [
      {
        key: 'logiciels',
        value: CHRISTOPHE_UTILISATEURS_METIERS.totalLabel,
        label: 'Logiciels métiers — attestation du 16 décembre 2026',
      },
      {
        key: 'auto',
        value: CHRISTOPHE_STAT_HEURES_AUTO,
        label: 'Parcours Millenium documenté (2026)',
      },
      {
        key: 'catalogue',
        value: catalogueStatLabel,
        label: 'Selon le catalogue et ses disponibilités',
      },
    ],
    nav: CHRISTOPHE_ANCHOR_NAV.map((item) => ({ href: item.href, label: item.label })),
    expertise: {
      sectionId: CHRISTOPHE_EXPERTISE_SECTION_ID,
      headingId: 'christophe-expertise-heading',
      title: CHRISTOPHE_EXPERTISE_INTRO,
      gridClassName: 'sm:grid-cols-2',
      icons: {
        ao: FileSearch,
        logistique: HardHat,
        auto: Workflow,
        pedagogie: GraduationCap,
      },
      cards: CHRISTOPHE_EXPERTISE_CARDS.map((card) => ({
        key: card.key,
        title: card.title,
        body: '',
        bullets: card.bullets,
        exempleLine: card.exemple,
      })),
    },
    parcours: {
      sectionId: CHRISTOPHE_PARCOURS_SECTION_ID,
      headingId: 'christophe-parcours-heading',
      title: 'Références professionnelles',
      steps: (formateur.experiences ?? []).map((step) => ({
        periode: step.periode,
        titre: step.titre,
        detail: step.detail,
      })),
    },
    diplomes: {
      headingId: 'christophe-diplomes-heading',
      title: 'Diplômes et certifications',
      items: CHRISTOPHE_DIPLOMES.map((item) => ({
        key: item.titre,
        label: item.titre,
        detail: item.detail,
        annee: item.annee,
        points: item.points,
        kind: 'diplome',
      })),
    },
    outils: {
      sectionId: CHRISTOPHE_OUTILS_SECTION_ID,
      headingId: 'christophe-outils-heading',
      title: 'Outils IA et technologies',
      intro:
        'Distinction volontaire : outils utilisés dans sa pratique, et technologies abordées dans son parcours de formation. Aucune certification officielle OpenAI ou Anthropic n’est revendiquée.',
      items: CHRISTOPHE_OUTILS_PRATIQUE,
      secondaryTitle: 'Technologies abordées dans son parcours de formation',
      secondaryItems: CHRISTOPHE_OUTILS_FORMATION,
    },
    pedagogie: {
      sectionId: CHRISTOPHE_PEDAGOGIE_SECTION_ID,
      headingId: 'christophe-pedagogie-heading',
      title: 'Une pédagogie ancrée dans vos documents métier',
      cards: CHRISTOPHE_PEDAGOGIE_PILIERS,
      items: CHRISTOPHE_PEDAGOGIE,
      asideNote: CHRISTOPHE_UTILISATEURS_METIERS.detail,
    },
    extrasBeforeFormations: (
      <section
        id={CHRISTOPHE_REALISATIONS_SECTION_ID}
        className={`${ofcSectionClasses({ tone: 'muted', size: 'compact' })} scroll-mt-[calc(var(--site-header-height,4rem)+0.5rem)]`}
        aria-labelledby="christophe-realisations-heading"
      >
        <div className={`${OFC_SECTION_INNER} max-w-6xl`}>
          <FormateurProfileSectionHeading id="christophe-realisations-heading">
            L’IA mise en pratique sur des projets réels
          </FormateurProfileSectionHeading>
          <p className={`${OFC_TYPE_BODY} mt-4 max-w-3xl text-ofc-ink-muted`}>
            Réalisations documentées — hors BTP lorsqu’indiqué. Aucun gain chiffré ni témoignage
            inventé.
          </p>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {CHRISTOPHE_REALISATIONS.map((card) => (
              <li key={card.key} className={FORMATEUR_PROFILE_EXPERTISE_CARD}>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF3FF] text-[#377CF3] ring-1 ring-[#377CF3]/15">
                  <Bot className="h-5 w-5" strokeWidth={1.875} aria-hidden />
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-[#101936]">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.body}</p>
                <p className="mt-3 text-xs leading-relaxed text-slate-500">{card.noteTransfert}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    ),
    formations: {
      kind: 'custom',
      node: (
        <FormateurChristopheCatalogueGrid
          formateur={formateur}
          sectionId={CHRISTOPHE_FORMATIONS_SECTION_ID}
          headingId="christophe-formations-heading"
          title="Choisir une formation IA BTP"
          intro={CHRISTOPHE_FORMATIONS_INTRO}
        />
      ),
    },
    zones: {
      headingId: 'christophe-zones-heading',
      title: 'Interventions en présentiel',
    },
    audience: {
      headingId: 'christophe-public-heading',
      title: 'À qui s’adressent ses formations ?',
      items: CHRISTOPHE_PUBLIC_CIBLE,
      modaliteLine: `Présentiel — sessions collectives à Paris 12e, intra en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux. ${CHRISTOPHE_FINANCEMENT_MENTION}`,
    },
    trustBanner: false,
    faq: {
      title: `Questions fréquentes sur ${CHRISTOPHE_DELGERY_DISPLAY_NAME}`,
      getItems: getChristopheDelgeryFaqItems,
    },
    closing: {
      kind: 'available',
      title: 'Formez vos équipes à l’IA appliquée au BTP',
      body: `Organisme de formation Laure Olivié, certifié Qualiopi. ${CHRISTOPHE_FINANCEMENT_MENTION}`,
      visioSrc: 'formateur-christophe-delgery-closing',
    },
    maillage: CHRISTOPHE_MAILLAGE,
  };
}
