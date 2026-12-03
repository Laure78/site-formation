import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  ClipboardCheck,
  FileSearch,
  HardHat,
  MapPin,
  Package,
  Shield,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { EnBref } from '@/app/components/EnBref';
import { CtaDevis } from '@/components/CtaDevis';
import { CtaVisio } from '@/components/CtaVisio';
import { FormationsCatalogueGridCard } from '@/components/formations/catalogue/FormationsCatalogueGridCard';
import { FAQSectionServer } from '@/components/landing/FAQSectionServer';
import { JsonLd } from '@/components/JsonLd';
import { ContentUpdatedLine } from '@/components/seo/ContentUpdatedLine';
import type { FormationNiveau } from '@/data/formations';
import { getFormationByCode } from '@/data/formations';
import { FORMATEUR_PROFILE_CONTENT_UPDATED_AT } from '@/lib/content-updated-at';
import {
  getFormateurFormationLinks,
  type FormateurProfile,
} from '@/lib/formateurs';
import {
  CHRISTOPHE_DELGERY_EN_BREF,
  CHRISTOPHE_FORMATIONS_INTRO,
  CHRISTOPHE_FORMATIONS_SECTION_ID,
  CHRISTOPHE_HERO_LEAD,
  CHRISTOPHE_INTERVENTION_CARDS,
  CHRISTOPHE_MAILLAGE,
  CHRISTOPHE_OUTILS_IA,
  CHRISTOPHE_PARCOURS_HERO,
  CHRISTOPHE_PEDAGOGIE,
  CHRISTOPHE_PUBLIC_CIBLE,
  christopheFormationsNiveauResume,
  getChristopheDelgeryFaqItems,
} from '@/lib/formateurs/christophe-delgery/christophe-delgery-content';
import { getChristopheDelgeryPageJsonLd } from '@/lib/formateurs/christophe-delgery/christophe-delgery-schema';
import {
  formatFormateurZonesLabel,
  getFormateurZonesIntervention,
} from '@/lib/formateurs/ia-formateurs-config';
import {
  FORMATEUR_SHOWCASE_PORTRAIT_FRAME,
  FORMATEUR_SHOWCASE_PORTRAIT_IMAGE,
} from '@/lib/formateurs/formateur-showcase-portrait';
import { getFormationCatalogueByRef } from '@/lib/formations-catalogue-display';
import { formationNiveauOfficielLabel } from '@/lib/formation-niveaux-officiels';
import { LINKS } from '@/lib/internal-links';
import { OFC_CTA_PRIMARY, OFC_LINK, OFC_TYPE_BODY, OFC_TYPE_H2 } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER, ofcSectionClasses } from '@/lib/ofc-section-classes';
import { SITE_CONFIG } from '@/lib/seo';
import { MODALITE_POSITIONNEMENT } from '@/lib/tarifs-sessions';

const INTERVENTION_ICONS: Record<(typeof CHRISTOPHE_INTERVENTION_CARDS)[number]['key'], LucideIcon> =
  {
    ao: FileSearch,
    terrain: HardHat,
    cctp: ClipboardCheck,
    logistique: Package,
    auto: Workflow,
    securite: Shield,
  };

const NIVEAUX: FormationNiveau[] = [1, 2, 3];

function groupCatalogueRefsByNiveau(formateur: FormateurProfile, at: Date) {
  const links = getFormateurFormationLinks(formateur, at);
  const byNiveau: Record<FormationNiveau, string[]> = { 1: [], 2: [], 3: [] };
  for (const link of links) {
    const formation = getFormationByCode(link.code);
    if (!formation) continue;
    const entry = getFormationCatalogueByRef(link.code);
    if (!entry) continue;
    byNiveau[formation.niveau].push(link.code);
  }
  return byNiveau;
}

type Props = {
  formateur: FormateurProfile;
};

export function FormateurChristopheDelgeryPage({ formateur }: Props) {
  const base = SITE_CONFIG.url.replace(/\/$/, '');
  const at = new Date();
  const byNiveau = groupCatalogueRefsByNiveau(formateur, at);
  const portrait = formateur.portrait;
  const portraitAlt =
    portrait.kind === 'photo' ? portrait.alt : 'Portrait de Christophe Delgery';
  const zonesLabel = formatFormateurZonesLabel(getFormateurZonesIntervention(formateur));

  return (
    <main className="min-w-0">
      <JsonLd
        id="schema-christophe-delgery-profile"
        schema={getChristopheDelgeryPageJsonLd(formateur, base)}
      />

      <section
        className={ofcSectionClasses({ tone: 'white', size: 'compact', mesh: false })}
        aria-labelledby="christophe-delgery-h1"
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
              <li className="font-medium text-ofc-ink">Christophe Delgery</li>
            </ol>
          </nav>
          <ContentUpdatedLine className="mt-4" date={FORMATEUR_PROFILE_CONTENT_UPDATED_AT} />
          <div className="mt-4 grid gap-8 lg:grid-cols-[minmax(0,280px)_1fr] lg:items-start lg:gap-10">
            <div className={FORMATEUR_SHOWCASE_PORTRAIT_FRAME}>
              {portrait.kind === 'photo' ? (
                <Image
                  src={portrait.src}
                  alt={portraitAlt}
                  width={portrait.width}
                  height={portrait.height}
                  className={FORMATEUR_SHOWCASE_PORTRAIT_IMAGE}
                  style={
                    portrait.objectPosition
                      ? { objectPosition: portrait.objectPosition }
                      : undefined
                  }
                  sizes="(max-width: 1024px) 60vw, 280px"
                  priority
                />
              ) : null}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#377CF3]">
                Formateur IA — bâtiment et travaux publics
              </p>
              <h1
                id="christophe-delgery-h1"
                className="mt-2 font-display text-2xl font-bold text-[#101936] text-pretty sm:text-3xl"
              >
                Christophe Delgery — Ingénieur BTP, IA et conformité
              </h1>
              <EnBref id="christophe-en-bref" text={CHRISTOPHE_DELGERY_EN_BREF} className="mt-4" />
              <p className="mt-4 text-lg font-semibold text-[#101936]">{CHRISTOPHE_HERO_LEAD}</p>
              <p className={`${OFC_TYPE_BODY} mt-3 text-ofc-ink-muted`}>{CHRISTOPHE_PARCOURS_HERO}</p>
              {zonesLabel ? (
                <p className={`${OFC_TYPE_BODY} mt-3 text-ofc-ink-muted`}>
                  <span className="font-semibold text-ofc-ink">Zones d&apos;intervention :</span>{' '}
                  {zonesLabel}.
                </p>
              ) : null}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href={`#${CHRISTOPHE_FORMATIONS_SECTION_ID}`}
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
              Grands projets et logistique chantier
            </li>
            <li className="text-center text-sm font-semibold text-[#101936] sm:text-[15px]">
              Catalogue IA — niveaux 1 à 3
            </li>
            <li className="flex items-center justify-center gap-2 text-center text-sm font-semibold text-[#101936] sm:text-[15px]">
              <Bot className="h-4 w-4 shrink-0 text-[#377CF3]" aria-hidden />
              10 formations catalogue
            </li>
            <li className="flex items-center justify-center gap-2 text-center text-sm font-semibold text-[#101936] sm:text-[15px]">
              <MapPin className="h-4 w-4 shrink-0 text-[#377CF3]" aria-hidden />
              {zonesLabel || 'Présentiel multi-villes'}
            </li>
          </ul>
        </div>
      </div>

      <section
        className={ofcSectionClasses({ tone: 'white', size: 'compact' })}
        aria-labelledby="christophe-intervention-heading"
      >
        <div className={`${OFC_SECTION_INNER} max-w-6xl`}>
          <h2 id="christophe-intervention-heading" className={OFC_TYPE_H2}>
            L&apos;intelligence artificielle appliquée aux métiers du BTP
          </h2>
          <p className={`${OFC_TYPE_BODY} mt-4 max-w-3xl text-ofc-ink-muted`}>
            Domaines d&apos;intervention — du dossier d&apos;appel d&apos;offres à l&apos;automatisation
            métier, sans promesse d&apos;affectation sur une session précise.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CHRISTOPHE_INTERVENTION_CARDS.map((card) => {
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
        aria-labelledby="christophe-parcours-heading"
      >
        <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
          <h2 id="christophe-parcours-heading" className={OFC_TYPE_H2}>
            Le parcours professionnel de Christophe Delgery
          </h2>
          {(formateur.experiences?.length ?? 0) > 0 ? (
            <ol className="mt-6 space-y-6">
              {formateur.experiences!.map((step) => (
                <li key={step.titre} className="border-l-2 border-[#377CF3]/40 pl-4">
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
                Formation initiale et certifications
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
        aria-labelledby="christophe-outils-heading"
      >
        <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
          <h2 id="christophe-outils-heading" className={OFC_TYPE_H2}>
            Des outils IA enseignés en session
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {CHRISTOPHE_OUTILS_IA.map((outil) => (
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
        id={CHRISTOPHE_FORMATIONS_SECTION_ID}
        className={ofcSectionClasses({ tone: 'muted', size: 'compact', divide: true })}
        aria-labelledby="christophe-formations-heading"
      >
        <div className={`${OFC_SECTION_INNER} max-w-6xl`}>
          <h2 id="christophe-formations-heading" className={OFC_TYPE_H2}>
            Les formations IA BTP animées par Christophe Delgery
          </h2>
          <p className={`${OFC_TYPE_BODY} mt-4 max-w-3xl text-ofc-ink-muted`}>
            {CHRISTOPHE_FORMATIONS_INTRO}
          </p>
          {NIVEAUX.map((niveau) => {
            const refs = byNiveau[niveau];
            if (refs.length === 0) return null;
            return (
              <div key={niveau} className="mt-10">
                <h3 className="font-display text-xl font-bold text-[#101936]">
                  {formationNiveauOfficielLabel(niveau)}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-600">
                  {christopheFormationsNiveauResume(niveau)}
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
        aria-labelledby="christophe-pedagogie-heading"
      >
        <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
          <h2 id="christophe-pedagogie-heading" className={OFC_TYPE_H2}>
            Des formations centrées sur la fiabilité des usages IA
          </h2>
          <ul className="mt-6 list-disc space-y-2 pl-5 text-base text-slate-700">
            {CHRISTOPHE_PEDAGOGIE.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className={ofcSectionClasses({ tone: 'muted', size: 'compact' })}
        aria-labelledby="christophe-public-heading"
      >
        <div className={`${OFC_SECTION_INNER} max-w-6xl`}>
          <h2 id="christophe-public-heading" className={OFC_TYPE_H2}>
            À qui s&apos;adressent les formations de Christophe Delgery ?
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CHRISTOPHE_PUBLIC_CIBLE.map((item) => (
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
            {CHRISTOPHE_MAILLAGE.map((link) => (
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
        id="christophe-faq"
        title="Questions fréquentes sur Christophe Delgery et ses formations IA BTP"
        items={getChristopheDelgeryFaqItems()}
        layout="wide"
        className={ofcSectionClasses({ tone: 'muted', size: 'compact' })}
      />

      <section
        className="bg-[#377CF3] py-10 md:py-12"
        aria-labelledby="christophe-cta-final-heading"
      >
        <div className={`${OFC_SECTION_INNER} max-w-3xl text-center text-white`}>
          <h2 id="christophe-cta-final-heading" className="font-display text-2xl font-bold text-pretty">
            De l&apos;initiation à l&apos;automatisation de vos processus BTP
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-white/95">
            Dix programmes catalogue — choisissez le niveau adapté à vos équipes. La planification et
            l&apos;affectation du formateur sont confirmées avec vous, sans engagement sur une date
            tant que le calendrier n&apos;est pas validé.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <CtaVisio
              src="formateur-christophe-delgery"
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