import Image from 'next/image';
import { SITE_FORMATION_MODALITE_ENCART } from '@/lib/site-config';
import {
  Clock,
  Coins,
  FileText,
  HardHat,
  Layers,
  MapPin,
  Shield,
  Target,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { TrainingFormationBreadcrumb } from '@/components/formations/training/TrainingFormationBreadcrumb';
import { TrustLogosBand } from '@/components/landing/TrustLogosBand';
import { TrainingFormationHeroActions } from '@/components/formations/training/TrainingFormationHeroActions';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import { PublicHeroTitle } from '@/components/layout/PublicHeroTitle';
import {
  PUBLIC_HERO_ACTIONS,
  PUBLIC_HERO_COPY,
  PUBLIC_HERO_EYEBROW,
  PUBLIC_HERO_GRID,
  PUBLIC_HERO_IMAGE,
  PUBLIC_HERO_IMAGE_FRAME,
  PUBLIC_HERO_INNER,
  PUBLIC_HERO_LEAD,
  PUBLIC_HERO_MEDIA,
} from '@/lib/public-hero-frame';
import { FormationFormateursBtpEncart } from '@/components/formations/FormationFormateursBtpEncart';
import { FormationVosLivrablesSection } from '@/components/formations/training/FormationVosLivrablesSection';
import { CtaVisio } from '@/components/CtaVisio';
import { CtaDevis } from '@/components/CtaDevis';
import { trainingDevisHref } from '@/lib/training-page-helpers';
import { OFC_CTA_SECONDARY } from '@/lib/ofc-interaction-classes';
import Link from 'next/link';
import type { CatalogueProgramModule } from '@/lib/catalogue-formation-page-content';
import type { FormationCatalogueCode } from '@/lib/formation-catalogue-visibility';
import { getFormationMaquetteAssets } from '@/lib/formation-maquette-assets';
import { getFormationMaquetteMarketingSlice } from '@/lib/formation-maquette-marketing-config';
import {
  formationHeroBadgeNiveau,
  formationNiveauOfficielLabel,
} from '@/lib/formation-niveaux-officiels';
import { FORMATION_SECTION_PROGRAMME } from '@/lib/formation-pedagogy-sections';
import {
  buildProgrammeModuleCards,
  livrablesFormationDepuisModules,
} from '@/lib/formation-program-module-display';
import { formatNumberFr } from '@/lib/format-number-fr';
import { libelleTarifParticipantCatalogue } from '@/lib/tarifs-catalogue-participant';
import { TRAINING_ANCHOR } from '@/lib/training-fiche-nav';
import { getFormationByCode } from '@/data/formations';
import type { ReactNode } from 'react';

type Props = {
  programmeRef: FormationCatalogueCode;
  h1Id: string;
  /** Titre affiché en H1 — conserver l’identité SEO de chaque fiche. */
  heroH1: string;
  formationTitle: string;
  effectifMin: number;
  effectifMax: number;
  pdfHref?: string;
  programModules: readonly CatalogueProgramModule[];
  programmeHeading?: string;
  /** Remplace la grille tarif / effectif par défaut (ex. agents IA). */
  indicatorItems?: readonly { icon: LucideIcon; sub: string }[];
  /** Limite les puces affichées par carte programme (fiches allégées). */
  programmeMaxBullets?: number;
  /** @deprecated Plus affiché (règle supprimer-en-bref). */
  enBref?: string;
  ctaMode?: 'visio-programme' | 'programme-devis' | 'devis-programme' | 'devis-visio';
  /** Inséré avant le bloc programme (ex. cas métier automatisation IA). */
  slotBeforeProgramme?: ReactNode;
  /** Accroche sous le sous-titre (fiches qui le demandent). */
  heroAccroche?: string;
  /** Faits hero supplémentaires, sous les CTA. */
  heroFacts?: readonly string[];
  /** Lien textuel sous les CTA, ex. ancre programme. */
  heroTextLink?: { href: string; label: string };
  /** Second lien textuel (ex. ancre vers les démos d’application). */
  heroAppLink?: { href: string; label: string };
  /** Libellé bouton PDF. */
  programmeCtaLabel?: string;
  /**
   * Masque bénéfices, format, programme, pédagogie et CTA final marketing.
   * La fiche fournit alors ses propres sections (défaut : false).
   */
  hideMarketingSections?: boolean;
  /**
   * Fiche courte : H1 + une phrase + devis / visio.
   * Masque la ligne durée-prix du hero (reprise dans le bandeau).
   */
  compactHero?: boolean;
};

const DEFAULT_PEDAGOGY_ICONS = [HardHat, FileText, Layers, Shield, Target] as const;

/**
 * Sections marketing communes — modèle graphique IA appels d’offres (hero → CTA final + barre mobile).
 */
export function TrainingMaquetteMarketing({
  programmeRef,
  h1Id,
  heroH1,
  formationTitle,
  effectifMin,
  effectifMax,
  pdfHref,
  programModules,
  programmeHeading,
  indicatorItems,
  programmeMaxBullets,
  enBref,
  ctaMode = 'visio-programme',
  slotBeforeProgramme,
  heroAccroche,
  heroFacts,
  heroTextLink,
  heroAppLink,
  programmeCtaLabel,
  hideMarketingSections = false,
  compactHero = false,
}: Props) {
  const slice = getFormationMaquetteMarketingSlice(programmeRef);
  const assets = getFormationMaquetteAssets(programmeRef);
  const formation = getFormationByCode(programmeRef)!;
  const tarifHt = formation.tarifParticipantHt ?? 0;
  const tarifLabel = libelleTarifParticipantCatalogue(tarifHt);
  const is14h = formation.duree.includes('14');
  const heroBadge = formationHeroBadgeNiveau(formation.niveau);
  const levelKeyFact = formationNiveauOfficielLabel(formation.niveau);

  const programCards = buildProgrammeModuleCards(
    programModules,
    slice.programmeFixedLabels,
    programmeMaxBullets,
  );
  const vosLivrables = livrablesFormationDepuisModules(programModules);
  const formationPath = `/formations/${formation.slug}`;

  const programmeTitle = programmeHeading ?? FORMATION_SECTION_PROGRAMME;
  const pedagogyLabels = slice.pedagogyLabels ?? [
    'Cas pratiques BTP',
    'Documents métier',
    'Modèles réutilisables',
    'Validation humaine des propositions IA',
    'Méthodes terrain',
  ];

  const tarifKeyFact = `${formatNumberFr(tarifHt)} € HT / participant`;
  const durationKeyFact = formation.duree;

  const defaultIndicators = [
    { icon: Layers, sub: levelKeyFact },
    { icon: Clock, sub: durationKeyFact },
    { icon: Coins, sub: tarifKeyFact },
    { icon: MapPin, sub: SITE_FORMATION_MODALITE_ENCART },
    { icon: Users, sub: `${effectifMin} à ${effectifMax} participants` },
  ] as const;
  const indicators = indicatorItems ?? defaultIndicators;

  const footnote7h = `Durée totale : ${formation.duree} — ${tarifLabel} (identique intra et session collective).`;
  const footnoteResolved = is14h
    ? `${slice.programmeFootnote14h ?? 'Durée totale : 14 h'} — ${tarifLabel} (identique intra et session collective).`
    : formation.duree.includes('7')
      ? footnote7h
      : `${slice.programmeFootnote4h ?? 'Durée totale : 4 h'} — ${tarifLabel} (identique intra et session collective).`;

  return (
    <div className={`formation-maquette formation-${programmeRef.toLowerCase()}-maquette overflow-x-hidden bg-white`}>
      <PublicHeroFrame labelledBy={h1Id}>
        <div className={PUBLIC_HERO_INNER}>
          <TrainingFormationBreadcrumb
            formationTitle={formationTitle}
            formationPath={formationPath}
            jsonLdId={`schema-breadcrumb-${programmeRef.toLowerCase()}`}
          />

        <div className={`${PUBLIC_HERO_GRID} mt-6`}>
          <div className={PUBLIC_HERO_COPY}>
            <p className={PUBLIC_HERO_EYEBROW}>{heroBadge}</p>
            <PublicHeroTitle id={h1Id} title={heroH1} />
            <p className={`${PUBLIC_HERO_LEAD} text-balance`}>{slice.heroLead}</p>
            {compactHero ? null : ctaMode === 'devis-programme' ? (
              <p className="mt-3 text-sm font-semibold text-slate-800">
                {durationKeyFact} · {tarifKeyFact}
                <span className="mt-1 block font-medium text-slate-600">
                  En présentiel · {effectifMin} à {effectifMax} participants
                </span>
              </p>
            ) : (
              <p className="mt-3 max-w-lg text-base leading-relaxed text-[#475569]">{slice.heroDescription}</p>
            )}
            {heroAccroche ? (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#334155]">{heroAccroche}</p>
            ) : null}
            <TrainingFormationHeroActions
              formationTitle={formationTitle}
              pdfHref={pdfHref}
              ctaSrc={`${slice.ctaSrcPrefix}-hero`}
              ctaMode={ctaMode}
              programmeCtaLabel={programmeCtaLabel}
              className={PUBLIC_HERO_ACTIONS}
            />
            {heroTextLink || heroAppLink ? (
              <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                {heroTextLink ? (
                  <a href={heroTextLink.href} className="font-medium text-[#377CF3] underline-offset-2 hover:underline">
                    {heroTextLink.label}
                  </a>
                ) : null}
                {heroAppLink ? (
                  <a href={heroAppLink.href} className="font-medium text-[#377CF3] underline-offset-2 hover:underline">
                    {heroAppLink.label}
                  </a>
                ) : null}
              </p>
            ) : null}
            {heroFacts && heroFacts.length > 0 ? (
              <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium text-slate-800">
                {heroFacts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            ) : null}
            {slice.heroRepartezAvec ? (
              <p className="mt-5 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-4 text-sm leading-relaxed text-slate-700 md:text-base">
                <span className="font-semibold text-[#101936]">Vous repartez avec — </span>
                {slice.heroRepartezAvec}
              </p>
            ) : null}
          </div>

          <div className={PUBLIC_HERO_MEDIA}>
            <figure className={`${PUBLIC_HERO_IMAGE_FRAME} aspect-video w-full`}>
              <Image
                src={assets.hero.src}
                alt={assets.hero.alt}
                fill
                className={PUBLIC_HERO_IMAGE}
                sizes="(max-width: 1024px) 90vw, 480px"
                priority
              />
            </figure>
          </div>
        </div>
        </div>
      </PublicHeroFrame>

      <TrustLogosBand />

      {compactHero ? null : (
      <div className="mx-auto max-w-[80rem] space-y-14 ofc-px sm:space-y-16">
        <section aria-labelledby={`${programmeRef}-indicateurs-title`} className="-mt-4 scroll-mt-24 pt-2 sm:pt-4">
          <h2 id={`${programmeRef}-indicateurs-title`} className="sr-only">
            Informations clés de la formation
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
            {indicators.map((item) => (
              <div
                key={item.sub}
                className="flex flex-col gap-2 rounded-2xl border border-[#BFDBFE] bg-[#F8FAFC] p-4 shadow-sm transition-shadow hover:shadow-md"
              >
                <item.icon className="h-5 w-5 text-[#377CF3]" aria-hidden />
                <p className="text-sm font-semibold leading-snug text-[#101936]">{item.sub}</p>
              </div>
            ))}
          </div>
          <FormationFormateursBtpEncart className="mt-6" />
        </section>

        <FormationVosLivrablesSection
          items={vosLivrables}
          titleId={`${programmeRef}-vos-livrables-title`}
        />

        {hideMarketingSections ? null : (
        <>
        <section aria-labelledby={`${programmeRef}-benefices-title`}>
          <h2 id={`${programmeRef}-benefices-title`} className="ofc-type-h2 text-center text-[#101936] md:text-left">
            {slice.benefitsTitle}
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {slice.benefits.map((card) => (
              <div
                key={card.titre}
                className="rounded-2xl border border-slate-200 border-b-[3px] border-b-[#377CF3] bg-[#F8FAFC] p-6 shadow-sm ring-1 ring-slate-50"
              >
                <span className="inline-flex rounded-xl bg-[#EFF6FF] p-2.5">
                  <card.icon className="h-6 w-6 text-[#377CF3]" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#101936]">{card.titre}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.texte}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          aria-labelledby={`${programmeRef}-format-court-title`}
          className="flex flex-col gap-5 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-6 md:flex-row md:items-center md:justify-between md:gap-8"
        >
          <div className="flex min-w-0 gap-4 md:max-w-[58%]">
            <Layers className="mt-0.5 h-8 w-8 shrink-0 text-[#1D4ED8]" aria-hidden />
            <div>
              <h2
                id={`${programmeRef}-format-court-title`}
                className="font-display text-lg font-semibold text-[#101936]"
              >
                {slice.formatTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{slice.formatDescription}</p>
            </div>
          </div>
          <TrainingFormationHeroActions
            formationTitle={formationTitle}
            pdfHref={pdfHref}
            variant="programme-only"
            className="shrink-0"
          />
        </section>

        {slotBeforeProgramme}

        {programCards.length > 0 ? (
          <section
            id={TRAINING_ANCHOR.programme}
            className="scroll-mt-24"
            aria-labelledby={`${programmeRef}-programme-title`}
          >
            <h2 id={`${programmeRef}-programme-title`} className="ofc-type-h2 text-[#101936]">
              {programmeTitle}
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {programCards.map((card) => {
                const cardTitleId = `${programmeRef}-programme-${card.numero}`;
                return (
                  <article
                    key={card.numero}
                    className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm ring-1 ring-slate-50"
                    aria-labelledby={cardTitleId}
                  >
                    <div className="flex items-center gap-2">
                      <FileText className="h-5 w-5 shrink-0 text-[#377CF3]" aria-hidden />
                      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#377CF3]">
                        {card.label ? `${card.label}${card.dureeLabel ? ' — ' : ''}` : ''}
                        {card.dureeLabel || (!card.label ? `Séquence ${card.numero}` : '')}
                      </p>
                    </div>
                    <h3
                      id={cardTitleId}
                      className="mt-3 font-display text-base font-semibold leading-snug text-[#101936]"
                    >
                      {card.titre}
                    </h3>
                    {card.competence ? (
                      <p className="mt-2 text-sm font-medium text-[#1D4ED8]">{card.competence}</p>
                    ) : null}
                    {card.sections && card.sections.length > 0 ? (
                      <div className="mt-3 space-y-3">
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
                      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-600">
                        {card.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    ) : null}
                    {card.practice ? (
                      <p className="mt-3 rounded-lg border border-slate-100 bg-[#F8FAFC] p-3 text-sm text-slate-600">
                        <span className="font-medium text-[#101936]">Mise en pratique : </span>
                        {card.practice}
                      </p>
                    ) : null}
                    {card.livrable ? (
                      <p className="mt-3 rounded-lg border border-[#BFDBFE]/60 bg-[#EFF6FF] p-3 text-sm text-slate-700">
                        <span className="font-medium text-[#101936]">Livrable : </span>
                        {card.livrable}
                      </p>
                    ) : null}
                  </article>
                );
              })}
            </div>
            <p className="mt-4 text-sm text-slate-500">
              {footnoteResolved}
              {programmeMaxBullets != null && pdfHref
                ? ' Objectifs détaillés et critères pédagogiques : téléchargez le programme PDF.'
                : ''}
            </p>
          </section>
        ) : null}

        <section aria-labelledby={`${programmeRef}-pedagogie-title`} className="relative overflow-hidden rounded-2xl">
          <div className="absolute inset-0" aria-hidden>
            <Image
              src={assets.pedagogyBg}
              alt=""
              fill
              className="object-cover object-center"
              sizes="100vw"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#0B1F4F]/95 via-[#0B1F4F]/90 to-[#377CF3]/40" />
          </div>
          <div className="relative px-6 py-10 text-white md:px-10 md:py-12">
            <h2 id={`${programmeRef}-pedagogie-title`} className="ofc-type-h2 text-white">
              Une pédagogie ancrée dans la réalité du BTP
            </h2>
            <ul className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-stretch lg:flex-nowrap lg:divide-x lg:divide-white/25">
              {pedagogyLabels.map((label, index) => {
                const Icon = DEFAULT_PEDAGOGY_ICONS[index % DEFAULT_PEDAGOGY_ICONS.length];
                return (
                  <li
                    key={label}
                    className="flex flex-1 flex-col items-center gap-2 px-0 text-center sm:min-w-[9rem] lg:px-4"
                  >
                    <Icon className="h-7 w-7 text-white" aria-hidden />
                    <span className="text-sm font-semibold leading-snug text-white">{label}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section
          aria-labelledby={`${programmeRef}-cta-final-title`}
          className="rounded-2xl border border-slate-200 bg-[#F8FAFC] px-6 py-10 text-center md:px-10"
        >
          <h2
            id={`${programmeRef}-cta-final-title`}
            className="font-display text-2xl font-bold text-balance text-[#101936]"
          >
            {slice.finalCtaTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 md:text-base">{slice.finalCtaDescription}</p>
          <TrainingFormationHeroActions
            formationTitle={formationTitle}
            pdfHref={pdfHref}
            ctaSrc={`${slice.ctaSrcPrefix}-final`}
            ctaMode={ctaMode}
            className="mt-8 justify-center sm:justify-center"
          />
        </section>
        </>
        )}
      </div>
      )}

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-3 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-[80rem] gap-2">
          {ctaMode === 'devis-programme' || ctaMode === 'devis-visio' ? (
            <>
              <CtaDevis
                href={trainingDevisHref(formationTitle)}
                className="inline-flex min-h-11 flex-1 items-center justify-center px-3 py-2 text-sm"
              />
              {pdfHref ? (
                <a
                  href={pdfHref}
                  download
                  className={`${OFC_CTA_SECONDARY} inline-flex min-h-11 flex-1 items-center justify-center px-3 py-2 text-sm`}
                >
                  Programme
                </a>
              ) : null}
            </>
          ) : ctaMode === 'programme-devis' ? (
            <>
              {pdfHref ? (
                <a
                  href={pdfHref}
                  download
                  className={`${OFC_CTA_SECONDARY} inline-flex min-h-11 flex-1 items-center justify-center px-3 py-2 text-sm`}
                >
                  Programme
                </a>
              ) : (
                <Link
                  href={trainingDevisHref(formationTitle)}
                  className={`${OFC_CTA_SECONDARY} inline-flex min-h-11 flex-1 items-center justify-center px-3 py-2 text-sm`}
                >
                  Programme
                </Link>
              )}
              <CtaDevis
                href={trainingDevisHref(formationTitle)}
                className="inline-flex min-h-11 flex-1 items-center justify-center px-3 py-2 text-sm"
              />
            </>
          ) : (
            <>
              <CtaVisio
                src={`${slice.ctaSrcPrefix}-sticky`}
                variant="primary"
                className="inline-flex min-h-11 flex-1 items-center justify-center px-3 py-2 text-sm"
              />
              {pdfHref ? (
                <a
                  href={pdfHref}
                  download
                  className={`${OFC_CTA_SECONDARY} inline-flex min-h-11 flex-1 items-center justify-center px-3 py-2 text-sm`}
                >
                  Programme
                </a>
              ) : (
                <Link
                  href={`#${TRAINING_ANCHOR.programme}`}
                  className={`${OFC_CTA_SECONDARY} inline-flex min-h-11 flex-1 items-center justify-center px-3 py-2 text-sm`}
                >
                  Programme
                </Link>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
