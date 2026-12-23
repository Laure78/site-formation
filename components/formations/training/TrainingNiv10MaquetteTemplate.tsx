import { TrainingFAQ, TrainingOutcomes } from '@/components/formations/training';
import { TrainingPageLayout } from '@/components/formations/training/TrainingPageLayout';
import { TrainingSessionsSection } from '@/components/formations/training/TrainingSessionsSection';
import { TrainingPublicPrerequisitesSection } from '@/components/formations/training/TrainingPublicPrerequisitesSection';
import { TrainingModalitiesSection } from '@/components/formations/training/TrainingModalitiesSection';
import { TrainingParticipantsReviewsSection } from '@/components/formations/training/TrainingParticipantsReviewsSection';
import { TrainingContinueSection } from '@/components/formations/training/TrainingContinueSection';
import { TrainingMaquetteMarketing } from '@/components/formations/training/TrainingMaquetteMarketing';
import { Niv10ApplicationsSection } from '@/components/formations/training/niv10-maquette/Niv10ApplicationsSection';
import { Niv10RelevesHeuresCasSection } from '@/components/formations/training/niv10-maquette/Niv10RelevesHeuresCasSection';
import { Niv10ApplicationsDemoSection } from '@/components/formations/training/niv10-maquette/Niv10ApplicationsDemoSection';
import { Niv10ProgrammeSection } from '@/components/formations/training/niv10-maquette/Niv10ProgrammeSection';
import { Niv10LivrablesSection } from '@/components/formations/training/niv10-maquette/Niv10LivrablesSection';
import { Niv10FormateurSection } from '@/components/formations/training/niv10-maquette/Niv10FormateurSection';
import { Niv10TarifsSection } from '@/components/formations/training/niv10-maquette/Niv10TarifsSection';
import { Niv10CtaFinal } from '@/components/formations/training/niv10-maquette/Niv10CtaFinal';
import type { CatalogueFormationPageContent } from '@/lib/catalogue-formation-page-content';
import { getFormationByCode } from '@/data/formations';
import { getFormationCatalogueSeo } from '@/lib/formation-catalogue-seo';
import type { FAQItem } from '@/lib/faq';
import { getInfosPratiquesForCatalogue } from '@/lib/infos-pratiques-catalogue';
import { FinancementOpcoEtenduCourtBlock } from '@/components/financement/FinancementOpcoEtenduCourtBlock';
import { catalogueRefShowsFinancementOpcoEtendu } from '@/lib/financement-opco-etendu-config';
import { isProgrammePdfObsoleteForLegacyCode } from '@/lib/catalogue-2027/pdf-programme';
import { PageMaillageSection } from '@/components/maillage/PageMaillageSection';
import { buildFormationPageMaillageBlocks } from '@/lib/page-maillage-blocks';
import type { FormationCatalogueCode } from '@/lib/formation-catalogue-visibility';
import { TrainingPracticalInfo } from '@/components/formations/training/TrainingPracticalInfo';
import {
  NIV10_ACCROCHE,
  NIV10_HERO_FACTS,
  NIV10_OBJECTIFS,
  NIV10_PROGRAMME_LINK,
  NIV10_PROGRAMME_PDF_CTA,
} from '@/lib/formation-niv10';
import { Coins, Clock, MapPin, Users, Layers } from 'lucide-react';
import { formatNumberFr } from '@/lib/format-number-fr';

type Props = {
  content: CatalogueFormationPageContent;
  faqItems?: readonly FAQItem[];
  faqSectionId?: string;
  h1Id?: string;
};

/** Fiche NIV-10 — application métier BTP, programme 14 h du 21/12/2026. */
export async function TrainingNiv10MaquetteTemplate({
  content,
  faqItems,
  faqSectionId = 'faq-niv-10',
  h1Id = 'formation-niv-10-h1',
}: Props) {
  const ref = content.programmeRef;
  const formation = getFormationByCode(ref)!;
  const seo = getFormationCatalogueSeo(ref);
  const rawPdfHref = content.pdfHref ?? formation.pdfProgramme;
  const pdfHref = isProgrammePdfObsoleteForLegacyCode(ref) ? undefined : rawPdfHref;
  const maillageBlocks = buildFormationPageMaillageBlocks(ref as FormationCatalogueCode);
  const infosPratiques = getInfosPratiquesForCatalogue(ref);
  const hasModalitesSection =
    (infosPratiques.methodes?.length ?? 0) > 0 ||
    Boolean(infosPratiques.modalitePedagogique) ||
    (infosPratiques.modalitesEvaluation?.length ?? 0) > 0 ||
    Boolean(infosPratiques.modalitesAcces) ||
    Boolean(infosPratiques.accessibiliteHandicap);
  const showFinancementOpcoEtendu = catalogueRefShowsFinancementOpcoEtendu(ref);
  const hasPublicPrerequisSection =
    Boolean(formation.public) ||
    Boolean(content.publicPrerequisites?.length) ||
    Boolean(infosPratiques.prerequis?.trim());

  return (
    <div className="formation-niv10-maquette training-page pb-24 lg:pb-0">
      <TrainingMaquetteMarketing
        programmeRef={ref as FormationCatalogueCode}
        h1Id={h1Id}
        heroH1={seo.h1}
        formationTitle={formation.titre}
        effectifMin={formation.effectifMin}
        effectifMax={formation.effectifMax}
        pdfHref={pdfHref}
        programModules={content.programModules ?? []}
        programmeHeading={content.programmeHeading}
        hideMarketingSections
        heroAccroche={NIV10_ACCROCHE}
        heroFacts={NIV10_HERO_FACTS}
        programmeCtaLabel={NIV10_PROGRAMME_PDF_CTA}
        heroTextLink={{ href: '#programme', label: NIV10_PROGRAMME_LINK }}
        heroAppLink={{
          href: '#tester-applications-avant-formation',
          label: 'Tester l’application',
        }}
        indicatorItems={[
          { icon: Layers, sub: 'Niveau 3 · Approfondi' },
          { icon: Clock, sub: '14 heures · 2 jours' },
          { icon: Coins, sub: `${formatNumberFr(formation.tarifParticipantHt ?? 0)} € HT / participant` },
          { icon: MapPin, sub: 'Présentiel · Île-de-France' },
          { icon: Users, sub: `${formation.effectifMin} à ${formation.effectifMax} participants` },
        ]}
      />

      <div className="mx-auto max-w-[80rem] space-y-14 ofc-px py-12 sm:space-y-16">
        <Niv10ApplicationsDemoSection />
        <Niv10ApplicationsSection />
        <Niv10RelevesHeuresCasSection />
      </div>

      <TrainingPageLayout sidebar={null}>
        <TrainingOutcomes
          outcomes={NIV10_OBJECTIFS}
          title="Les compétences que vous allez acquérir"
          description="Objectifs pédagogiques du programme NIV-10."
          variant="checklist"
          pedagogicalNote="L’IA prépare et structure ; le professionnel contrôle et valide."
        />

        <div className="px-0 py-10">
          <Niv10ProgrammeSection />
        </div>

        <div className="py-10">
          <Niv10LivrablesSection />
        </div>

        <Niv10FormateurSection />

        <div className="py-10">
          <Niv10TarifsSection />
        </div>

        {hasPublicPrerequisSection ? (
          <TrainingPublicPrerequisitesSection
            publicLabel={formation.public}
            blocks={content.publicPrerequisites}
            prerequisitesText={infosPratiques.prerequis}
          />
        ) : null}

        {hasModalitesSection ? <TrainingModalitiesSection programmeRef={ref} /> : null}

        <TrainingSessionsSection formationTitle={formation.titre} formationSlug={formation.slug} />

        <TrainingParticipantsReviewsSection programmeRef={ref as FormationCatalogueCode} />

        <TrainingPracticalInfo programmeRef={ref} publicCible={formation.public} />

        {showFinancementOpcoEtendu ? (
          <FinancementOpcoEtenduCourtBlock className="border-b border-slate-200 bg-white px-0 py-8 md:py-10" />
        ) : null}
      </TrainingPageLayout>

      <TrainingContinueSection programmeRef={ref as FormationCatalogueCode} />

      {maillageBlocks.map((block) => (
        <PageMaillageSection key={block.id} {...block} tone="white" className="!px-0" />
      ))}

      {faqItems && faqItems.length > 0 ? (
        <TrainingFAQ items={faqItems} id={faqSectionId} title="Questions fréquentes" />
      ) : null}

      <div className="mx-auto max-w-[80rem] ofc-px py-12">
        <Niv10CtaFinal />
      </div>
    </div>
  );
}
