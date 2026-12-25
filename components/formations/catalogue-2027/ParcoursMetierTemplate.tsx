import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Layers } from 'lucide-react';
import { getModuleByCode, getThematiquesForParcoursMetier, type ParcoursComputed } from '@/data/catalogue-2027';
import type { ParcoursMetierTemplateContent } from '@/lib/catalogue-2027/parcours-metier-template-content';
import { PARCOURS_METIER_PEDAGOGIE_BACKGROUND } from '@/lib/catalogue-2027/parcours-metier-template-content';
import { PARCOURS_MODALITE_GEO, PARCOURS_MODULARITE_DETAIL } from '@/lib/catalogue-2027/parcours-commercial-copy';
import { LINKS } from '@/lib/internal-links';
import { OFC_CTA_PRIMARY, OFC_CTA_SECONDARY } from '@/lib/ofc-interaction-classes';
import { FormateurCard } from '@/components/formateurs/FormateurCard';
import { getFormateursForMetier } from '@/lib/formateurs';
import { PARCOURS_MODULES_SECTION_ID } from '@/lib/catalogue-2027/parcours-contact-copy';
import { ParcoursIndicateursCles } from './ParcoursIndicateursCles';
import { ParcoursMentionsOptionnelles } from './ParcoursMentionsOptionnelles';
import { ParcoursModuleCard } from './ParcoursModuleCard';
import { ParcoursModulesSelectionBar } from './ParcoursModulesSelectionBar';
import { ParcoursMetierContactSection } from './ParcoursMetierContactSection';
import { ParcoursMetierHeroCtas } from './ParcoursMetierHeroCtas';
import { ParcoursMetierPrimaryCtas } from './ParcoursMetierPrimaryCtas';
import { ParcoursMetierDevisBandCta } from './ParcoursMetierDevisBandCta';
import { ParcoursMetierStickyCta } from './ParcoursMetierStickyCta';
import { ParcoursScrollLink } from './ParcoursScrollLink';
import { ParcoursEncadrerIaBlock } from '@/components/formations/ParcoursEncadrerIaBlock';
import { PageMaillageSection } from '@/components/maillage/PageMaillageSection';
import { buildParcoursPageMaillageBlocks } from '@/lib/page-maillage-blocks';
import { FinancementOpcoEtenduCourtBlock } from '@/components/financement/FinancementOpcoEtenduCourtBlock';
import { parcoursIdShowsFinancementOpcoEtendu } from '@/lib/financement-opco-etendu-config';
import { ParcoursMetierFaqSection } from './ParcoursMetierFaqSection';
import { ParcoursSectionGeoLead } from './ParcoursSectionGeoLead';
import { getParcoursGeoIntro } from '@/lib/catalogue-2027/parcours-geo-intros';
import { parcoursMetierPageH1 } from '@/lib/catalogue-2027/parcours-seo-metadata';
import { ParcoursInfosPratiquesSection } from './ParcoursInfosPratiquesSection';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import {
  PUBLIC_HERO_COPY,
  PUBLIC_HERO_EYEBROW,
  PUBLIC_HERO_GRID,
  PUBLIC_HERO_H1,
  PUBLIC_HERO_IMAGE,
  PUBLIC_HERO_IMAGE_FRAME,
  PUBLIC_HERO_INNER,
  PUBLIC_HERO_LEAD,
  PUBLIC_HERO_MEDIA,
} from '@/lib/public-hero-frame';
import {
  moduleEstRetirableApresPositionnement,
  libellePrixModuleInter,
} from '@/lib/catalogue-2027/parcours-affichage';
import { PARCOURS_DISPONIBILITE_LIBELLE } from '@/lib/catalogue-2027/parcours-commercial-copy';
import {
  ParcoursMaitreOeuvreApresModulesSections,
  ParcoursMaitreOeuvreEnBref,
  ParcoursMaitreOeuvreHeroExtras,
  ParcoursMaitreOeuvreIndicateurs,
  ParcoursMaitreOeuvreIntroSections,
} from './ParcoursMaitreOeuvreEnrichissement';
import { PARCOURS_MOE_HERO_EYEBROW, PARCOURS_MOE_HERO_LEAD } from '@/lib/catalogue-2027/parcours-maitre-oeuvre-landing';

type Props = {
  parcours: ParcoursComputed;
  content: ParcoursMetierTemplateContent;
};

export function ParcoursMetierTemplate({ parcours: p, content }: Props) {
  const formateurs = getFormateursForMetier(p.metierId);
  const thematiquesChantier = getThematiquesForParcoursMetier(p.metierId);
  const maillageBlocks = buildParcoursPageMaillageBlocks(p);
  const isMoe = p.id === 'maitre-oeuvre';

  const heroTitleId = `parcours-hero-title-${p.id}`;
  return (
    <div className="overflow-x-hidden bg-white pb-24 lg:pb-20">
      {/* 01–02 Hero + fil d'Ariane */}
      <PublicHeroFrame labelledBy={heroTitleId}>
        <div className={`${PUBLIC_HERO_INNER} !pb-0`}>
          <nav className="text-sm text-slate-600" aria-label="Fil d'Ariane">
            <ol className="flex flex-wrap items-center gap-x-1 gap-y-1">
              <li>
                <Link href="/" className="underline decoration-slate-300 underline-offset-2 hover:text-[#377CF3]">
                  Accueil
                </Link>
              </li>
              <li className="text-slate-400" aria-hidden>
                /
              </li>
              <li>
                <Link
                  href={LINKS.formations}
                  className="underline decoration-slate-300 underline-offset-2 hover:text-[#377CF3]"
                >
                  Formations
                </Link>
              </li>
              <li className="text-slate-400" aria-hidden>
                /
              </li>
              <li>
                <Link
                  href={LINKS.parcoursMetiers}
                  className="underline decoration-slate-300 underline-offset-2 hover:text-[#377CF3]"
                >
                  Parcours métiers
                </Link>
              </li>
              <li className="text-slate-400" aria-hidden>
                /
              </li>
              <li className="font-medium text-[#101936]" aria-current="page">
                {p.titre}
              </li>
            </ol>
          </nav>
        </div>

        <div className={`${PUBLIC_HERO_INNER} ${PUBLIC_HERO_GRID}`}>
          <div className={PUBLIC_HERO_COPY}>
            <p className={PUBLIC_HERO_EYEBROW}>
              {isMoe ? PARCOURS_MOE_HERO_EYEBROW : `Parcours métier · ${PARCOURS_DISPONIBILITE_LIBELLE}`}
            </p>
            <h1 id={heroTitleId} className={PUBLIC_HERO_H1}>
              <PublicHeroTitleText title={parcoursMetierPageH1(p.id)} />
            </h1>
            <p className={PUBLIC_HERO_LEAD}>
              {isMoe ? PARCOURS_MOE_HERO_LEAD : p.benefice}
            </p>
            {!isMoe ? (
              <>
                <p className="mt-3 text-base text-slate-600">{content.heroDescription}</p>
                <p className="mt-3 text-sm text-slate-600">
                  <span className="font-medium text-[#101936]">Public :</span> {p.publicCible}
                </p>
              </>
            ) : null}
            {isMoe ? <ParcoursMaitreOeuvreHeroExtras parcours={p} /> : <ParcoursMetierHeroCtas />}
          </div>

          <figure className={PUBLIC_HERO_MEDIA}>
            <div className={PUBLIC_HERO_IMAGE_FRAME}>
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={content.heroImage.src}
                  alt={content.heroImage.alt}
                  fill
                  className={PUBLIC_HERO_IMAGE}
                  sizes="(max-width: 1024px) 90vw, 480px"
                  priority
                />
              </div>
              {content.heroFigcaption ? (
                <figcaption className="border-t border-slate-100 bg-white px-3 py-2 text-center text-xs text-slate-500">
                  {content.heroFigcaption}
                </figcaption>
              ) : null}
            </div>
          </figure>
        </div>
      </PublicHeroFrame>

      <div className="mx-auto max-w-[80rem] space-y-14 ofc-px sm:space-y-16">
        {isMoe ? <ParcoursMaitreOeuvreEnBref parcours={p} /> : null}

        {/* 03 Informations clés */}
        <section aria-labelledby={`parcours-indicateurs-${p.id}`} className="-mt-4 scroll-mt-24 pt-2 sm:pt-4">
          <h2 id={`parcours-indicateurs-${p.id}`} className="sr-only">
            Informations clés du parcours
          </h2>
          {isMoe ? <ParcoursMaitreOeuvreIndicateurs parcours={p} /> : <ParcoursIndicateursCles parcours={p} />}
        </section>

        {isMoe ? (
          <ParcoursMaitreOeuvreIntroSections />
        ) : (
          <section aria-labelledby={`parcours-apprendre-${p.id}`}>
            <h2 id={`parcours-apprendre-${p.id}`} className="ofc-type-h2 text-center text-[#101936] md:text-left">
              Ce que vous apprendrez
            </h2>
            <ParcoursSectionGeoLead>{getParcoursGeoIntro(p.id, 'apprendre')}</ParcoursSectionGeoLead>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {content.apprentissageCards.map((card) => (
                <div
                  key={card.titre}
                  className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-sm ring-1 ring-slate-50 transition-[box-shadow,transform] hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span className="inline-flex rounded-xl bg-[#EFF6FF] p-2.5">
                    <card.icon className="h-6 w-6 text-[#377CF3]" aria-hidden />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-[#101936]">{card.titre}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.texte}</p>
                </div>
              ))}
            </div>
            <h3 className="ofc-type-h3 mt-10 text-[#101936]">Compétences visées</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600">
              {p.competencesVisees.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </section>
        )}

        {/* 05 Parcours complet ou modules à la carte */}
        <section
          aria-labelledby={`parcours-modularite-${p.id}`}
          className="flex flex-col gap-5 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-6 md:flex-row md:items-center md:justify-between md:gap-8"
        >
          <div className="flex min-w-0 gap-4 md:max-w-[58%]">
            <Layers className="mt-0.5 h-8 w-8 shrink-0 text-[#1D4ED8]" aria-hidden />
            <div>
              <h2 id={`parcours-modularite-${p.id}`} className="font-display text-lg font-semibold text-[#101936]">
                Parcours complet ou modules à la carte
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{PARCOURS_MODULARITE_DETAIL}</p>
            </div>
          </div>
          <ParcoursScrollLink
            anchorId={PARCOURS_MODULES_SECTION_ID}
            className={`${OFC_CTA_PRIMARY} inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start px-6 py-3 md:self-center`}
          >
            Choisir mes modules
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
          </ParcoursScrollLink>
        </section>

        {/* 06 Programme du parcours */}
        <section
          id={PARCOURS_MODULES_SECTION_ID}
          className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.75rem)]"
          aria-labelledby={`parcours-programme-${p.id}`}
        >
          <h2 id={`parcours-programme-${p.id}`} className="ofc-type-h2 text-[#101936]">
            {isMoe
              ? 'Trois formations pour maîtriser, automatiser et développer'
              : `Programme du parcours — ${p.moduleCount} modules`}
          </h2>
          <ParcoursSectionGeoLead>{getParcoursGeoIntro(p.id, 'programme', p)}</ParcoursSectionGeoLead>
          <div className="mt-6">
            <ParcoursModulesSelectionBar />
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {p.etapes.map((etape, index) => {
              const mod = getModuleByCode(etape.moduleCode);
              const moduleTitleId = `parcours-module-${p.id}-${etape.moduleCode}-${index}`;
              const accordionId = `parcours-module-accordion-${p.id}-${etape.moduleCode}-${index}`;
              const numero = String(index + 1).padStart(2, '0');
              const illustration = content.moduleIllustrations?.[etape.moduleCode];

              if (!mod) {
                return (
                  <article
                    key={`${etape.moduleCode}-${index}`}
                    className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600"
                  >
                    <p className="font-semibold text-[#377CF3]">{etape.competence}</p>
                    <p className="mt-2">Module en cours d’intégration au catalogue.</p>
                  </article>
                );
              }

              return (
                <ParcoursModuleCard
                  key={`${etape.moduleCode}-${index}`}
                  mod={mod}
                  etape={etape}
                  numero={numero}
                  titleId={moduleTitleId}
                  accordionId={accordionId}
                  ficheHref={mod.href}
                  illustration={illustration}
                  retraitPossibleApresPositionnement={moduleEstRetirableApresPositionnement(
                    p,
                    mod.code,
                  )}
                />
              );
            })}
          </div>
          {p.initiationComplementaire
            ? (() => {
                const optCode = p.initiationComplementaire.moduleAjoute;
                const optMod = getModuleByCode(optCode);
                if (!optMod) return null;
                return (
                  <div className="mt-8 rounded-2xl border border-dashed border-amber-200 bg-amber-50/50 p-5">
                    <p className="text-sm font-semibold text-amber-950">Module optionnel (hors parcours de base)</p>
                    <p className="mt-2 text-sm text-amber-950/90">{p.initiationComplementaire.label}</p>
                    <p className="mt-3 text-sm text-slate-700">
                      <span className="font-semibold text-[#377CF3]">{optMod.code}</span>
                      {' — '}
                      {optMod.titre}
                      {' · '}
                      {libellePrixModuleInter(optMod)}
                      {' · '}
                      non inclus dans le tarif parcours affiché en tête de fiche.
                    </p>
                  </div>
                );
              })()
            : null}
        </section>

        {isMoe ? <ParcoursMaitreOeuvreApresModulesSections parcours={p} /> : null}

        {/* 07 Méthodes pédagogiques et livrables */}
        <section aria-labelledby={`parcours-pedagogie-${p.id}`} className="relative overflow-hidden rounded-2xl">
          <div className="absolute inset-0" aria-hidden>
            <Image
              src={PARCOURS_METIER_PEDAGOGIE_BACKGROUND}
              alt=""
              fill
              className="object-cover object-center"
              sizes="100vw"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-[#0B1F4F]/92" />
          </div>
          <div className="relative px-6 py-10 text-white md:px-10 md:py-12">
            <h2 id={`parcours-pedagogie-${p.id}`} className="ofc-type-h2 text-white">
              Méthodes pédagogiques et livrables
            </h2>
            <p className="mt-3 max-w-3xl text-sm text-white/90">
              {PARCOURS_MODALITE_GEO}. Exercices sur cas professionnels BTP et livrables réutilisables. Évaluation des acquis
              intégrée à la durée annoncée. Formations non certifiantes.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {content.pedagogyCards.map((item) => (
                <div key={item.titre} className="rounded-xl border border-white/15 bg-white/5 p-4">
                  <item.icon className="h-7 w-7 text-white" aria-hidden />
                  <h3 className="mt-3 font-display text-base font-semibold text-white">{item.titre}</h3>
                  <p className="mt-2 text-sm text-white/85">{item.texte}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 08 Prérequis et modalités */}
        <section aria-labelledby={`parcours-prerequis-${p.id}`}>
          <h2 id={`parcours-prerequis-${p.id}`} className="ofc-type-h2 text-[#101936]">
            {isMoe ? 'Prérequis, méthodes pédagogiques et évaluation' : 'Prérequis et modalités'}
          </h2>
          <ParcoursSectionGeoLead>{getParcoursGeoIntro(p.id, 'prerequis')}</ParcoursSectionGeoLead>
          <p className="mt-3 text-slate-600">{p.prerequis}</p>
          <p className="mt-2 text-sm text-slate-600">
            Un positionnement permet d’ajuster le parcours. L’évaluation des acquis est intégrée à la durée annoncée.
          </p>
          <ParcoursMentionsOptionnelles
            parcours={p}
            className="mt-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
          />

          {thematiquesChantier.length > 0 ? (
            <div className="mt-8">
              <h3 className="font-display text-lg font-semibold text-[#101936]">Organisation et prévention avec l’IA</h3>
              <p className="mt-2 text-sm text-slate-600">
                Ce parcours intègre les sujets des sous-domaines IA chantier du catalogue (modules existants — durées et
                tarifs au module).
              </p>
              <ul className="mt-4 space-y-4">
                {thematiquesChantier.map((t) => (
                  <li
                    key={t.id}
                    className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 text-sm text-slate-600"
                  >
                    <Link
                      href={`${LINKS.formations}#${t.slug}`}
                      className="font-semibold text-[#377CF3] underline"
                    >
                      {t.titre}
                    </Link>
                    <ul className="mt-2 list-disc space-y-1 pl-5">
                      {(t.integrationParcours[p.metierId] ?? []).map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="mt-8">
            <ParcoursEncadrerIaBlock />
          </div>
        </section>

        {/* 09 Formateurs */}
        {formateurs.length > 0 ? (
          <section className="scroll-mt-28" aria-labelledby={`parcours-formateurs-${p.id}`}>
            <h2 id={`parcours-formateurs-${p.id}`} className="ofc-type-h2 text-[#101936]">
              Les formateurs du parcours
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 md:text-base">
              Intervenants associés aux domaines du parcours.
            </p>
            <ul className="mt-8 grid list-none gap-6 lg:grid-cols-2">
              {formateurs.map((f, index) => (
                <li key={f.id} className="min-w-0">
                  <div className="h-full rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5">
                    <FormateurCard
                      formateur={f}
                      showFormations={false}
                      variant="catalogue-hub"
                      portraitPriority={index === 0}
                    />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm">
              <Link href={LINKS.formateurs} className="font-semibold text-[#377CF3] underline underline-offset-2">
                Voir tous les formateurs
              </Link>
            </p>
          </section>
        ) : null}

        {/* 10 Financement et adaptation */}
        <section aria-labelledby={`parcours-financement-${p.id}`}>
          <h2 id={`parcours-financement-${p.id}`} className="ofc-type-h2 text-[#101936]">
            {isMoe ? 'Durée, tarifs et financement' : 'Financement et adaptation'}
          </h2>
          <ParcoursSectionGeoLead>{getParcoursGeoIntro(p.id, 'financement')}</ParcoursSectionGeoLead>
          <p className="mt-3 text-slate-600">
            Le parcours peut être adapté en intra : ordre des modules, documents d’entreprise, effectif et calendrier.
            {' Tarif intra : identique au tarif session collective (grille catalogue HT / participant).'}{' '}
            Prise en charge OPCO selon éligibilité.
          </p>
          <ParcoursMetierPrimaryCtas variant="band" className="mt-6" />
          {parcoursIdShowsFinancementOpcoEtendu(p.id) ? (
            <FinancementOpcoEtenduCourtBlock className="mt-8" />
          ) : null}
        </section>

        <ParcoursInfosPratiquesSection parcours={p} />

        {/* 11 FAQ */}
        <ParcoursMetierFaqSection parcours={p} />

        {/* 12 Devis + formulaire */}
        <section
          aria-labelledby={`parcours-devis-${p.id}`}
          className="rounded-2xl border border-slate-200 bg-[#F8FAFC] px-6 py-10 text-center md:px-10"
        >
          <h2 id={`parcours-devis-${p.id}`} className="ofc-type-h2 text-balance text-[#101936]">
            {isMoe ? 'Construisez votre parcours de formation IA' : 'Programme ou devis'}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 md:text-base">
            Recevez le programme détaillé ou demandez un devis : la sélection de modules sur cette page est reprise dans
            le formulaire (parcours complet ou modules à la carte).{' '}
            Tarif intra : identique à la session collective (grille catalogue HT / participant).
          </p>
          <ParcoursMetierDevisBandCta />
        </section>

        <ParcoursMetierContactSection />
      </div>

      {/* Ressources / maillage */}
      <div className="mx-auto mt-16 max-w-[80rem] space-y-12 ofc-px">
        {maillageBlocks.map((block) => (
          <PageMaillageSection key={block.id} {...block} tone="white" className="!px-0" />
        ))}
      </div>

      <ParcoursMetierStickyCta />
    </div>
  );
}
