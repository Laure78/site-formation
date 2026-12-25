import Link from 'next/link';
import { CtaDevis } from '@/components/CtaDevis';
import { CtaVisio } from '@/components/CtaVisio';
import { GuideIaBtpEncart } from '@/components/guides/GuideIaBtpEncart';
import { DisclaimerGains } from '@/components/formation/DisclaimerGains';
import { FormateurIntervenantBlock } from '@/components/formateurs/FormateurIntervenantBlock';
import { FormationPartenairesMention } from '@/components/formations/FormationPartenairesMention';
import { MetierIdfPresentielLine } from '@/components/formation-ia-metier/MetierIdfPresentielLine';
import {
  METIER_CARD,
  METIER_H2,
  METIER_H3,
  MetierLandingBody,
  MetierLandingHero,
  MetierLandingPage,
} from '@/components/formation-ia-metier/MetierLandingLayout';
import { PHOTOS } from '@/lib/photos';
import { FAQAnswer } from '@/components/landing/FAQAnswer';
import { JsonLd } from '@/components/JsonLd';
import { CONDUCTEUR_TRAVAUX_HERO_PROOF_ITEMS, ProofStats } from '@/components/ProofStats';
import { ContentUpdatedLine } from '@/components/seo/ContentUpdatedLine';
import { getPillarPageContentUpdatedAt } from '@/lib/content-updated-at';
import {
  getConducteurFormationChoix,
  CONDUCTEUR_IA_PHASE_ROWS,
  CONDUCTEUR_LANDING_FAQ,
  CONDUCTEUR_LANDING_MAILLAGE,
  CONDUCTEUR_LANDING_PAIN_POINTS,
  conducteurLieuFormationParagraph,
} from '@/lib/formation-ia-conducteur-de-travaux-b1-content';
import { buildFormationIaConducteurDeTravauxB1JsonLdGraph } from '@/lib/formation-ia-conducteur-de-travaux-b1-schema';
import {
  CONDUCTEUR_PROMPTS,
  ETUDE_CAS_FFB_CSFE_PARAGRAPHS,
  PROMPTS_SECTION_INTRO,
} from '@/lib/formation-ia-conducteur-de-travaux-extra-content';
import {
  FORMATION_IA_CONDUCTEUR_B1_DESCRIPTION,
  FORMATION_IA_CONDUCTEUR_B1_H1,
  FORMATION_IA_CONDUCTEUR_B1_TITLE,
  FORMATION_IA_CONDUCTEUR_DE_TRAVAUX_CONFIG,
  FORMATION_IA_CONDUCTEUR_DE_TRAVAUX_PATH,
} from '@/lib/formation-ia-conducteur-de-travaux-landing';
import { dureeCatalogueParCode } from '@/lib/catalogue-duree-copy';
import { LINKS } from '@/lib/internal-links';
import { ProfilLandingComplements } from '@/components/profils/ProfilLandingComplements';
import { ApplicationsMetierBtpCompact } from '@/components/applications-btp/ApplicationsMetierBtpCompact';
import { APPLICATIONS_METIER_BTP_PAR_PAGE } from '@/lib/applications-metier-btp';
import { createPageMetadata } from '@/lib/seo';

export const revalidate = 3600;

const PAGE_TITLE = `${FORMATION_IA_CONDUCTEUR_B1_TITLE} | Laure Olivié`;

const GAINS_TACHES_ROWS = [
  ['CR de chantier', '1 h 30', '15 min'],
  ['PPSPS', '4 h', '45 min'],
  ['DUERP', '2 h', '30 min'],
  ['OS et réserves', '1 h', '10 min'],
  ['Relance sous-traitant', '20 min', '3 min'],
] as const;

const IA_PHASES = ['Préparer le chantier', 'Piloter l’exécution', 'Sécuriser la clôture'] as const;

const SOMMAIRE = [
  { href: '#temps-chantier', label: 'Où part votre temps sur chantier ?' },
  { href: '#ia-terrain', label: 'L’IA prépare, vous validez' },
  { href: '#choisir-formation', label: 'Choisir votre formation' },
  { href: '#lieu', label: 'Lieux de session en Île-de-France' },
  { href: '#qui-forme', label: 'Qui forme ?' },
  { href: '#faq', label: 'Questions fréquentes' },
  { href: '#approfondir', label: 'Pour approfondir' },
] as const;

export const metadata = createPageMetadata({
  title: FORMATION_IA_CONDUCTEUR_B1_TITLE,
  titleAbsolute: PAGE_TITLE,
  description: FORMATION_IA_CONDUCTEUR_B1_DESCRIPTION,
  descriptionFinal: true,
  path: FORMATION_IA_CONDUCTEUR_DE_TRAVAUX_PATH,
  openGraphTitle: PAGE_TITLE,
  openGraphDescription: FORMATION_IA_CONDUCTEUR_B1_DESCRIPTION,
  keywords: FORMATION_IA_CONDUCTEUR_DE_TRAVAUX_CONFIG.seo.keywords,
  image: FORMATION_IA_CONDUCTEUR_DE_TRAVAUX_CONFIG.seo.image,
  appendAuthorSuffix: false,
});

function ConducteurApprofondirSections() {
  return (
    <>
      <section id="gains-taches" className="scroll-mt-24 mt-12">
        <h3 className={METIER_H3}>
          Ce que l&apos;IA fait gagner, tâche par tâche
        </h3>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse border border-slate-200 text-left text-sm">
            <caption className="sr-only">
              Gains de temps IA pour conducteur de travaux — avant et après formation
            </caption>
            <thead>
              <tr className="bg-slate-100">
                <th scope="col" className="border border-slate-200 p-3 font-semibold text-slate-900">
                  Tâche
                </th>
                <th scope="col" className="border border-slate-200 p-3 font-semibold text-slate-900">
                  Sans IA
                </th>
                <th scope="col" className="border border-slate-200 p-3 font-semibold text-slate-900">
                  Avec IA
                </th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              {GAINS_TACHES_ROWS.map(([tache, sansIa, avecIa]) => (
                <tr key={tache}>
                  <td className="border border-slate-200 p-3">{tache}</td>
                  <td className="border border-slate-200 p-3">{sansIa}</td>
                  <td className="border border-slate-200 p-3 font-medium text-[#377CF3]">{avecIa}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <DisclaimerGains className="mt-4" />
      </section>

      <section id="prompts" className="scroll-mt-24 mt-12">
        <h3 className={METIER_H3}>8 prompts prêts à l&apos;emploi</h3>
        <p className="mt-3 leading-relaxed text-slate-600">{PROMPTS_SECTION_INTRO}</p>
        {CONDUCTEUR_PROMPTS.map((prompt) => (
          <div key={prompt.title} className="mt-8">
            <h4 className="font-display text-lg font-semibold text-slate-900">{prompt.title}</h4>
            <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-xl bg-slate-100 p-4 text-sm leading-relaxed text-slate-800">
              {prompt.body}
            </pre>
          </div>
        ))}
      </section>

      <section id="etude-cas" className="scroll-mt-24 mt-12">
        <h3 className={METIER_H3}>
          Étude de cas — sessions avec la FFB et la CSFE
        </h3>
        {ETUDE_CAS_FFB_CSFE_PARAGRAPHS.map((paragraph) => (
          <p key={paragraph.slice(0, 48)} className="mt-4 leading-relaxed text-slate-600">
            {paragraph}
          </p>
        ))}
        <p className="mt-6">
          <Link href={LINKS.etudesCas} className="font-semibold text-[#377CF3] underline hover:no-underline">
            Lire l&apos;étude de cas FFB &amp; CSFE
          </Link>
        </p>
      </section>
    </>
  );
}

export default function FormationIaConducteurDeTravauxPage() {
  const jsonLdGraph = buildFormationIaConducteurDeTravauxB1JsonLdGraph();
  const intro = FORMATION_IA_CONDUCTEUR_DE_TRAVAUX_CONFIG;

  return (
  <>
      <JsonLd id="jsonld-formation-ia-conducteur-de-travaux-graph" data={jsonLdGraph} />
      <MetierLandingPage>
        <MetierLandingHero
          h1Id="conducteur-travaux-h1"
          title={FORMATION_IA_CONDUCTEUR_B1_H1}
          eyebrow={<MetierIdfPresentielLine className="text-sm font-medium text-[#377CF3]" />}
          meta={
            <ContentUpdatedLine
              date={getPillarPageContentUpdatedAt(FORMATION_IA_CONDUCTEUR_DE_TRAVAUX_PATH)}
            />
          }
          lead={intro.subtitle}
          media={PHOTOS.constructysConducteurTravaux}
          actions={
            <>
              <CtaVisio src="landing-conducteur-hero" variant="primary" />
              <CtaDevis variant="secondary" href={LINKS.contact} />
            </>
          }
          footer={
            <>
              <ProofStats
                items={CONDUCTEUR_TRAVAUX_HERO_PROOF_ITEMS}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
              />
              <p className="mt-5 rounded-xl border border-[#377CF3]/30 bg-white/80 px-4 py-4 text-base leading-relaxed text-slate-800">
                <Link
                  href={LINKS.formationConduiteTravauxSuiviChantier}
                  className="font-semibold text-[#377CF3] underline hover:no-underline"
                >
                  Voir la formation IA conducteur de travaux ({dureeCatalogueParCode('NIV-03')})
                </Link>
                {' '}
                — fiche catalogue Qualiopi, intention inscription et financement.
              </p>
            </>
          }
        />

        <MetierLandingBody>
        <article>
          <nav
            aria-label="Sommaire"
            className="rounded-2xl border border-slate-200 bg-[#F2F2F2] p-6"
          >
            <h2 className="font-display text-lg font-bold text-slate-900">Sommaire</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-700">
              {SOMMAIRE.map(({ href, label }) => (
                <li key={href}>
                  <a href={href} className="text-[#377CF3] underline hover:no-underline">
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <section id="temps-chantier" className="scroll-mt-24 mt-14">
            <h2 className={METIER_H2}>
              Où part votre temps sur chantier ?
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              {intro.introParagraphs[0]} En présentiel en Île-de-France, nous travaillons sur ces
              tâches avec ChatGPT et Claude — dossiers anonymisés, relecture obligatoire avant envoi.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {CONDUCTEUR_LANDING_PAIN_POINTS.map((point) => (
                <li
                  key={point.title}
                  className={METIER_CARD}
                >
                  <p className="font-semibold text-slate-900">{point.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{point.body}</p>
                </li>
              ))}
            </ul>
          </section>

          <section id="ia-terrain" className="scroll-mt-24 mt-14">
            <h2 className={METIER_H2}>
              L&apos;IA prépare, vous validez sur le terrain
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Trois phases du chantier : l&apos;IA structure et propose ; vous contrôlez faits, montants
              et engagements avant toute signature ou diffusion.
            </p>
            {IA_PHASES.map((phase) => {
              const rows = CONDUCTEUR_IA_PHASE_ROWS.filter((r) => r.phase === phase);
              return (
                <div key={phase} className="mt-8">
                  <h3 className="font-display text-lg font-semibold text-slate-900">{phase}</h3>
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[640px] border-collapse border border-slate-200 text-left text-sm">
                      <thead>
                        <tr className="bg-slate-100">
                          <th
                            scope="col"
                            className="border border-slate-200 p-3 font-semibold text-slate-900"
                          >
                            Tâche
                          </th>
                          <th
                            scope="col"
                            className="border border-slate-200 p-3 font-semibold text-slate-900"
                          >
                            Ce que l&apos;IA prépare
                          </th>
                          <th
                            scope="col"
                            className="border border-slate-200 p-3 font-semibold text-slate-900"
                          >
                            Ce que vous validez
                          </th>
                        </tr>
                      </thead>
                      <tbody className="text-slate-700">
                        {rows.map((row) => (
                          <tr key={row.tache}>
                            <td className="border border-slate-200 p-3 font-medium">{row.tache}</td>
                            <td className="border border-slate-200 p-3">{row.iaPrepare}</td>
                            <td className="border border-slate-200 p-3">{row.vousValidez}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })}
          </section>

          <section
            id="cta-milieu"
            className="scroll-mt-24 mt-14 rounded-2xl border border-[#377CF3]/30 bg-[#377CF3] p-8 text-white"
          >
            <h2 className="font-display text-xl font-bold md:text-2xl">
              Prioriser vos usages conducteur de travaux
            </h2>
            <p className="mt-3 leading-relaxed text-blue-100">
              En rendez-vous découverte gratuit, nous cadrons CR, suivi sous-traitants ou réception — avant
              devis catalogue ou intra.
            </p>
            <div className="mt-6">
              <CtaVisio
                src="landing-conducteur"
                variant="primary"
                className="!bg-white !text-[#377CF3] hover:!bg-slate-50"
              />
            </div>
          </section>

          <section id="choisir-formation" className="scroll-mt-24 mt-14">
            <h2 className={METIER_H2}>
              Quelle formation choisir selon votre niveau ?
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Niveau 1 pour démarrer, fiche IA conduite de travaux pour le cœur chantier, parcours métier 2027 pour une
              montée en compétences modulaire. Présentiel : sessions collectives au 61 rue de Lyon, 75012 Paris ; intra en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux.
            </p>
            <ul className="mt-8 grid gap-4 lg:grid-cols-2">
              {getConducteurFormationChoix().map((item) => (
                <li
                  key={item.href}
                  className={METIER_CARD}
                >
                  <h3 className="font-display text-lg font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-1 text-sm font-medium text-[#377CF3]">
                    {item.duree} · {item.tarifLabel}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                  <p className="mt-4">
                    <Link href={item.href} className="font-semibold text-[#377CF3] underline hover:no-underline">
                      {item.cta}
                    </Link>
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-slate-600">
              Fiche catalogue officielle :{' '}
              <Link
                href={LINKS.formationConduiteTravauxSuiviChantier}
                className="font-medium text-[#377CF3] underline hover:no-underline"
              >
                formation IA conducteur de travaux (7 h)
              </Link>
              .
            </p>
          </section>

          <section id="lieu" className="scroll-mt-24 mt-14">
            <h2 className={METIER_H2}>
              Où se déroulent les sessions en Île-de-France ?
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">{conducteurLieuFormationParagraph()}</p>
            <p className="mt-4 text-sm text-slate-600">
              <Link href={LINKS.formations} className="font-medium text-[#377CF3] underline hover:no-underline">
                Catalogue formations IA BTP
              </Link>{' '}
              ·{' '}
              <Link href={LINKS.financement} className="font-medium text-[#377CF3] underline hover:no-underline">
                Financement Constructys
              </Link>
            </p>
          </section>

          <section id="qui-forme" className="scroll-mt-24 mt-14">
            <FormateurIntervenantBlock formationCode="NIV-03" title="Qui forme ?" />
            <FormationPartenairesMention className="mt-8" />
          </section>

          <p className="mt-10 text-slate-600 leading-relaxed">
            Vous êtes chargé d’affaires ? Voir aussi la{' '}
            <Link href={LINKS.formationChargeAffairesBtp} className="font-medium text-[#377CF3] underline hover:no-underline">
              formation IA chargé d’affaires BTP
            </Link>
            .
          </p>

          <ProfilLandingComplements
            profile="conducteur-travaux"
            src="page-conducteur"
            variant="formations-cta"
          />

          <section id="faq" className="scroll-mt-24 mt-14">
            <h2 className={METIER_H2}>Questions fréquentes</h2>
            <dl className="mt-8 space-y-8">
              {CONDUCTEUR_LANDING_FAQ.map((item) => (
                <div key={item.q}>
                  <dt className="font-display text-lg font-semibold text-slate-900">{item.q}</dt>
                  <dd className="mt-2 leading-relaxed text-slate-600">
                    <FAQAnswer content={item.a} />
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <ApplicationsMetierBtpCompact ids={APPLICATIONS_METIER_BTP_PAR_PAGE.conducteurTravaux} />

          <section id="maillage" className="scroll-mt-24 mt-14 rounded-2xl border border-slate-200 bg-[#F2F2F2] p-6">
            <h2 className="font-display text-lg font-bold text-slate-900">Aller plus loin</h2>
            <ul className="mt-4 space-y-2 text-slate-700">
              {CONDUCTEUR_LANDING_MAILLAGE.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[#377CF3] underline hover:no-underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <GuideIaBtpEncart variant="31-prompts" className="mt-6" />
          </section>

          <section
            id="cta-fin"
            className="scroll-mt-24 mt-14 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
          >
            <h2 className="font-display text-xl font-bold text-slate-900">
              Prenez RDV
            </h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              Session intra ou en session collective, équipe travaux ou conducteurs isolés — devis écrit sur demande.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <CtaVisio src="landing-conducteur-fin" variant="primary" />
              <CtaDevis href={LINKS.contact} variant="secondary" />
            </div>
          </section>

          <section id="approfondir" className="scroll-mt-24 mt-14 border-t border-slate-200 pt-14">
            <h2 className={METIER_H2}>Pour approfondir</h2>
            <p className="mt-3 text-slate-600">
              Prompts terrain, repères de gain de temps et retours d&apos;expérience FFB / CSFE — à relire
              après la session.
            </p>
            <ConducteurApprofondirSections />
          </section>
        </article>
        </MetierLandingBody>
      </MetierLandingPage>
    </>
  );
}