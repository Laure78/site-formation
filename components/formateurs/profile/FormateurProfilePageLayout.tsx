import { FAQSectionServer } from '@/components/landing/FAQSectionServer';
import { JsonLd } from '@/components/JsonLd';
import { FormateurProfileAnchorNav } from '@/components/formateurs/profile/FormateurProfileAnchorNav';
import { FormateurProfileAudienceSection } from '@/components/formateurs/profile/FormateurProfileAudienceSection';
import { FormateurProfileCatalogueNivSection } from '@/components/formateurs/profile/FormateurProfileCatalogueNivSection';
import { FormateurProfileClosingMarine } from '@/components/formateurs/profile/FormateurProfileClosingMarine';
import { FormateurProfileExpertiseSection } from '@/components/formateurs/profile/FormateurProfileExpertiseSection';
import { FormateurProfileHeroMarine } from '@/components/formateurs/profile/FormateurProfileHeroMarine';
import { FormateurProfileKeyStats } from '@/components/formateurs/profile/FormateurProfileKeyStats';
import { FormateurProfileMaillageSection } from '@/components/formateurs/profile/FormateurProfileMaillageSection';
import { FormateurProfileModuleFormationsSection } from '@/components/formateurs/profile/FormateurProfileModuleFormationsSection';
import { FormateurProfileOtherTrainersSection } from '@/components/formateurs/profile/FormateurProfileOtherTrainersSection';
import { FormateurProfileOutilsPedagogieSection } from '@/components/formateurs/profile/FormateurProfileOutilsPedagogieSection';
import { FormateurProfileParcoursDiplomesSection } from '@/components/formateurs/profile/FormateurProfileParcoursDiplomesSection';
import { FormateurProfileTrustBanner } from '@/components/formateurs/profile/FormateurProfileTrustBanner';
import { FormateurProfileZonesSection } from '@/components/formateurs/profile/FormateurProfileZonesSection';
import {
  getFormateurExplicitModuleLinks,
  type FormateurProfile,
} from '@/lib/formateurs';
import type { FormateurProfilePageSpec } from '@/lib/formateurs/formateur-profile-page-spec';
import { ofcSectionClasses } from '@/lib/ofc-section-classes';
import { SITE_CONFIG } from '@/lib/seo';

type Props = {
  formateur: FormateurProfile;
  spec: FormateurProfilePageSpec;
  /** Variante des indicateurs (cartes sous hero vs bandeau). */
  statsVariant?: 'cards' | 'strip';
};

/**
 * Layout commun des fiches formateurs (structure Louis / Christophe V2).
 * Contenu éditorial via `spec` — catalogue via sources existantes.
 */
export function FormateurProfilePageLayout({
  formateur,
  spec,
  statsVariant = 'cards',
}: Props) {
  const base = SITE_CONFIG.url.replace(/\/$/, '');
  const moduleLinks =
    spec.formations.kind === 'modules'
      ? (spec.formations.moduleLinks ?? getFormateurExplicitModuleLinks(formateur))
      : [];

  return (
    <main className="min-w-0">
      <JsonLd id={spec.jsonLdId} schema={spec.getPageJsonLd(formateur, base)} />

      <FormateurProfileHeroMarine
        formateur={formateur}
        h1Id={spec.h1Id}
        displayName={spec.displayName}
        badge={spec.hero.badge}
        subtitle={spec.hero.subtitle}
        lead={spec.hero.lead}
        contentUpdatedAt={spec.contentUpdatedAt}
        portraitBadge={spec.hero.portraitBadge}
        portraitCaption={spec.hero.portraitCaption}
        primaryCta={spec.hero.primaryCta}
        organiserHref={spec.hero.organiserHref}
        secondaryFormationsHref={spec.hero.secondaryFormationsHref}
        secondaryFormationsLabel={spec.hero.secondaryFormationsLabel}
        visioSrc={spec.hero.visioSrc}
        afterPresentation={spec.hero.afterPresentation}
      />

      {statsVariant === 'strip' ? (
        <FormateurProfileKeyStats items={spec.stats} variant="strip" />
      ) : (
        <div className="relative z-10 bg-white pb-2 pt-5 md:pt-6">
          <FormateurProfileKeyStats items={spec.stats} variant="cards" />
        </div>
      )}

      <FormateurProfileAnchorNav items={spec.nav} />

      <FormateurProfileExpertiseSection
        sectionId={spec.expertise.sectionId}
        headingId={spec.expertise.headingId}
        title={spec.expertise.title}
        intro={spec.expertise.intro}
        cards={spec.expertise.cards}
        icons={spec.expertise.icons}
        cardsGridClassName={spec.expertise.gridClassName ?? 'sm:grid-cols-2'}
      />

      <FormateurProfileParcoursDiplomesSection
        sectionId={spec.parcours.sectionId}
        parcoursHeadingId={spec.parcours.headingId}
        parcoursTitle={spec.parcours.title}
        steps={spec.parcours.steps}
        asideNote={spec.parcours.asideNote}
        diplomes={spec.diplomes}
      />

      <FormateurProfileOutilsPedagogieSection
        sectionId={spec.outils?.sectionId ?? spec.pedagogie?.sectionId}
        outils={spec.outils}
        pedagogie={spec.pedagogie}
      />

      {spec.extrasAfterPedagogie}

      {spec.extrasBeforeFormations}

      {spec.formations.kind === 'catalogue-niv' ? (
        <FormateurProfileCatalogueNivSection
          formateur={formateur}
          sectionId={spec.formations.sectionId}
          headingId={spec.formations.headingId}
          title={spec.formations.title}
          intro={spec.formations.intro}
        />
      ) : null}

      {spec.formations.kind === 'modules' ? (
        <FormateurProfileModuleFormationsSection
          sectionId={spec.formations.sectionId}
          headingId={spec.formations.headingId}
          title={spec.formations.title}
          tone="muted"
          moduleLinks={moduleLinks}
          cardContentByCode={spec.formations.cardContentByCode}
          introNote={spec.formations.introNote}
        />
      ) : null}

      {spec.formations.kind === 'custom' ? spec.formations.node : null}

      <FormateurProfileZonesSection
        formateur={formateur}
        headingId={spec.zones.headingId}
        title={spec.zones.title}
      />

      {spec.trustBanner !== false ? <FormateurProfileTrustBanner /> : null}

      {spec.audience ? (
        <FormateurProfileAudienceSection
          headingId={spec.audience.headingId}
          title={spec.audience.title}
          audience={spec.audience.items}
          modaliteLine={spec.audience.modaliteLine}
        />
      ) : null}

      <FAQSectionServer
        items={spec.faq.getItems()}
        title={spec.faq.title}
        className={ofcSectionClasses({ tone: 'muted', size: 'compact' })}
      />

      <FormateurProfileClosingMarine
        headingId={`${formateur.id}-closing-heading`}
        closing={spec.closing}
      />

      <FormateurProfileMaillageSection links={spec.maillage} />

      <FormateurProfileOtherTrainersSection currentFormateurId={formateur.id} />
    </main>
  );
}
