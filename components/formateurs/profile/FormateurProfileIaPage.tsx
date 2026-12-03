import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { FAQSectionServer } from '@/components/landing/FAQSectionServer';
import { JsonLd } from '@/components/JsonLd';
import Link from 'next/link';
import { CtaVisio } from '@/components/CtaVisio';
import { FormateurProfileAudienceSection } from '@/components/formateurs/profile/FormateurProfileAudienceSection';
import { FormateurProfileCatalogueNivSection } from '@/components/formateurs/profile/FormateurProfileCatalogueNivSection';
import { FormateurProfileClosingCtaSection } from '@/components/formateurs/profile/FormateurProfileClosingCtaSection';
import { FormateurProfileExpertiseSection } from '@/components/formateurs/profile/FormateurProfileExpertiseSection';
import { FormateurProfileHeroSection } from '@/components/formateurs/profile/FormateurProfileHeroSection';
import { FormateurProfileMaillageSection } from '@/components/formateurs/profile/FormateurProfileMaillageSection';
import { FormateurProfileOtherTrainersSection } from '@/components/formateurs/profile/FormateurProfileOtherTrainersSection';
import { FormateurProfilePedagogySection } from '@/components/formateurs/profile/FormateurProfilePedagogySection';
import { FormateurProfileReassuranceStrip } from '@/components/formateurs/profile/FormateurProfileReassuranceStrip';
import { FormateurProfileZonesSection } from '@/components/formateurs/profile/FormateurProfileZonesSection';
import type { FormateurProfile } from '@/lib/formateurs';
import type {
  FormateurIaPageContent,
  FormateurIaPageSchemaFn,
} from '@/lib/formateurs/formateur-ia-page-content';
import { LINKS } from '@/lib/internal-links';
import { OFC_TYPE_BODY, OFC_TYPE_H2 } from '@/lib/ofc-interaction-classes';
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
};

export function FormateurProfileIaPage({
  formateur,
  content,
  expertiseIcons,
  getPageJsonLd,
  mailage,
  extraSections,
}: Props) {
  const base = SITE_CONFIG.url.replace(/\/$/, '');
  const fullName = `${formateur.prenom} ${formateur.nom}`;

  return (
    <main className="min-w-0">
      <JsonLd id={content.jsonLdId} schema={getPageJsonLd(formateur, base)} />

      <FormateurProfileHeroSection
        formateur={formateur}
        h1Id={content.h1Id}
        enBrefId={content.enBrefId}
        enBrefText={content.enBrefHero}
        badge={content.badge}
        h1={content.h1}
        tagline={content.tagline}
        introParagraphs={content.introParagraphs}
        visioSrc={content.visioSrc}
      />

      <FormateurProfileReassuranceStrip items={[...content.reassuranceItems]} />

      <section
        className={ofcSectionClasses({ tone: 'white', size: 'compact' })}
        aria-labelledby={content.quiEstHeadingId}
      >
        <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
          <h2 id={content.quiEstHeadingId} className={OFC_TYPE_H2}>
            {content.quiEstTitle}
          </h2>
          <p className={`${OFC_TYPE_BODY} mt-4 text-ofc-ink-muted`}>{content.quiEstBody}</p>
        </div>
      </section>

      <FormateurProfileExpertiseSection
        headingId={content.expertiseHeadingId}
        title={content.expertiseTitle}
        intro={content.expertiseIntro}
        cards={content.expertiseCards}
        icons={expertiseIcons}
        cardsGridClassName="sm:grid-cols-2 lg:grid-cols-3"
      />

      {content.parcoursTitle && content.parcoursBody ? (
        <section
          className={ofcSectionClasses({ tone: 'muted', size: 'compact' })}
          aria-labelledby={content.parcoursHeadingId ?? 'formateur-parcours'}
        >
          <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
            <h2 id={content.parcoursHeadingId} className={OFC_TYPE_H2}>
              {content.parcoursTitle}
            </h2>
            <p className={`${OFC_TYPE_BODY} mt-4 text-ofc-ink-muted`}>{content.parcoursBody}</p>
            {content.parcoursDraftNotice ? (
              <p className="mt-4 text-sm text-slate-600">{content.parcoursDraftNotice}</p>
            ) : null}
          </div>
        </section>
      ) : null}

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
                  className="rounded-lg border border-slate-200/90 bg-[#F8FAFC] px-4 py-3"
                >
                  <p className="font-display text-base font-bold text-[#101936]">{outil.label}</p>
                  <p className="mt-1 text-sm text-slate-600">{outil.hint}</p>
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

      <FormateurProfilePedagogySection
        headingId={content.pedagogieHeadingId}
        title={content.pedagogieTitle}
        items={content.pedagogieItems}
        tone="white"
      />

      <FormateurProfileAudienceSection
        headingId={content.publicHeadingId}
        title={content.publicTitle}
        audience={content.publicItems}
        modaliteLine={
          content.audienceModaliteLine ??
          `Formations ${MODALITE_POSITIONNEMENT.toLowerCase()}, inter ou intra — prise en charge OPCO selon éligibilité.`
        }
      />

      <FormateurProfileZonesSection
        formateur={formateur}
        headingId={content.zonesHeadingId}
        title={content.zonesTitle}
      />

      <FAQSectionServer
        items={content.getFaqItems()}
        title={`Questions fréquentes sur ${fullName}`}
        className={ofcSectionClasses({ tone: 'muted', size: 'compact' })}
      />

      <FormateurProfileClosingCtaSection
        headingId={content.closingHeadingId}
        title="Formez vos équipes avec un spécialiste de votre métier"
        body="Échangeons sur vos besoins pour identifier la formation adaptée à votre entreprise et à vos collaborateurs."
        primaryCta={
          <Link
            href={LINKS.contact}
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-white px-6 py-2.5 text-base font-semibold text-[#377CF3]"
          >
            Demander un devis
          </Link>
        }
        secondaryCta={
          <CtaVisio
            src={`${content.visioSrc}-closing`}
            variant="secondary"
            className="inline-flex min-h-11 items-center justify-center rounded-lg border-2 border-white px-6 py-2.5 text-base font-semibold text-white hover:bg-white/10"
            title="Réservez votre visio découverte gratuite"
          />
        }
      />

      <FormateurProfileMaillageSection links={mailage} />

      <FormateurProfileOtherTrainersSection currentFormateurId={formateur.id} />
    </main>
  );
}