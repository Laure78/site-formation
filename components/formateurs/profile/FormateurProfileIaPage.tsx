import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { FAQSectionServer } from '@/components/landing/FAQSectionServer';
import { JsonLd } from '@/components/JsonLd';
import { CtaDevis } from '@/components/CtaDevis';
import { CtaVisio } from '@/components/CtaVisio';
import { FormateurProfileAudienceSection } from '@/components/formateurs/profile/FormateurProfileAudienceSection';
import { FormateurProfileCatalogueNivSection } from '@/components/formateurs/profile/FormateurProfileCatalogueNivSection';
import { FormateurProfileClosingCtaSection } from '@/components/formateurs/profile/FormateurProfileClosingCtaSection';
import { FormateurProfileExperienceSection } from '@/components/formateurs/profile/FormateurProfileExperienceSection';
import { FormateurProfileExpertiseSection } from '@/components/formateurs/profile/FormateurProfileExpertiseSection';
import { FormateurProfileHeroSection } from '@/components/formateurs/profile/FormateurProfileHeroSection';
import { FormateurProfileMaillageSection } from '@/components/formateurs/profile/FormateurProfileMaillageSection';
import { FormateurProfileOtherTrainersSection } from '@/components/formateurs/profile/FormateurProfileOtherTrainersSection';
import { FormateurProfileStats } from '@/components/formateurs/profile/FormateurProfileStats';
import { FormateurProfileTrustBanner } from '@/components/formateurs/profile/FormateurProfileTrustBanner';
import { FormateurProfileZonesSection } from '@/components/formateurs/profile/FormateurProfileZonesSection';
import {
  FORMATEUR_PROFILE_CLOSING_CTA_PRIMARY,
  FORMATEUR_PROFILE_CLOSING_CTA_SECONDARY,
} from '@/components/formateurs/profile/formateur-profile-section-styles';
import type { FormateurProfile } from '@/lib/formateurs';
import { formateurProfileIaBadge } from '@/lib/formateurs/formateur-profile-badge';
import {
  FORMATEUR_PROFILE_CLOSING_BODY,
  FORMATEUR_PROFILE_CLOSING_TITLE,
  FORMATEUR_PROFILE_EXPERIENCE_TITLE,
} from '@/lib/formateurs/formateur-profile-experience-copy';
import type {
  FormateurIaPageContent,
  FormateurIaPageSchemaFn,
} from '@/lib/formateurs/formateur-ia-page-content';
import { OFC_TYPE_H2 } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER, ofcSectionClasses } from '@/lib/ofc-section-classes';
import { SITE_CONFIG } from '@/lib/seo';
import { MODALITE_POSITIONNEMENT } from '@/lib/tarifs-sessions';

type Props = {
  formateur: FormateurProfile;
  content: FormateurIaPageContent;
  expertiseIcons: Record<string, LucideIcon>;
  getPageJsonLd: FormateurIaPageSchemaFn;
  mailage: readonly { href: string; label: string }[];
  extraSections?: ReactNode;
  /** Sous la présentation du hero (ex. LinkedIn Laure). */
  afterPresentation?: ReactNode;
};

export function FormateurProfileIaPage({
  formateur,
  content,
  expertiseIcons,
  getPageJsonLd,
  mailage,
  extraSections,
  afterPresentation,
}: Props) {
  const base = SITE_CONFIG.url.replace(/\/$/, '');
  const fullName = `${formateur.prenom} ${formateur.nom}`;

  const narrativeParagraphs = [content.quiEstBody, content.parcoursBody ?? ''].filter(
    (p) => p.trim().length > 0,
  );

  return (
    <main className="min-w-0">
      <JsonLd id={content.jsonLdId} schema={getPageJsonLd(formateur, base)} />

      <FormateurProfileHeroSection
        formateur={formateur}
        h1Id={content.h1Id}
        enBrefId={content.enBrefId}
        enBrefText={content.enBrefHero}
        badge={formateurProfileIaBadge(formateur)}
        h1={fullName}
        tagline={content.tagline || formateur.intitule}
        introParagraphs={content.introParagraphs}
        afterPresentation={afterPresentation}
        visioSrc={content.visioSrc}
      />

      <FormateurProfileStats formateur={formateur} />

      <FormateurProfileExpertiseSection
        headingId={content.expertiseHeadingId}
        title="Domaines d’expertise"
        intro={content.expertiseIntro}
        cards={content.expertiseCards}
        icons={expertiseIcons}
        cardsGridClassName="sm:grid-cols-2 lg:grid-cols-3"
      />

      <FormateurProfileExperienceSection
        headingId={content.parcoursHeadingId ?? content.quiEstHeadingId}
        title={FORMATEUR_PROFILE_EXPERIENCE_TITLE}
        formateur={formateur}
        tone="muted"
        narrativeParagraphs={narrativeParagraphs}
        pedagogyItems={content.pedagogieItems}
        draftNotice={content.parcoursDraftNotice}
      />

      {content.outils && content.outils.length > 0 && content.outilsTitle ? (
        <section
          className={ofcSectionClasses({ tone: 'white', size: 'compact' })}
          aria-labelledby={content.outilsHeadingId}
        >
          <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
            <h2 id={content.outilsHeadingId} className={OFC_TYPE_H2}>
              {content.outilsTitle}
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {content.outils.map((outil) => (
                <li
                  key={outil.label}
                  className="rounded-2xl border border-[#DAE3F0] bg-[#F5F9FF] px-4 py-3.5 shadow-sm"
                >
                  <p className="font-display text-base font-bold text-[#101936]">{outil.label}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{outil.hint}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <FormateurProfileCatalogueNivSection
        formateur={formateur}
        sectionId={content.formationsSectionId}
        headingId={content.formationsHeadingId}
        title={content.formationsTitle}
        intro={content.formationsIntro}
      />

      {extraSections}

      <FormateurProfileZonesSection
        formateur={formateur}
        headingId={content.zonesHeadingId}
        title="Zones d’intervention"
      />

      <FormateurProfileTrustBanner />

      <FormateurProfileAudienceSection
        headingId={content.publicHeadingId}
        title={content.publicTitle}
        audience={content.publicItems}
        modaliteLine={
          content.audienceModaliteLine ??
          `Formations ${MODALITE_POSITIONNEMENT.toLowerCase()}, session collective ou intra — prise en charge OPCO selon éligibilité.`
        }
      />

      <FAQSectionServer
        items={content.getFaqItems()}
        title={`Questions fréquentes sur ${fullName}`}
        className={ofcSectionClasses({ tone: 'muted', size: 'compact' })}
      />

      <FormateurProfileClosingCtaSection
        headingId={content.closingHeadingId}
        title={FORMATEUR_PROFILE_CLOSING_TITLE}
        body={FORMATEUR_PROFILE_CLOSING_BODY}
        primaryCta={
          <CtaVisio
            src={`${content.visioSrc}-closing`}
            className={FORMATEUR_PROFILE_CLOSING_CTA_PRIMARY}
          />
        }
        secondaryCta={
          <CtaDevis
            variant="secondary"
            className={FORMATEUR_PROFILE_CLOSING_CTA_SECONDARY}
          />
        }
      />

      <FormateurProfileMaillageSection links={mailage} />

      <FormateurProfileOtherTrainersSection currentFormateurId={formateur.id} />
    </main>
  );
}