import { BriefcaseBusiness, Calculator, FileSearch, FileText, type LucideIcon } from 'lucide-react';
import { CtaDevis } from '@/components/CtaDevis';
import { CtaVisio } from '@/components/CtaVisio';
import { FormateurProfileAudienceSection } from '@/components/formateurs/profile/FormateurProfileAudienceSection';
import { FormateurProfileExpertiseSection } from '@/components/formateurs/profile/FormateurProfileExpertiseSection';
import { FormateurProfileHeroSection } from '@/components/formateurs/profile/FormateurProfileHeroSection';
import { FormateurProfileModuleFormationsSection } from '@/components/formateurs/profile/FormateurProfileModuleFormationsSection';
import { FormateurProfileClosingCtaSection } from '@/components/formateurs/profile/FormateurProfileClosingCtaSection';
import { FormateurProfileMaillageSection } from '@/components/formateurs/profile/FormateurProfileMaillageSection';
import { FormateurProfileOtherTrainersSection } from '@/components/formateurs/profile/FormateurProfileOtherTrainersSection';
import { FormateurProfileSectionHeading } from '@/components/formateurs/profile/FormateurProfileSectionHeading';
import { FormateurProfileStats } from '@/components/formateurs/profile/FormateurProfileStats';
import { FormateurProfileTrustBanner } from '@/components/formateurs/profile/FormateurProfileTrustBanner';
import { FormateurProfileZonesSection } from '@/components/formateurs/profile/FormateurProfileZonesSection';
import { formateurProfileMetierBadge } from '@/lib/formateurs/formateur-profile-badge';
import {
  FORMATEUR_PROFILE_CLOSING_BODY,
  FORMATEUR_PROFILE_CLOSING_TITLE,
  FORMATEUR_PROFILE_EXPERIENCE_TITLE,
} from '@/lib/formateurs/formateur-profile-experience-copy';
import {
  FORMATEUR_PROFILE_CLOSING_CTA_PRIMARY,
  FORMATEUR_PROFILE_CLOSING_CTA_SECONDARY,
  FORMATEUR_PROFILE_TIMELINE_DOT,
  FORMATEUR_PROFILE_TIMELINE_ITEM,
} from '@/components/formateurs/profile/formateur-profile-section-styles';
import { FAQSectionServer } from '@/components/landing/FAQSectionServer';
import { JsonLd } from '@/components/JsonLd';
import {
  getFormateurExplicitModuleLinks,
  type FormateurProfile,
} from '@/lib/formateurs';
import {
  getThomasGarnierFaqItems,
  THOMAS_CHARGEAFFAIRES_ACTIVITES,
  THOMAS_EXPERTISE_CARDS,
  THOMAS_FORMATIONS_OFC_LINKS,
  THOMAS_FORMATIONS_SECTION_ID,
  THOMAS_GARNIER_EN_BREF,
  THOMAS_GUIDES_LINKS,
  THOMAS_MODULE_FORMATION_CARDS,
  THOMAS_PROBLEMATIQUES,
  THOMAS_PUBLIC_CIBLE,
} from '@/lib/formateurs/thomas-garnier/thomas-garnier-content';
import { getThomasGarnierPageJsonLd } from '@/lib/formateurs/thomas-garnier/thomas-garnier-schema';
import { OFC_TYPE_BODY } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER, ofcSectionClasses } from '@/lib/ofc-section-classes';
import { SITE_CONFIG } from '@/lib/seo';
import { MODALITE_POSITIONNEMENT } from '@/lib/tarifs-sessions';
import Link from 'next/link';

const EXPERTISE_ICONS: Record<(typeof THOMAS_EXPERTISE_CARDS)[number]['key'], LucideIcon> = {
  devis: Calculator,
  dce: FileSearch,
  memoire: FileText,
  offres: BriefcaseBusiness,
};

const MODULE_META_LINES = [
  'Modalité : présentiel.',
  'Zone : Île-de-France.',
] as const;

type Props = {
  formateur: FormateurProfile;
};

export function FormateurThomasGarnierPage({ formateur }: Props) {
  const base = SITE_CONFIG.url.replace(/\/$/, '');
  const moduleLinks = getFormateurExplicitModuleLinks(formateur);
  const hasModuleFormations = moduleLinks.length > 0;

  return (
    <main className="min-w-0">
      <JsonLd
        id="schema-thomas-garnier-profile"
        schema={getThomasGarnierPageJsonLd(formateur, base)}
      />

      <FormateurProfileHeroSection
        formateur={formateur}
        h1Id="thomas-garnier-h1"
        enBrefId="thomas-en-bref"
        enBrefText={THOMAS_GARNIER_EN_BREF}
        badge={formateurProfileMetierBadge()}
        h1="Thomas Garnier"
        tagline="Chiffrez juste. Structurez vos offres. Démarquez-vous."
        introParagraphs={[
          "Fort de 12 ans d'expérience en tant que chargé d'affaires dans le bâtiment, Thomas Garnier accompagne les professionnels du BTP dans la construction de leurs devis, l'analyse des dossiers de consultation et la préparation de leurs réponses commerciales.",
          "Son approche s'appuie sur les réalités du métier : maîtrise des coûts, compréhension des exigences clients et structuration des offres techniques.",
        ]}
        visioSrc="formateur-thomas-garnier-hero"
      />

      <FormateurProfileStats formateur={formateur} />

      <FormateurProfileExpertiseSection
        headingId="thomas-expertise-heading"
        title="Une expertise commerciale ancrée dans les réalités du BTP"
        intro="Dans une PME du BTP, la qualité du chiffrage et la pertinence des réponses commerciales sont déterminantes pour la rentabilité des chantiers et le développement de l'activité."
        cards={THOMAS_EXPERTISE_CARDS}
        icons={EXPERTISE_ICONS}
        cardsGridClassName="sm:grid-cols-2 lg:grid-cols-4"
      />

      <section
        className={ofcSectionClasses({ tone: 'muted', size: 'compact' })}
        aria-labelledby="thomas-problematiques-heading"
      >
        <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
          <FormateurProfileSectionHeading id="thomas-problematiques-heading">
            Des formations conçues pour répondre aux enjeux des PME du BTP
          </FormateurProfileSectionHeading>
          <ul className="mt-6 list-disc space-y-2 pl-5 text-base text-slate-700">
            {THOMAS_PROBLEMATIQUES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className={`${OFC_TYPE_BODY} mt-6 text-ofc-ink-muted`}>
            Les formations de Thomas Garnier visent à structurer les méthodes de travail et à
            renforcer la qualité des réponses commerciales des entreprises du BTP.
          </p>
        </div>
      </section>

      <FormateurProfileModuleFormationsSection
        sectionId={THOMAS_FORMATIONS_SECTION_ID}
        headingId="thomas-formations-heading"
        title="Les formations de Thomas Garnier pour les PME du BTP"
        tone="white"
        moduleLinks={moduleLinks}
        cardContentByCode={THOMAS_MODULE_FORMATION_CARDS}
        introNote={hasModuleFormations ? 'Ouverture prévue en 2027.' : undefined}
        extraMetaLines={MODULE_META_LINES}
      />

      <section
        className={ofcSectionClasses({ tone: 'muted', size: 'compact' })}
        aria-labelledby="thomas-parcours-heading"
      >
        <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
          <FormateurProfileSectionHeading id="thomas-parcours-heading">
            {FORMATEUR_PROFILE_EXPERIENCE_TITLE}
          </FormateurProfileSectionHeading>
          <ol className="relative mt-8 space-y-8 border-slate-200 pl-0">
            {formateur.experiences?.map((step, index) => {
              const isChargeAffaires = index === 0 && step.periode === '12 ans';
              return (
                <li key={step.titre} className={FORMATEUR_PROFILE_TIMELINE_ITEM}>
                  <span className={FORMATEUR_PROFILE_TIMELINE_DOT} aria-hidden />
                  <h3 className="font-display text-lg font-bold text-[#101936]">
                    {isChargeAffaires
                      ? `Chargé d’affaires BTP — ${step.periode}`
                      : step.periode
                        ? `${step.titre} — ${step.periode}`
                        : step.titre}
                  </h3>
                  {isChargeAffaires ? (
                    <>
                      <p className="mt-2 text-base leading-relaxed text-slate-600">
                        Expérience acquise au sein d&apos;entreprises du bâtiment :
                      </p>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-base text-slate-600">
                        {THOMAS_CHARGEAFFAIRES_ACTIVITES.map((label) => (
                          <li key={label}>{label}</li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <p className="mt-2 text-base leading-relaxed text-slate-600">{step.detail}</p>
                  )}
                </li>
              );
            })}
          </ol>
          {formateur.formationsProfessionnelles &&
          formateur.formationsProfessionnelles.length > 0 ? (
            <div className="mt-8 rounded-2xl border border-[#DAE3F0] bg-[#F5F9FF] px-4 py-3.5 shadow-sm">
              <p className="text-sm font-semibold text-[#101936]">Formations professionnelles</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
                {formateur.formationsProfessionnelles.map((label) => (
                  <li key={label}>{label}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      <section
        className={ofcSectionClasses({ tone: 'white', size: 'compact' })}
        aria-labelledby="thomas-maillage-formations-heading"
      >
        <div className={`${OFC_SECTION_INNER} max-w-6xl`}>
          <FormateurProfileSectionHeading id="thomas-maillage-formations-heading">
            Développez les compétences commerciales de votre équipe
          </FormateurProfileSectionHeading>
          <p className={`${OFC_TYPE_BODY} mt-3 max-w-3xl text-ofc-ink-muted`}>
            Les modules de Thomas Garnier complètent le catalogue IA animé par l&apos;équipe Laure
            Olivié — formations distinctes, même organisme Qualiopi.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {THOMAS_FORMATIONS_OFC_LINKS.map((card) => (
              <li key={card.href}>
                <Link
                  href={card.href}
                  className="flex h-full flex-col rounded-2xl border border-[#DAE3F0] bg-white p-5 shadow-sm motion-safe:transition-[border-color,box-shadow] motion-safe:hover:border-[#377CF3]/40 motion-safe:hover:shadow-md"
                >
                  <span className="font-display text-base font-bold text-[#101936]">
                    {card.label}
                  </span>
                  <span className="mt-2 text-sm text-slate-600">{card.hint}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FormateurProfileZonesSection
        formateur={formateur}
        headingId="thomas-zones-heading"
        title="Zones d’intervention"
      />

      <FormateurProfileTrustBanner />

      <FormateurProfileAudienceSection
        headingId="thomas-public-heading"
        title="À qui s'adressent les formations de Thomas Garnier ?"
        audience={THOMAS_PUBLIC_CIBLE}
        modaliteLine={`Formations ${MODALITE_POSITIONNEMENT.toLowerCase()}, inter ou intra — prise en charge OPCO selon éligibilité.`}
        tone="muted"
      />

      <FAQSectionServer
        id="thomas-faq"
        title="Questions fréquentes sur Thomas Garnier et ses formations BTP"
        items={getThomasGarnierFaqItems()}
        layout="wide"
        className={ofcSectionClasses({ tone: 'white', size: 'compact' })}
      />

      <FormateurProfileClosingCtaSection
        headingId="thomas-cta-final-heading"
        title={FORMATEUR_PROFILE_CLOSING_TITLE}
        body={FORMATEUR_PROFILE_CLOSING_BODY}
        primaryCta={
          <CtaVisio
            src="formateur-thomas-garnier-fin"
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

      <FormateurProfileMaillageSection
        title="Pour aller plus loin"
        links={THOMAS_GUIDES_LINKS}
        tone="muted"
      />

      <FormateurProfileOtherTrainersSection currentFormateurId={formateur.id} />
    </main>
  );
}