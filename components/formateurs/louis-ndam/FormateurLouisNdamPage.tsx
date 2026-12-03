import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  Brain,
  Building2,
  MapPin,
  ShieldAlert,
  type LucideIcon,
} from 'lucide-react';
import { EnBref } from '@/app/components/EnBref';
import { CtaDevis } from '@/components/CtaDevis';
import { CtaVisio } from '@/components/CtaVisio';
import { FormateurPortraitView } from '@/components/formateurs/FormateurPortrait';
import { FormationsCatalogueGridCard } from '@/components/formations/catalogue/FormationsCatalogueGridCard';
import { FAQSectionServer } from '@/components/landing/FAQSectionServer';
import { JsonLd } from '@/components/JsonLd';
import { ContentUpdatedLine } from '@/components/seo/ContentUpdatedLine';
import { getFormationByCode } from '@/data/formations';
import { FORMATEUR_PROFILE_CONTENT_UPDATED_AT } from '@/lib/content-updated-at';
import {
  getFormateurFormationLinks,
  type FormateurProfile,
} from '@/lib/formateurs';
import {
  formatFormateurZonesLabel,
  getFormateurZonesIntervention,
} from '@/lib/formateurs/ia-formateurs-config';
import {
  getLouisNdamFaqItems,
  LOUIS_EXPERTISE_CARDS,
  LOUIS_FORMATIONS_INTRO,
  LOUIS_FORMATIONS_SECTION_ID,
  LOUIS_HERO_LEAD,
  LOUIS_MAILLAGE,
  LOUIS_NDAM_EN_BREF,
  LOUIS_OUTILS_IA,
  LOUIS_PEDAGOGIE,
  LOUIS_PUBLIC_CIBLE,
  LOUIS_PARCOURS_COURT,
  louisFormationsNiveauResume,
} from '@/lib/formateurs/louis-ndam/louis-ndam-content';
import { getLouisNdamPageJsonLd } from '@/lib/formateurs/louis-ndam/louis-ndam-schema';
import { FORMATEUR_SHOWCASE_PORTRAIT_FRAME } from '@/lib/formateurs/formateur-showcase-portrait';
import { getFormationCatalogueByRef } from '@/lib/formations-catalogue-display';
import { formationNiveauOfficielLabel } from '@/lib/formation-niveaux-officiels';
import { LINKS } from '@/lib/internal-links';
import { OFC_CTA_PRIMARY, OFC_LINK, OFC_TYPE_BODY, OFC_TYPE_H2 } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER, ofcSectionClasses } from '@/lib/ofc-section-classes';
import { SITE_CONFIG } from '@/lib/seo';
import { MODALITE_POSITIONNEMENT } from '@/lib/tarifs-sessions';

const INTERVENTION_ICONS: Record<(typeof LOUIS_EXPERTISE_CARDS)[number]['key'], LucideIcon> = {
  reporting: BarChart3,
  moa: Building2,
  ia: Brain,
  risques: ShieldAlert,
  pedagogie: BookOpenCheck,
};

const NIVEAUX_LOUIS = [1, 2] as const;

function groupCatalogueRefsByNiveau(formateur: FormateurProfile, at: Date) {
  const links = getFormateurFormationLinks(formateur, at);
  const byNiveau: Record<1 | 2, string[]> = { 1: [], 2: [] };
  for (const link of links) {
    const formation = getFormationByCode(link.code);
    if (!formation) continue;
    if (formation.niveau !== 1 && formation.niveau !== 2) continue;
    const entry = getFormationCatalogueByRef(link.code);
    if (!entry) continue;
    byNiveau[formation.niveau].push(link.code);
  }
  return byNiveau;
}

type Props = {
  formateur: FormateurProfile;
};

export function FormateurLouisNdamPage({ formateur }: Props) {
  const base = SITE_CONFIG.url.replace(/\/$/, '');
  const at = new Date();
  const byNiveau = groupCatalogueRefsByNiveau(formateur, at);
  const zonesLabel = formatFormateurZonesLabel(getFormateurZonesIntervention(formateur));

  return (
    <main className="min-w-0">
      <JsonLd id="schema-louis-ndam-profile" schema={getLouisNdamPageJsonLd(formateur, base)} />

      <section
        className={ofcSectionClasses({ tone: 'white', size: 'compact', mesh: false })}
        aria-labelledby="louis-ndam-h1"
      >
        <div className={`${OFC_SECTION_INNER} max-w-6xl`}>
          <nav aria-label="Fil d’Ariane" className="text-sm text-ofc-ink-muted">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href={LINKS.home} className={OFC_LINK}>
                  Accueil
                </Link>
              </li>
              <li aria-hidden>·</li>
              <li>
                <Link href={LINKS.formateurs} className={OFC_LINK}>
                  Formateurs
                </Link>
              </li>
              <li aria-hidden>·</li>
              <li className="font-medium text-ofc-ink">Louis Ndam</li>
            </ol>
          </nav>
          <ContentUpdatedLine className="mt-4" date={FORMATEUR_PROFILE_CONTENT_UPDATED_AT} />
          <div className="mt-4 grid gap-8 lg:grid-cols-[minmax(0,280px)_1fr] lg:items-start lg:gap-10">
            <div className={`${FORMATEUR_SHOWCASE_PORTRAIT_FRAME} flex items-center justify-center`}>
              <FormateurPortraitView portrait={formateur.portrait} shape="portrait" priority />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#377CF3]">
                Formateur IA — bâtiment et travaux publics
              </p>
              <h1
                id="louis-ndam-h1"
                className="mt-2 font-display text-2xl font-bold text-[#101936] text-pretty sm:text-3xl"
              >
                Louis Ndam — Consultant-formateur, IA appliquée au BTP
              </h1>
              <EnBref id="louis-en-bref" text={LOUIS_NDAM_EN_BREF} className="mt-4" />
              {formateur.portrait.kind === 'initials' ? (
                <p className="mt-4 rounded-lg border border-amber-200/90 bg-amber-50 px-3 py-2 text-sm text-amber-950">
                  Portrait professionnel à publier dès réception de l&apos;autorisation d&apos;usage
                  de la photographie.
                </p>
              ) : null}
              <p className="mt-4 text-lg font-semibold text-[#101936]">{LOUIS_HERO_LEAD}</p>
              <p className={`${OFC_TYPE_BODY} mt-3 text-ofc-ink-muted`}>{LOUIS_PARCOURS_COURT}</p>
              {zonesLabel ? (
                <p className={`${OFC_TYPE_BODY} mt-3 text-ofc-ink-muted`}>
                  <span className="font-semibold text-ofc-ink">Zones d&apos;intervention :</span>{' '}
                  {zonesLabel}.
                </p>
              ) : null}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href={`#${LOUIS_FORMATIONS_SECTION_ID}`}
                  className={`${OFC_CTA_PRIMARY} inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-6 py-2.5 text-base font-semibold`}
                >
                  Découvrir ses formations
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                </Link>
                <CtaDevis
                  variant="secondary"
                  className="inline-flex min-h-11 items-center justify-center rounded-lg px-6 py-2.5 text-base font-semibold"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="border-y border-slate-200/90 bg-[#F2F2F2]">
        <div className={`${OFC_SECTION_INNER} py-5 sm:py-6`}>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
            <li className="text-center text-sm font-semibold text-[#101936] sm:text-[15px]">
              Maîtrise d&apos;ouvrage et grands projets
            </li>
            <li className="text-center text-sm font-semibold text-[#101936] sm:text-[15px]">
              Niveaux 1 et 2 du catalogue IA
            </li>
            <li className="text-center text-sm font-semibold text-[#101936] sm:text-[15px]">
              Formateur CNFPT et ex-GRETA
            </li>
            <li className="flex items-center justify-center gap-2 text-center text-sm font-semibold text-[#101936] sm:text-[15px]">
              <MapPin className="h-4 w-4 shrink-0 text-[#377CF3]" aria-hidden />
              {zonesLabel || 'Présentiel selon zones'}
            </li>
          </ul>
        </div>
      </div>

      <section
        className={ofcSectionClasses({ tone: 'white', size: 'compact' })}
        aria-labelledby="louis-intervention-heading"
      >
        <div className={`${OFC_SECTION_INNER} max-w-6xl`}>
          <h2 id="louis-intervention-heading" className={OFC_TYPE_H2}>
            L&apos;intelligence artificielle au service du pilotage et des métiers du BTP
          </h2>
          <p className={`${OFC_TYPE_BODY} mt-4 max-w-3xl text-ofc-ink-muted`}>
            Domaines d&apos;expertise pédagogique — formations catalogue IA BTP niveaux 1 et 2.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LOUIS_EXPERTISE_CARDS.map((card) => {
              const Icon = INTERVENTION_ICONS[card.key];
              return (
                <li
                  key={card.key}
                  className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-sm"
                >
                  <Icon className="h-7 w-7 text-[#377CF3]" strokeWidth={2} aria-hidden />
                  <h3 className="mt-3 font-display text-lg font-bold text-[#101936]">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.body}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section
        className={ofcSectionClasses({ tone: 'muted', size: 'compact' })}
        aria-labelledby="louis-parcours-heading"
      >
        <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
          <h2 id="louis-parcours-heading" className={OFC_TYPE_H2}>
            Le parcours professionnel de Louis Ndam
          </h2>
          {(formateur.experiences?.length ?? 0) > 0 ? (
            <ol className="mt-6 space-y-6">
              {formateur.experiences!.map((step) => (
                <li
                  key={step.titre}
                  className="border-l-2 border-[#377CF3]/40 pl-4"
                >
                  {step.periode ? (
                    <p className="text-xs font-bold uppercase tracking-wide text-[#377CF3]">
                      {step.periode}
                    </p>
                  ) : null}
                  <h3 className="mt-1 font-display text-lg font-bold text-[#101936]">{step.titre}</h3>
                  {step.detail ? (
                    <p className="mt-2 text-base leading-relaxed text-slate-600">{step.detail}</p>
                  ) : null}
                </li>
              ))}
            </ol>
          ) : null}
          {(formateur.formationsProfessionnelles?.length ?? 0) > 0 ? (
            <div className="mt-8">
              <h3 className="font-display text-lg font-bold text-[#101936]">
                Formation initiale et diplômes
              </h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-base text-slate-700">
                {formateur.formationsProfessionnelles!.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      <section
        className={ofcSectionClasses({ tone: 'white', size: 'compact' })}
        aria-labelledby="louis-outils-heading"
      >
        <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
          <h2 id="louis-outils-heading" className={OFC_TYPE_H2}>
            Des outils IA enseignés en session
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {LOUIS_OUTILS_IA.map((outil) => (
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

      <section
        id={LOUIS_FORMATIONS_SECTION_ID}
        className={ofcSectionClasses({ tone: 'muted', size: 'compact', divide: true })}
        aria-labelledby="louis-formations-heading"
      >
        <div className={`${OFC_SECTION_INNER} max-w-6xl`}>
          <h2 id="louis-formations-heading" className={OFC_TYPE_H2}>
            Les formations IA BTP animées par Louis Ndam
          </h2>
          <p className={`${OFC_TYPE_BODY} mt-4 max-w-3xl text-ofc-ink-muted`}>
            {LOUIS_FORMATIONS_INTRO}
          </p>
          {NIVEAUX_LOUIS.map((niveau) => {
            const refs = byNiveau[niveau];
            if (refs.length === 0) return null;
            return (
              <div key={niveau} className="mt-10">
                <h3 className="font-display text-xl font-bold text-[#101936]">
                  {formationNiveauOfficielLabel(niveau)}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-600">
                  {louisFormationsNiveauResume(niveau)}
                </p>
                <ul className="mt-6 grid list-none gap-6 lg:grid-cols-2">
                  {refs.map((ref) => {
                    const entry = getFormationCatalogueByRef(ref);
                    if (!entry) return null;
                    return (
                      <li key={ref} className="min-w-0">
                        <FormationsCatalogueGridCard entry={entry} />
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section
        className={ofcSectionClasses({ tone: 'white', size: 'compact' })}
        aria-labelledby="louis-pedagogie-heading"
      >
        <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
          <h2 id="louis-pedagogie-heading" className={OFC_TYPE_H2}>
            Une pédagogie issue du terrain et de la formation d&apos;adultes
          </h2>
          <ul className="mt-6 list-disc space-y-2 pl-5 text-base text-slate-700">
            {LOUIS_PEDAGOGIE.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className={ofcSectionClasses({ tone: 'muted', size: 'compact' })}
        aria-labelledby="louis-public-heading"
      >
        <div className={`${OFC_SECTION_INNER} max-w-6xl`}>
          <h2 id="louis-public-heading" className={OFC_TYPE_H2}>
            À qui s&apos;adressent les formations de Louis Ndam ?
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {LOUIS_PUBLIC_CIBLE.map((item) => (
              <li
                key={item}
                className="rounded-lg border border-slate-200/90 bg-white px-4 py-3 text-sm font-medium text-[#101936]"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-base text-slate-600">{MODALITE_POSITIONNEMENT}</p>
        </div>
      </section>

      <section className={ofcSectionClasses({ tone: 'white', size: 'compact' })}>
        <div className={`${OFC_SECTION_INNER} max-w-6xl`}>
          <h2 className={OFC_TYPE_H2}>Pour aller plus loin</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {LOUIS_MAILLAGE.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex h-full items-center rounded-xl border border-slate-200/90 bg-[#F8FAFC] px-4 py-3 text-sm font-semibold text-[#101936] motion-safe:transition-colors motion-safe:hover:border-[#377CF3]/35"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FAQSectionServer
        id="louis-faq"
        title="Questions fréquentes sur Louis Ndam et ses formations IA BTP"
        items={getLouisNdamFaqItems()}
        layout="wide"
        className={ofcSectionClasses({ tone: 'muted', size: 'compact' })}
      />

      <section
        className="bg-[#377CF3] py-10 md:py-12"
        aria-labelledby="louis-cta-final-heading"
      >
        <div className={`${OFC_SECTION_INNER} max-w-3xl text-center text-white`}>
          <h2 id="louis-cta-final-heading" className="font-display text-2xl font-bold text-pretty">
            Préparez vos équipes à l&apos;IA sur vos documents métier
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-white/95">
            Du niveau débutant aux usages avancés (niveau 2), choisissez le programme adapté à vos
            équipes — sans engagement sur une date de session tant que le planning n&apos;est pas
            confirmé.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <CtaVisio
              src="formateur-louis-ndam"
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-white px-6 py-2.5 text-base font-semibold text-[#377CF3] hover:bg-slate-50"
            />
            <CtaDevis className="inline-flex min-h-11 items-center justify-center rounded-lg border-2 border-white bg-transparent px-6 py-2.5 text-base font-semibold text-white hover:bg-white/10" />
          </div>
          <p className="mt-6">
            <Link
              href={LINKS.formateurs}
              className="text-sm font-medium text-white/90 underline-offset-2 hover:underline"
            >
              Découvrir nos formateurs
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}