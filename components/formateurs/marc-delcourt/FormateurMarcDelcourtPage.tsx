import { Calculator, LineChart, Wallet, type LucideIcon } from 'lucide-react';
import { CtaDevis } from '@/components/CtaDevis';
import { CtaVisio } from '@/components/CtaVisio';
import { FAQSectionServer } from '@/components/landing/FAQSectionServer';
import { JsonLd } from '@/components/JsonLd';
import { FormateurProfileAudienceSection } from '@/components/formateurs/profile/FormateurProfileAudienceSection';
import { FormateurProfileClosingCtaSection } from '@/components/formateurs/profile/FormateurProfileClosingCtaSection';
import { FormateurProfileExperienceSection } from '@/components/formateurs/profile/FormateurProfileExperienceSection';
import { FormateurProfileExpertiseSection } from '@/components/formateurs/profile/FormateurProfileExpertiseSection';
import { FormateurProfileHeroSection } from '@/components/formateurs/profile/FormateurProfileHeroSection';
import { FormateurProfileMaillageSection } from '@/components/formateurs/profile/FormateurProfileMaillageSection';
import { FormateurProfileOtherTrainersSection } from '@/components/formateurs/profile/FormateurProfileOtherTrainersSection';
import { FormateurProfileModuleFormationsSection } from '@/components/formateurs/profile/FormateurProfileModuleFormationsSection';
import { FormateurProfileStats } from '@/components/formateurs/profile/FormateurProfileStats';
import { FormateurProfileTrustBanner } from '@/components/formateurs/profile/FormateurProfileTrustBanner';
import { FormateurProfileZonesSection } from '@/components/formateurs/profile/FormateurProfileZonesSection';
import {
  FORMATEUR_PROFILE_CLOSING_CTA_PRIMARY,
  FORMATEUR_PROFILE_CLOSING_CTA_SECONDARY,
} from '@/components/formateurs/profile/formateur-profile-section-styles';
import { formateurProfileMetierBadge } from '@/lib/formateurs/formateur-profile-badge';
import {
  FORMATEUR_PROFILE_CLOSING_BODY,
  FORMATEUR_PROFILE_CLOSING_TITLE,
  FORMATEUR_PROFILE_EXPERIENCE_TITLE,
} from '@/lib/formateurs/formateur-profile-experience-copy';
import {
  getFormateurExplicitModuleLinks,
  type FormateurProfile,
} from '@/lib/formateurs';
import {
  MARC_DELCOURT_EN_BREF,
  MARC_EXPERTISE_CARDS,
  MARC_FORMATIONS_SECTION_ID,
  MARC_MAILLAGE,
  MARC_MODULE_FORMATION_CARDS,
  MARC_PUBLIC_CIBLE,
  getMarcDelcourtFaqItems,
} from '@/lib/formateurs/marc-delcourt/marc-delcourt-content';
import { getMarcDelcourtPageJsonLd } from '@/lib/formateurs/marc-delcourt/marc-delcourt-schema';
import { ofcSectionClasses } from '@/lib/ofc-section-classes';
import { SITE_CONFIG } from '@/lib/seo';
import { MODALITE_POSITIONNEMENT } from '@/lib/tarifs-sessions';

const EXPERTISE_ICONS: Record<(typeof MARC_EXPERTISE_CARDS)[number]['key'], LucideIcon> = {
  prix: Calculator,
  marges: LineChart,
  tresorerie: Wallet,
};

type Props = {
  formateur: FormateurProfile;
};

export function FormateurMarcDelcourtPage({ formateur }: Props) {
  const base = SITE_CONFIG.url.replace(/\/$/, '');
  const moduleLinks = getFormateurExplicitModuleLinks(formateur);

  return (
    <main className="min-w-0">
      <JsonLd
        id="schema-marc-delcourt-profile"
        schema={getMarcDelcourtPageJsonLd(formateur, base)}
      />

      <FormateurProfileHeroSection
        formateur={formateur}
        h1Id="marc-delcourt-h1"
        enBrefId="marc-en-bref"
        enBrefText={MARC_DELCOURT_EN_BREF}
        badge={formateurProfileMetierBadge()}
        h1="Marc Delcourt"
        tagline="Pilotez vos marges. Maîtrisez votre trésorerie."
        introParagraphs={[
          "Ancien dirigeant d'entreprise de travaux publics, Marc Delcourt accompagne les professionnels du BTP dans la compréhension de leurs coûts, la construction de leurs prix de vente et le pilotage de leur trésorerie.",
          "Son approche s'appuie sur 15 ans d'expérience à la direction d'une entreprise de travaux publics et sur les réalités économiques des entreprises du secteur.",
        ]}
        visioSrc="formateur-marc-delcourt-hero"
      />

      <FormateurProfileStats formateur={formateur} />

      <FormateurProfileExpertiseSection
        headingId="marc-expertise-heading"
        title="Une expertise au service de la rentabilité des PME du BTP"
        intro="Dans le bâtiment et les travaux publics, maîtriser ses coûts, fixer des prix de vente cohérents et anticiper les besoins de trésorerie sont des enjeux essentiels pour préserver la rentabilité de l'entreprise."
        cards={MARC_EXPERTISE_CARDS}
        icons={EXPERTISE_ICONS}
      />

      <FormateurProfileModuleFormationsSection
        sectionId={MARC_FORMATIONS_SECTION_ID}
        headingId="marc-formations-heading"
        title="Les formations en gestion BTP de Marc Delcourt"
        tone="muted"
        moduleLinks={moduleLinks}
        cardContentByCode={MARC_MODULE_FORMATION_CARDS}
      />

      <FormateurProfileExperienceSection
        headingId="marc-parcours-heading"
        title={FORMATEUR_PROFILE_EXPERIENCE_TITLE}
        formateur={formateur}
        tone="white"
        narrativeParagraphs={[
          "Ancien dirigeant d'entreprise de travaux publics, Marc Delcourt accompagne les professionnels du BTP dans la compréhension de leurs coûts, la construction de leurs prix de vente et le pilotage de leur trésorerie.",
          "Son approche s'appuie sur 15 ans d'expérience à la direction d'une entreprise de travaux publics et sur les réalités économiques des entreprises du secteur.",
        ]}
      />

      <FormateurProfileZonesSection
        formateur={formateur}
        headingId="marc-zones-heading"
        title="Zones d’intervention"
      />

      <FormateurProfileTrustBanner />

      <FormateurProfileAudienceSection
        headingId="marc-public-heading"
        title="À qui s'adressent les formations de Marc Delcourt ?"
        audience={MARC_PUBLIC_CIBLE}
        modaliteLine={`Formations ${MODALITE_POSITIONNEMENT.toLowerCase()}, inter ou intra — prise en charge OPCO selon éligibilité.`}
        tone="muted"
      />

      <FAQSectionServer
        id="marc-faq"
        title="Questions fréquentes sur Marc Delcourt et ses formations BTP"
        items={getMarcDelcourtFaqItems()}
        layout="wide"
        className={ofcSectionClasses({ tone: 'white', size: 'compact' })}
      />

      <FormateurProfileClosingCtaSection
        headingId="marc-cta-final-heading"
        title={FORMATEUR_PROFILE_CLOSING_TITLE}
        body={FORMATEUR_PROFILE_CLOSING_BODY}
        primaryCta={
          <CtaVisio
            src="formateur-marc-delcourt-fin"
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

      <FormateurProfileMaillageSection links={MARC_MAILLAGE} tone="muted" />

      <FormateurProfileOtherTrainersSection currentFormateurId={formateur.id} />
    </main>
  );
}