import type { ReactNode } from 'react';
import Link from 'next/link';
import { Calendar, Clock, Coins, Download, MapPin, Users } from 'lucide-react';
import { TrainingFAQ } from '@/components/formations/training';
import { TrainingPageLayout } from '@/components/formations/training/TrainingPageLayout';
import { SITE_FORMATION_MODALITE_DETAIL, SITE_FORMATION_MODALITE_ENCART } from '@/lib/site-config';
import { TrainingSessionsSection } from '@/components/formations/training/TrainingSessionsSection';
import { TrainingParticipantsReviewsSection } from '@/components/formations/training/TrainingParticipantsReviewsSection';
import { TrainingContinueSection } from '@/components/formations/training/TrainingContinueSection';
import { FormateurIntervenantBlock } from '@/components/formateurs/FormateurIntervenantBlock';
import { TrainingMaquetteMarketing } from '@/components/formations/training/TrainingMaquetteMarketing';
import type { CatalogueFormationPageContent } from '@/lib/catalogue-formation-page-content';
import { getFormationByCode } from '@/data/formations';
import { getFormationCatalogueSeo } from '@/lib/formation-catalogue-seo';
import { getFormationIaApplications } from '@/lib/formation-ia';
import type { FAQItem } from '@/lib/faq';
import { mergeCatalogueFormationFaq } from '@/lib/catalogue-formation-faq';
import { getInfosPratiquesForCatalogue } from '@/lib/infos-pratiques-catalogue';
import { TRAINING_ANCHOR } from '@/lib/training-fiche-nav';
import {
  catalogueRefShowsFinancementOpcoEtendu,
  FINANCEMENT_OPCO_ETENDU_BLOC_COURT,
  FINANCEMENT_OPCO_ETENDU_LIEN_LABEL,
  FINANCEMENT_OPCO_ETENDU_PAGE_HREF,
} from '@/lib/financement-opco-etendu-config';
import { isProgrammePdfObsoleteForLegacyCode } from '@/lib/catalogue-2027/pdf-programme';
import { PageMaillageSection } from '@/components/maillage/PageMaillageSection';
import { buildFormationPageMaillageBlocks } from '@/lib/page-maillage-blocks';
import type { FormationCatalogueCode } from '@/lib/formation-catalogue-visibility';
import { TrainingPracticalInfo } from '@/components/formations/training/TrainingPracticalInfo';
import { TrainingFicheHashOpen } from '@/components/formations/training/TrainingFicheHashOpen';
import { TrainingFicheVolet } from '@/components/formations/training/TrainingFicheVolet';
import { FormationFormateursBtpEncart } from '@/components/formations/FormationFormateursBtpEncart';
import { CtaDevis } from '@/components/CtaDevis';
import { trainingDevisHref } from '@/lib/training-page-helpers';
import { formatNumberFr } from '@/lib/format-number-fr';
import { libelleTarifParticipantCatalogue } from '@/lib/tarifs-catalogue-participant';
import {
  formatSessionDateFr,
  getCataloguePublicSessionsForSlug,
} from '@/lib/catalogue-public-sessions';
import {
  buildProgrammeModuleCards,
  livrablesFormationDepuisModules,
} from '@/lib/formation-program-module-display';
import { FormationVosLivrablesSection } from '@/components/formations/training/FormationVosLivrablesSection';
import { getFormationMaquetteMarketingSlice } from '@/lib/formation-maquette-marketing-config';
import { getAuthorizedGoogleReviews } from '@/data/googleReviews';
import { CONTACT } from '@/lib/constants';
import { OFC_IDENTITE } from '@/lib/ofc-identite';
import { LINKS } from '@/lib/internal-links';
import { QUALIOPI_INDICATEUR1_LABELS } from '@/lib/qualiopi-indicateur1-labels';
import { QuestionnairePositionnementLien } from '@/components/formation/QuestionnairePositionnementLien';
import { QuestionnaireSatisfactionLien } from '@/components/formation/QuestionnaireSatisfactionLien';
import { AvisGoogleLien } from '@/components/formation/AvisGoogleLien';
import {
  financementFichePourRef,
  FRAIS_DEPLACEMENT_FORMATEUR,
  REGLEMENT_FICHE_CATALOGUE,
} from '@/lib/financement-copy';
import { OFC_CTA_SECONDARY, OFC_LINK } from '@/lib/ofc-interaction-classes';
import { FormationIaApplicationsSection as IaApps } from '@/components/formations/ia/FormationIaApplicationsSection';
import { FormationAteliersReelsSection } from '@/components/formations/training/FormationAteliersReelsSection';

type Props = {
  content: CatalogueFormationPageContent;
  faqItems?: readonly FAQItem[];
  faqSectionId?: string;
  h1Id?: string;
  /** Livrables visibles en tête — 3 à 5 éléments déjà présents sur la fiche. */
  visibleDeliverables?: readonly string[];
  publicLine?: string;
  prerequisLine?: string;
  mergeFaq?: boolean;
  excludeParcoursMetier?: boolean;
  iaLimitsAideHeader?: string;
  extraVolets?: ReactNode;
};

function phraseAvecPoint(texte: string): string {
  const trimmed = texte.trim();
  return trimmed.endsWith('.') ? trimmed : `${trimmed}.`;
}

/**
 * Fiche catalogue raccourcie. Mentions Qualiopi conservées dans le HTML serveur.
 */
export async function TrainingFicheCompactTemplate({
  content,
  faqItems,
  faqSectionId,
  h1Id,
  visibleDeliverables,
  publicLine,
  prerequisLine,
  mergeFaq = true,
  excludeParcoursMetier = true,
  iaLimitsAideHeader = 'L’IA aide à…',
  extraVolets,
}: Props) {
  const ref = content.programmeRef;
  const formation = getFormationByCode(ref)!;
  const seo = getFormationCatalogueSeo(ref);
  const rawPdfHref = content.pdfHref ?? formation.pdfProgramme;
  const pdfHref = isProgrammePdfObsoleteForLegacyCode(ref) ? undefined : rawPdfHref;
  const maillageBlocks = excludeParcoursMetier
    ? buildFormationPageMaillageBlocks(ref as FormationCatalogueCode).filter(
        (b) => b.id !== 'parcours-metier',
      )
    : buildFormationPageMaillageBlocks(ref as FormationCatalogueCode);
  const infos = getInfosPratiquesForCatalogue(ref);
  const iaApplications = getFormationIaApplications(ref);
  const showFinancementOpcoEtendu = catalogueRefShowsFinancementOpcoEtendu(ref);
  const mergedFaqItems = mergeFaq
    ? mergeCatalogueFormationFaq(ref, faqItems ?? [])
    : [...(faqItems ?? [])];
  const modules = content.programModules ?? [];
  const slice = getFormationMaquetteMarketingSlice(ref as FormationCatalogueCode);
  const programCards = buildProgrammeModuleCards(modules, slice.programmeFixedLabels);
  const sessions = await getCataloguePublicSessionsForSlug(formation.slug);
  const nextSession = sessions[0];
  const dateLabel = nextSession
    ? formatSessionDateFr(nextSession.sessionEndsOn)
    : 'Dates sur demande';
  const tarifHt = formation.tarifParticipantHt ?? 0;
  const tarifLabel = libelleTarifParticipantCatalogue(tarifHt);
  const prixBanner =
    tarifHt > 0 ? `${formatNumberFr(tarifHt)} € HT / participant` : infos.tarif;
  const preferred = visibleDeliverables ?? content.deliverables.slice(0, 5);
  const livrablesVisibles = preferred.filter((item) => content.deliverables.includes(item));
  const livrablesSuite = content.deliverables.filter((item) => !livrablesVisibles.includes(item));
  const avisOrganisme = getAuthorizedGoogleReviews().find((review) => review.text.trim().length > 0);
  const labels = QUALIOPI_INDICATEUR1_LABELS;
  const devisHref = trainingDevisHref(formation.titre);
  const resolvedFaqId = faqSectionId ?? `faq-${ref.toLowerCase()}`;
  const resolvedH1Id = h1Id ?? `formation-${ref.toLowerCase()}-h1`;
  const programmeTitleId = `${ref.toLowerCase()}-programme-title`;
  const publicText = publicLine ?? `Public : ${formation.public}`;
  const prerequisText = prerequisLine ?? `Prérequis : ${infos.prerequis}`;

  return (
    <div className={`formation-${ref.toLowerCase()}-maquette training-page pb-24 lg:pb-0`}>
      <TrainingFicheHashOpen />

      <TrainingMaquetteMarketing
        programmeRef={ref as FormationCatalogueCode}
        h1Id={resolvedH1Id}
        heroH1={seo.h1}
        formationTitle={formation.titre}
        effectifMin={formation.effectifMin}
        effectifMax={formation.effectifMax}
        pdfHref={pdfHref}
        programModules={modules}
        programmeHeading={content.programmeHeading}
        ctaMode="devis-visio"
        compactHero
        hideMarketingSections
      />

      <TrainingPageLayout sidebar={null}>
        <section
          aria-labelledby={`${ref.toLowerCase()}-bandeau-title`}
          className="scroll-mt-24 border-b border-slate-200 py-8"
        >
          <h2 id={`${ref.toLowerCase()}-bandeau-title`} className="sr-only">
            Informations clés de la formation
          </h2>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
            {[
              { icon: Clock, label: 'Durée', value: formation.duree },
              { icon: Coins, label: 'Prix', value: prixBanner },
              {
                icon: Users,
                label: 'Effectif',
                value: `${formation.effectifMin} à ${formation.effectifMax} participants`,
              },
              { icon: MapPin, label: 'Format', value: 'Présentiel' },
              { icon: Calendar, label: 'Prochaine date', value: dateLabel },
            ].map((item) => (
              <li
                key={item.label}
                className="flex flex-col gap-2 rounded-2xl border border-[#BFDBFE] bg-[#F8FAFC] p-4"
              >
                <item.icon className="h-5 w-5 text-[#377CF3]" aria-hidden />
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{item.label}</p>
                <p className="text-sm font-semibold leading-snug text-[#101936]">{item.value}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-slate-600">{SITE_FORMATION_MODALITE_ENCART}</p>
        </section>

        <div className="border-b border-slate-200 py-10">
          <FormationVosLivrablesSection
            items={livrablesFormationDepuisModules(modules)}
            titleId={`${ref.toLowerCase()}-vos-livrables-title`}
            id={`${ref.toLowerCase()}-vos-livrables`}
          />
        </div>

        <section id={TRAINING_ANCHOR.atouts} className="scroll-mt-24 border-b border-slate-200 py-10">
          <h2 className="font-display text-xl font-bold text-slate-900 md:text-[1.375rem]">
            Vous repartez avec
          </h2>
          {content.deliverablesIntro ? (
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
              {content.deliverablesIntro}
            </p>
          ) : null}
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {livrablesVisibles.map((item) => (
              <li
                key={item}
                className="rounded-2xl border border-slate-200 bg-white px-4 py-4 text-base font-medium text-slate-800"
              >
                {item}
              </li>
            ))}
          </ul>
          {livrablesSuite.length > 0 ? (
            <details className="mt-4 rounded-2xl border border-slate-200 bg-slate-50">
              <summary className="flex min-h-11 cursor-pointer list-none items-center px-4 py-3 text-sm font-semibold text-[#377CF3] marker:content-none [&::-webkit-details-marker]:hidden">
                Autres livrables de la formation
              </summary>
              <ul className="list-disc space-y-1.5 px-8 pb-4 text-sm text-slate-700">
                {livrablesSuite.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
          ) : null}

          <details className="mt-6 rounded-2xl border border-slate-200 bg-white">
            <summary className="flex min-h-11 cursor-pointer list-none items-center px-4 py-3 text-sm font-semibold text-[#377CF3] marker:content-none [&::-webkit-details-marker]:hidden">
              {slice.benefitsTitle}
            </summary>
            <ul className="grid gap-4 px-4 pb-5 md:grid-cols-2">
              {slice.benefits.map((card) => (
                <li key={card.titre} className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4">
                  <h3 className="font-display text-base font-semibold text-[#101936]">{card.titre}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.texte}</p>
                </li>
              ))}
            </ul>
          </details>
        </section>

        <section
          id={TRAINING_ANCHOR.publicPrerequis}
          className="scroll-mt-24 border-b border-slate-200 py-10"
        >
          <h2 className="font-display text-xl font-bold text-slate-900 md:text-[1.375rem]">
            Pour qui et prérequis
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-700">{publicText}</p>
          <p className="mt-2 text-base leading-relaxed text-slate-700">{prerequisText}</p>
          {content.publicPrerequisites && content.publicPrerequisites.length > 0 ? (
            <details className="mt-4 rounded-2xl border border-slate-200 bg-slate-50">
              <summary className="flex min-h-11 cursor-pointer list-none items-center px-4 py-3 text-sm font-semibold text-[#377CF3] marker:content-none [&::-webkit-details-marker]:hidden">
                Détail du public et des prérequis
              </summary>
              <div className="space-y-4 px-4 pb-4">
                {content.publicPrerequisites.map((block) => (
                  <div key={block.title}>
                    <h3 className="text-sm font-semibold text-[#101936]">{block.title}</h3>
                    <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-700">
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </details>
          ) : null}
        </section>

        <section
          id={TRAINING_ANCHOR.programme}
          className="scroll-mt-24 border-b border-slate-200 py-10"
          aria-labelledby={programmeTitleId}
        >
          <h2 id={programmeTitleId} className="font-display text-xl font-bold text-slate-900 md:text-[1.375rem]">
            {content.programmeHeading ?? `Le programme de la formation (${formation.duree})`}
          </h2>
          <div className="mt-6 space-y-3">
            {programCards.map((card) => (
              <details
                key={card.numero}
                id={`module-${Number(card.numero)}`}
                className="rounded-2xl border border-slate-200 bg-white"
              >
                <summary className="flex min-h-11 cursor-pointer list-none flex-col gap-1 px-5 py-4 marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3] [&::-webkit-details-marker]:hidden sm:flex-row sm:items-start sm:justify-between">
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wide text-[#377CF3]">
                      {card.label}
                      {card.dureeRaw ? ` — ${card.dureeRaw}` : ''}
                    </span>
                    <span className="mt-1 block font-display text-base font-semibold text-[#101936]">
                      {card.titre}
                    </span>
                    {card.livrable ? (
                      <span className="mt-1 block text-sm text-slate-600">
                        Livrable : {card.livrable}
                      </span>
                    ) : null}
                  </span>
                  <span className="text-sm font-semibold text-[#377CF3]">Détail</span>
                </summary>
                <div className="border-t border-slate-100 px-5 py-4">
                  {card.sections && card.sections.length > 0 ? (
                    <div className="space-y-3">
                      {card.sections.map((section) => (
                        <div key={`${card.numero}-${section.title}`}>
                          {section.title ? (
                            <p className="text-sm font-semibold text-[#101936]">{section.title}</p>
                          ) : null}
                          {section.points.length > 0 ? (
                            <ul className="mt-1 list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-600">
                              {section.points.map((point) => (
                                <li key={point}>{point}</li>
                              ))}
                            </ul>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  ) : card.points.length > 0 ? (
                    <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-600">
                      {card.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </details>
            ))}
          </div>
          <p className="mt-4 text-sm text-slate-500">
            Durée totale : {formation.duree} — {tarifLabel} (identique intra et session collective).
          </p>
        </section>

        {avisOrganisme ? (
          <section id="avis-organisme" className="scroll-mt-24 border-b border-slate-200 py-10">
            <h2 className="font-display text-xl font-bold text-slate-900 md:text-[1.375rem]">
              Avis sur l’organisme
            </h2>
            <blockquote className="mt-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
              <p className="text-base leading-relaxed text-slate-800">« {avisOrganisme.text} »</p>
              <footer className="mt-3 text-sm text-slate-600">
                {avisOrganisme.author}
                {avisOrganisme.date ? ` · ${avisOrganisme.date}` : ''}
                {' · '}
                Avis Google
              </footer>
            </blockquote>
          </section>
        ) : null}

        <section className="border-b border-slate-200 py-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <CtaDevis
              href={devisHref}
              className="inline-flex min-h-11 w-full items-center justify-center px-5 py-3 sm:w-auto"
            />
            {pdfHref ? (
              <a
                href={pdfHref}
                download
                className={`${OFC_CTA_SECONDARY} inline-flex min-h-11 w-full items-center justify-center gap-2 px-5 py-3 sm:w-auto`}
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden />
                Voir le programme PDF
              </a>
            ) : (
              <Link
                href={devisHref}
                className={`${OFC_CTA_SECONDARY} inline-flex min-h-11 w-full items-center justify-center gap-2 px-5 py-3 sm:w-auto`}
              >
                Voir le programme PDF
              </Link>
            )}
          </div>
        </section>

        <div className="space-y-3 py-10">
          <TrainingFicheVolet id={TRAINING_ANCHOR.objectifs} title="Objectifs pédagogiques">
            {content.outcomesDescription ? (
              <p className="mb-3 text-slate-600">{content.outcomesDescription}</p>
            ) : null}
            <ul className="list-disc space-y-1.5 pl-5">
              {infos.objectifs.map((obj) => (
                <li key={obj}>{obj}</li>
              ))}
            </ul>
            {content.pedagogicalNote ? <p className="mt-4">{content.pedagogicalNote}</p> : null}
          </TrainingFicheVolet>

          <TrainingFicheVolet
            id={TRAINING_ANCHOR.modalitesPedagogiques}
            title="Méthodes et moyens pédagogiques"
          >
            <p>{infos.modalitePedagogique}</p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              {infos.methodes.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
            <ul className="mt-4 flex flex-wrap gap-2">
              {(slice.pedagogyLabels ?? []).map((label) => (
                <li
                  key={label}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-700"
                >
                  {label}
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <FormationFormateursBtpEncart />
            </div>
          </TrainingFicheVolet>

          <TrainingFicheVolet id={TRAINING_ANCHOR.evaluation} title="Évaluation et satisfaction">
            <ul className="list-disc space-y-1.5 pl-5">
              {infos.modalitesEvaluation.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <QuestionnaireSatisfactionLien />
            <AvisGoogleLien />
            <div className="mt-6">
              <TrainingParticipantsReviewsSection
                programmeRef={ref as FormationCatalogueCode}
                embedded
              />
            </div>
          </TrainingFicheVolet>

          <TrainingFicheVolet id="modalites-acces" title="Modalités et délais d’accès">
            <p>{infos.modalitesAcces}</p>
            <p className="mt-3">{infos.delaiAcces}</p>
            <QuestionnairePositionnementLien />
            <div className="mt-6">
              <TrainingSessionsSection
                formationTitle={formation.titre}
                formationSlug={formation.slug}
                embedded
              />
            </div>
          </TrainingFicheVolet>

          <TrainingFicheVolet id="accessibilite" title="Accessibilité et handicap">
            <p>{infos.accessibiliteHandicap}</p>
            <p className="mt-3">
              <Link href={LINKS.accessibiliteHandicap} className={OFC_LINK}>
                Accessibilité des formations — parcours d&apos;aménagement
              </Link>
            </p>
          </TrainingFicheVolet>

          <TrainingFicheVolet id={TRAINING_ANCHOR.financement} title="Financement">
            <p>
              <strong>{labels.tarif} :</strong> {infos.tarif}
            </p>
            <p className="mt-2">{FRAIS_DEPLACEMENT_FORMATEUR}</p>
            <p className="mt-2">
              <strong>Financement — </strong>
              {phraseAvecPoint(financementFichePourRef(ref))}
            </p>
            <p className="mt-2">
              <strong>Règlement — </strong>
              {phraseAvecPoint(infos.reglement ?? REGLEMENT_FICHE_CATALOGUE)}
            </p>
            {showFinancementOpcoEtendu ? (
              <div className="mt-4">
                <p>{FINANCEMENT_OPCO_ETENDU_BLOC_COURT}</p>
                <p className="mt-3">
                  <Link href={FINANCEMENT_OPCO_ETENDU_PAGE_HREF} className={`${OFC_LINK} font-semibold`}>
                    {FINANCEMENT_OPCO_ETENDU_LIEN_LABEL}
                  </Link>
                </p>
              </div>
            ) : null}
          </TrainingFicheVolet>

          <TrainingFicheVolet id={TRAINING_ANCHOR.formateurs} title="Formateurs">
            <FormateurIntervenantBlock
              formationCode={ref}
              title={content.instructorTitle ?? 'Formateur'}
              embedded
            />
          </TrainingFicheVolet>

          <TrainingFicheVolet id={resolvedFaqId} title="Questions fréquentes">
            {mergedFaqItems.length > 0 ? (
              <TrainingFAQ items={mergedFaqItems} id={`${resolvedFaqId}-liste`} hideTitle />
            ) : null}
          </TrainingFicheVolet>

          <TrainingFicheVolet id={TRAINING_ANCHOR.presentation} title="Présentation">
            <p>{SITE_FORMATION_MODALITE_DETAIL}</p>
            <p className="mt-3">{content.programIntro}</p>
            {content.heroPublicLine ? <p className="mt-3">{content.heroPublicLine}</p> : null}
            {slice.heroDescription ? <p className="mt-3">{slice.heroDescription}</p> : null}
            <p className="mt-3">{slice.formatDescription}</p>
          </TrainingFicheVolet>

          {content.practicalCase ? (
            <TrainingFicheVolet id="cas-fil-rouge" title={content.practicalCase.title}>
              {content.practicalCase.paragraphs.map((p) => (
                <p key={p} className="mb-3">
                  {p}
                </p>
              ))}
              <ol className="list-decimal space-y-2 pl-5">
                {content.practicalCase.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              {content.practicalCase.note ? <p className="mt-3">{content.practicalCase.note}</p> : null}
            </TrainingFicheVolet>
          ) : null}

          {iaApplications ? (
            <TrainingFicheVolet id={TRAINING_ANCHOR.applicationsIa} title={iaApplications.title}>
              <IaApps bundle={iaApplications} id="applications-ia-detail" embedded />
            </TrainingFicheVolet>
          ) : null}

          {content.workflow && content.workflow.length > 0 ? (
            <TrainingFicheVolet id="deroule" title="Déroulement type">
              <ol className="list-decimal space-y-2 pl-5">
                {content.workflow.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </TrainingFicheVolet>
          ) : null}

          {content.ateliersReels ? (
            <TrainingFicheVolet
              id={TRAINING_ANCHOR.ateliersReels}
              title={content.ateliersReels.title ?? 'Quelles tâches travaille-t-on en atelier ?'}
            >
              <FormationAteliersReelsSection config={content.ateliersReels} />
            </TrainingFicheVolet>
          ) : null}

          {content.iaLimits && content.iaLimits.length > 0 ? (
            <TrainingFicheVolet
              id="limites-ia"
              title={content.iaLimitsTitle ?? 'Ce que l’IA aide — ce que vous validez'}
            >
              <div className="overflow-x-auto">
                <table className="min-w-full w-full text-left text-sm md:text-base">
                  <thead className="bg-slate-50 text-slate-600">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        {iaLimitsAideHeader}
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
            </TrainingFicheVolet>
          ) : null}

          {extraVolets}

          <TrainingFicheVolet id={TRAINING_ANCHOR.informationsPratiques} title="Informations pratiques et réglementaires">
            <p className="text-sm text-slate-600">
              Référence {infos.programmeRef} · obligations Qualiopi (information du public)
            </p>
            <dl className="mt-4">
              <div className="border-b border-slate-200/80 py-4">
                <dt className="text-sm font-semibold text-[#377CF3]">Public</dt>
                <dd className="mt-2">{formation.public}</dd>
              </div>
              <div className="border-b border-slate-200/80 py-4">
                <dt className="text-sm font-semibold text-[#377CF3]">{labels.prerequis}</dt>
                <dd className="mt-2">{infos.prerequis}</dd>
              </div>
              <div className="border-b border-slate-200/80 py-4">
                <dt className="text-sm font-semibold text-[#377CF3]">{labels.objectifs}</dt>
                <dd className="mt-2">
                  <ul className="list-disc space-y-1.5 pl-5">
                    {infos.objectifs.map((obj) => (
                      <li key={obj}>{obj}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div className="border-b border-slate-200/80 py-4">
                <dt className="text-sm font-semibold text-[#377CF3]">{labels.contenu}</dt>
                <dd className="mt-2">
                  <ul className="list-disc space-y-1.5 pl-5">
                    {infos.contenu.map((module) => (
                      <li key={module}>{module}</li>
                    ))}
                  </ul>
                  {pdfHref ? (
                    <p className="mt-3">
                      <Link href={pdfHref} className="font-medium text-[#377CF3] underline-offset-2 hover:underline">
                        Télécharger le programme officiel (PDF)
                      </Link>
                    </p>
                  ) : null}
                </dd>
              </div>
              <div className="border-b border-slate-200/80 py-4">
                <dt className="text-sm font-semibold text-[#377CF3]">{labels.duree}</dt>
                <dd className="mt-2">{infos.duree}</dd>
              </div>
              <div className="border-b border-slate-200/80 py-4">
                <dt className="text-sm font-semibold text-[#377CF3]">{labels.modalitePedagogique}</dt>
                <dd className="mt-2">{infos.modalitePedagogique}</dd>
              </div>
              <div className="border-b border-slate-200/80 py-4">
                <dt className="text-sm font-semibold text-[#377CF3]">{labels.modalitesAcces}</dt>
                <dd className="mt-2">{infos.modalitesAcces}</dd>
              </div>
              <div className="border-b border-slate-200/80 py-4">
                <dt className="text-sm font-semibold text-[#377CF3]">{labels.delaisAcces}</dt>
                <dd className="mt-2">{infos.delaiAcces}</dd>
              </div>
              <div className="border-b border-slate-200/80 py-4">
                <dt className="text-sm font-semibold text-[#377CF3]">{labels.tarif}</dt>
                <dd className="mt-2">{infos.tarif}</dd>
              </div>
              <div className="border-b border-slate-200/80 py-4">
                <dt className="text-sm font-semibold text-[#377CF3]">{labels.contact}</dt>
                <dd className="mt-2">
                  <a href={`mailto:${CONTACT.email}`} className="font-medium text-[#377CF3] underline-offset-2 hover:underline">
                    {CONTACT.email}
                  </a>
                  {' · '}
                  <a href={`tel:${CONTACT.phone}`} className="font-medium text-[#377CF3] underline-offset-2 hover:underline">
                    {CONTACT.phoneDisplay}
                  </a>
                  {' · '}
                  {OFC_IDENTITE.raisonSociale}, {CONTACT.address}.
                </dd>
              </div>
              <div className="border-b border-slate-200/80 py-4">
                <dt className="text-sm font-semibold text-[#377CF3]">{labels.methodes}</dt>
                <dd className="mt-2">
                  <ul className="list-disc space-y-1.5 pl-5">
                    {infos.methodes.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div className="border-b border-slate-200/80 py-4">
                <dt className="text-sm font-semibold text-[#377CF3]">{labels.evaluation}</dt>
                <dd className="mt-2">
                  <ul className="list-disc space-y-1.5 pl-5">
                    {infos.modalitesEvaluation.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div className="border-b border-slate-200/80 py-4">
                <dt className="text-sm font-semibold text-[#377CF3]">{labels.handicap}</dt>
                <dd className="mt-2">{infos.accessibiliteHandicap}</dd>
              </div>
            </dl>
            <p className="mt-6 text-center text-xs text-slate-500">
              Programme mis à jour le {infos.dateMaj} — Référence {infos.programmeRef}
            </p>
            <p className="mt-4 text-center text-xs leading-relaxed text-slate-600">
              Avant votre inscription : consultez le{' '}
              <Link href={LINKS.livretAccueilStagiaire} className="font-medium text-[#377CF3] hover:underline">
                livret d&apos;accueil
              </Link>
              , le{' '}
              <Link href={LINKS.reglementInterieur} className="font-medium text-[#377CF3] hover:underline">
                règlement intérieur
              </Link>
              , nos{' '}
              <Link href={LINKS.indicateursResultats} className="font-medium text-[#377CF3] hover:underline">
                indicateurs de résultats
              </Link>{' '}
              et notre{' '}
              <Link href={LINKS.reclamations} className="font-medium text-[#377CF3] hover:underline">
                procédure de réclamation
              </Link>
              .
            </p>
          </TrainingFicheVolet>
        </div>

        <TrainingPracticalInfo programmeRef={ref} publicCible={formation.public} showInfosPratiques={false} />
      </TrainingPageLayout>

      <TrainingContinueSection programmeRef={ref as FormationCatalogueCode} />

      {maillageBlocks.map((block) => (
        <PageMaillageSection key={block.id} {...block} tone="white" className="!px-0" />
      ))}
    </div>
  );
}
