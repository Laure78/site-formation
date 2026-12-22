import {
  TrainingDeliverables,
  TrainingFAQ,
  TrainingOutcomes,
} from '@/components/formations/training';
import { TrainingPageLayout } from '@/components/formations/training/TrainingPageLayout';
import { TrainingPresentationExpand } from '@/components/formations/training/TrainingPresentationExpand';
import { SITE_FORMATION_MODALITE_DETAIL } from '@/lib/site-config';
import { TrainingSessionsSection } from '@/components/formations/training/TrainingSessionsSection';
import { TrainingPublicPrerequisitesSection } from '@/components/formations/training/TrainingPublicPrerequisitesSection';
import { TrainingModalitiesSection } from '@/components/formations/training/TrainingModalitiesSection';
import { TrainingParticipantsReviewsSection } from '@/components/formations/training/TrainingParticipantsReviewsSection';
import { TrainingContinueSection } from '@/components/formations/training/TrainingContinueSection';
import { FormateurIntervenantBlock } from '@/components/formateurs/FormateurIntervenantBlock';
import { TrainingMaquetteMarketing } from '@/components/formations/training/TrainingMaquetteMarketing';
import { Niv13AgentsCasPratiques } from '@/components/formations/training/niv13-maquette/Niv13AgentsCasPratiques';
import { Niv13PrototypePiloteSection } from '@/components/formations/training/niv13-maquette/Niv13PrototypePiloteSection';
import type { CatalogueFormationPageContent } from '@/lib/catalogue-formation-page-content';
import { getFormationByCode, libelleEffectifFormation } from '@/data/formations';
import { getFormationCatalogueSeo } from '@/lib/formation-catalogue-seo';
import type { FAQItem } from '@/lib/faq';
import { mergeCatalogueFormationFaq } from '@/lib/catalogue-formation-faq';
import { getInfosPratiquesForCatalogue } from '@/lib/infos-pratiques-catalogue';
import { TRAINING_ANCHOR } from '@/lib/training-fiche-nav';
import { FinancementOpcoEtenduCourtBlock } from '@/components/financement/FinancementOpcoEtenduCourtBlock';
import { catalogueRefShowsFinancementOpcoEtendu } from '@/lib/financement-opco-etendu-config';
import { isProgrammePdfObsoleteForLegacyCode } from '@/lib/catalogue-2027/pdf-programme';
import { PageMaillageSection } from '@/components/maillage/PageMaillageSection';
import { buildFormationPageMaillageBlocks } from '@/lib/page-maillage-blocks';
import type { FormationCatalogueCode } from '@/lib/formation-catalogue-visibility';
import { TrainingPracticalInfo } from '@/components/formations/training/TrainingPracticalInfo';
import { TrainingSection } from '@/components/formations/training/TrainingSection';
import { SkillVsAgentDiagram } from '@/components/illustrations/SkillVsAgentDiagram';
import { Clock, Coins, Layers, MapPin, Users } from 'lucide-react';
import { formatNumberFr } from '@/lib/format-number-fr';
import { TARIF_PARTICIPANT_NIV13_HT } from '@/lib/tarifs-catalogue-participant';
import { formationNiveauOfficielLabel } from '@/lib/formation-niveaux-officiels';

type Props = {
  content: CatalogueFormationPageContent;
  faqItems?: readonly FAQItem[];
  faqSectionId?: string;
  h1Id?: string;
};

const NIV13_KEY_FACTS = [
  { icon: Layers, sub: formationNiveauOfficielLabel(3) },
  { icon: Clock, sub: '14 h sur 2 jours (dont 10 h de pratique)' },
  { icon: Coins, sub: `${formatNumberFr(TARIF_PARTICIPANT_NIV13_HT)} € HT / participant` },
  { icon: Users, sub: libelleEffectifFormation(getFormationByCode('NIV-13')!) },
  {
    icon: MapPin,
    sub: 'Présentiel en session collective et intra en locaux client — Île-de-France',
  },
] as const;

const SLOT_BEFORE_PROGRAMME = (
  <div className="space-y-14">
    <Niv13AgentsCasPratiques />
    <Niv13PrototypePiloteSection />
    <section
      id="skill-ou-agent"
      className="scroll-mt-24"
      aria-labelledby="niv13-skill-ou-agent-title"
    >
      <div className="mx-auto max-w-[80rem] ofc-px">
        <h2
          id="niv13-skill-ou-agent-title"
          className="font-display text-xl font-bold text-slate-900 md:text-2xl"
        >
          Skill Claude ou agent IA : que choisir ?
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          Un Skill Claude prépare un livrable quand vous le demandez. Un agent IA enchaîne des
          actions sur un déclencheur, dans un scénario que vous configurez. Dans les deux cas,
          l’IA prépare, le dirigeant, le conducteur de travaux ou le référent métier valide.
        </p>
        <SkillVsAgentDiagram className="mt-6" />
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          <li className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-display text-base font-semibold text-slate-900">Skill Claude</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Procédure réutilisable dans une conversation : CCTP, CR, devis, courrier. Adapté
              lorsque vous restez dans l’outil conversationnel.
            </p>
          </li>
          <li className="rounded-2xl border border-slate-200 bg-[#EFF6FF] p-5 shadow-sm">
            <h3 className="font-display text-base font-semibold text-slate-900">Agent IA BTP</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Prototype Make sur un processus : relance de devis, actions de CR ou demande
              d’intervention, avec points de validation humaine.
            </p>
          </li>
          <li className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-display text-base font-semibold text-slate-900">Quelle session ?</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Cette formation 14 h conçoit le prototype d’agent. Un Skill se teste d’abord en
              ressource gratuite ; industrialiser Claude ou ChatGPT se fait en session 7 h.
            </p>
          </li>
        </ul>
      </div>
    </section>
  </div>
);

/** Fiche NIV-13 — Construire ses agents IA pour le BTP · 14 h · maquette catalogue. */
export async function TrainingNiv13MaquetteTemplate({
  content,
  faqItems,
  faqSectionId = 'faq-niv-13',
  h1Id = 'formation-niv-13-h1',
}: Props) {
  const ref = content.programmeRef;
  const formation = getFormationByCode(ref)!;
  const seo = getFormationCatalogueSeo(ref);
  const rawPdfHref = content.pdfHref ?? formation.pdfProgramme;
  const pdfHref =
    rawPdfHref && !isProgrammePdfObsoleteForLegacyCode(ref) ? rawPdfHref : undefined;
  const maillageBlocks = buildFormationPageMaillageBlocks(ref as FormationCatalogueCode).filter(
    (b) => b.id !== 'parcours-metier',
  );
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

  const mergedFaqItems = mergeCatalogueFormationFaq(ref, faqItems ?? []);
  const modules = content.programModules ?? [];
  const objectivesTitle = content.objectivesTitle;

  return (
    <div className="formation-niv13-maquette training-page pb-24 lg:pb-0">
      <TrainingMaquetteMarketing
        programmeRef={ref as FormationCatalogueCode}
        h1Id={h1Id}
        heroH1={seo.h1}
        formationTitle={formation.titre}
        effectifMin={formation.effectifMin}
        effectifMax={formation.effectifMax}
        pdfHref={pdfHref}
        programModules={modules}
        programmeHeading={content.programmeHeading}
        indicatorItems={NIV13_KEY_FACTS}
        ctaMode="visio-programme"
        enBref={seo.enBref}
        slotBeforeProgramme={SLOT_BEFORE_PROGRAMME}
      />

      <TrainingPageLayout sidebar={null}>
        <TrainingSection id={TRAINING_ANCHOR.presentation} title="Présentation" tone="white">
          <p className="mb-4 text-base leading-relaxed text-slate-700">{SITE_FORMATION_MODALITE_DETAIL}</p>
          <TrainingPresentationExpand summary={content.programIntro}>
            {content.heroPublicLine ? <p>{content.heroPublicLine}</p> : null}
          </TrainingPresentationExpand>
        </TrainingSection>

        <TrainingOutcomes
          outcomes={content.outcomes}
          title={objectivesTitle ?? 'Objectifs pédagogiques'}
          description={content.outcomesDescription}
          variant="checklist"
          pedagogicalNote={
            content.pedagogicalNote ??
            'L’agent exécute ce que vous avez configuré — vous gardez la validation avant tout envoi ou engagement.'
          }
        />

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

        {content.iaLimits && content.iaLimits.length > 0 ? (
          <TrainingSection
            id="limites-ia"
            title={content.iaLimitsTitle ?? 'Ce que l’agent aide — ce que vous validez'}
            tone="white"
          >
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="min-w-full w-full text-left text-sm md:text-base">
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      L’agent peut…
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Vous validez…
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {content.iaLimits.map((row) => (
                    <tr key={row.iaAide} className="border-t border-slate-100">
                      <td className="px-4 py-3 text-slate-800">{row.iaAide}</td>
                      <td className="px-4 py-3 text-slate-800">{row.validation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TrainingSection>
        ) : null}

        <TrainingDeliverables
          items={content.deliverables}
          title={content.deliverablesTitle}
          description={content.deliverablesIntro}
          id={TRAINING_ANCHOR.atouts}
        />

        <FormateurIntervenantBlock formationCode={ref} title={content.instructorTitle ?? 'Formateur'} />

        <TrainingPracticalInfo programmeRef={ref} publicCible={formation.public} />

        {showFinancementOpcoEtendu ? (
          <FinancementOpcoEtenduCourtBlock className="border-b border-slate-200 bg-white px-0 py-8 md:py-10" />
        ) : null}
      </TrainingPageLayout>

      <TrainingContinueSection programmeRef={ref as FormationCatalogueCode} />

      {maillageBlocks.map((block) => (
        <PageMaillageSection key={block.id} {...block} tone="white" className="!px-0" />
      ))}

      {mergedFaqItems.length > 0 ? (
        <TrainingFAQ items={mergedFaqItems} id={faqSectionId} />
      ) : null}
    </div>
  );
}