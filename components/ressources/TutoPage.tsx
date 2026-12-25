import Link from 'next/link';
import Image from 'next/image';
import { Download, ChevronRight, ArrowRight, Mail } from 'lucide-react';
import { JsonLd } from '@/app/components/JsonLd';
import { EnBref } from '@/app/components/EnBref';
import { MaillageRessourceFromConfig } from '@/app/components/MaillageRessource';
import { CopyPromptButton } from '@/components/CopyPromptButton';
import { CtaButton } from '@/components/CtaButton';
import { CtaVisio } from '@/components/CtaVisio';
import { SITE_CONFIG } from '@/lib/seo';
import { PHOTOS } from '@/lib/photos';
import { LINKS } from '@/lib/internal-links';
import { getMaillageRessourceConfig } from '@/lib/maillage-ressources';
import { buildRessourceTutoJsonLd } from '@/lib/schema-ressource-tuto-jsonld';
import { FINANCEMENT_STAT_LABEL, FINANCEMENT_STAT_VAL } from '@/lib/financement-copy';
import type {
  TutoBlock,
  TutoData,
  TutoLotsExamples,
  TutoSkillBundle,
  TutoSommaireTable,
  TutoStep,
} from '@/lib/tutos/types';
import { tutoDownloadLabel } from '@/lib/tutos/types';
import { computeHeroLearnAnchorIds } from '@/lib/tutos/hero-anchors';
import { FormationAssocieeMoeLigne } from '@/components/FormationAssocieeMoeLigne';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import {
  PUBLIC_HERO_ACTIONS,
  PUBLIC_HERO_COPY,
  PUBLIC_HERO_EYEBROW,
  PUBLIC_HERO_GRID,
  PUBLIC_HERO_H1,
  PUBLIC_HERO_IMAGE_FRAME,
  PUBLIC_HERO_INNER,
  PUBLIC_HERO_LEAD,
  PUBLIC_HERO_MEDIA,
} from '@/lib/public-hero-frame';

/** Tutos ressources reliés au cluster MOE — ligne « Formation associée ». */
const TUTO_RESSOURCE_FORMATION_MOE_SLUGS = new Set([
  'tuto-skill-os-ofc',
  'tuto-doe-dossier-ouvrages-executes',
  'tuto-pv-levee-reserves',
]);
import { formatNoteSatisfactionSur5 } from '@/lib/data/indicateurs-resultats';
import { getTutoEnBref } from '@/lib/tutos/en-bref';
import { OFC_CTA_PRIMARY } from '@/lib/ofc-interaction-classes';
import { TrustLogosBand } from '@/components/landing/TrustLogosBand';

function pdfUrlFor(tuto: TutoData): string {
  return `/ressources/pdf/${tuto.pdfFile}`;
}

/** Bloc générique — paragraphe, liste, sous-titre, callout, prompt, etc. */
function Block({ block }: { block: TutoBlock }) {
  switch (block.kind) {
    case 'paragraph':
      return (
        <p className="mt-4 text-slate-700 leading-relaxed text-pretty text-left">
          {block.text}
          {block.link ? (
            <>
              <Link href={block.link.href} className="font-medium text-[#377CF3] underline">
                {block.link.label}
              </Link>
              {block.textAfter ?? ''}
            </>
          ) : null}
        </p>
      );
    case 'h3':
      return (
        <h3 className="mt-8 font-display text-lg font-semibold text-slate-900 md:text-xl">
          {block.text}
        </h3>
      );
    case 'list':
      return (
        <ul className="mt-4 space-y-2">
          {block.items.map((it, idx) => (
            <li key={idx} className="flex gap-3 text-slate-700 leading-relaxed">
              <ChevronRight
                size={18}
                className="mt-1 shrink-0 text-[#377CF3]"
                strokeWidth={2.5}
                aria-hidden
              />
              <span>{it}</span>
            </li>
          ))}
        </ul>
      );
    case 'numberedList':
      return (
        <ol className="mt-4 space-y-2 list-decimal pl-5 marker:font-semibold marker:text-[#377CF3]">
          {block.items.map((it, idx) => (
            <li key={idx} className="text-slate-700 leading-relaxed pl-1">
              {it}
            </li>
          ))}
        </ol>
      );
    case 'callout':
      return (
        <aside className="mt-6 rounded-xl border-l-4 border-[#377CF3] bg-[#F2F2F2] p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#377CF3]">
            {block.title}
          </p>
          <p className="mt-2 text-slate-800 leading-relaxed">{block.body}</p>
        </aside>
      );
    case 'highlight':
      return (
        <p className="mt-6 font-display text-lg font-bold text-[#377CF3] md:text-xl">
          {block.text}
        </p>
      );
    case 'prompt': {
      return (
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] shadow-sm">
          <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-2.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#377CF3]">
              {block.title}
            </p>
            <CopyPromptButton text={block.text} />
          </div>
          <pre className="overflow-x-auto whitespace-pre-wrap px-5 py-5 font-mono text-[0.85rem] leading-relaxed text-slate-800">
            {block.text}
          </pre>
        </div>
      );
    }
    default:
      return null;
  }
}

function StepBlock({ step }: { step: TutoStep }) {
  return (
    <article id={`etape-${step.number}`} className="mt-12 scroll-mt-28">
      <div className="flex items-stretch overflow-hidden rounded-2xl bg-[#377CF3] text-white shadow-md">
        <div className="flex w-20 shrink-0 items-center justify-center bg-white/10 sm:w-24">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white text-2xl font-bold text-[#377CF3] sm:h-16 sm:w-16 sm:text-3xl">
            {step.number}
          </div>
        </div>
        <div className="flex-1 px-5 py-5 sm:px-7 sm:py-6">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-white/80">
            {step.eyebrow}
          </p>
          <h2 className="mt-1 font-display text-xl font-bold leading-tight md:text-2xl">
            {step.title}
          </h2>
        </div>
      </div>
      <div className="mt-6 px-1">
        {step.intro ? (
          <p className="text-slate-700 leading-relaxed">{step.intro}</p>
        ) : null}
        {step.blocks.map((b, idx) => (
          <Block key={idx} block={b} />
        ))}
      </div>
    </article>
  );
}

/** Bouton de téléchargement primaire (PDF ou Word selon le fichier). */
function DownloadButton({
  href,
  variant = 'primary',
  label = 'Télécharger le PDF',
}: {
  href: string;
  variant?: 'primary' | 'onBlue' | 'outline';
  label?: string;
}) {
  const base =
    'inline-flex items-center gap-2 rounded-xl px-5 py-3 text-[0.95rem] font-semibold shadow-sm transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]';
  const styles: Record<string, string> = {
    primary: 'bg-[#377CF3] text-white hover:bg-[#2d66d6]',
    onBlue: 'bg-white text-[#377CF3] hover:bg-[#F2F2F2]',
    outline:
      'border border-[#377CF3] bg-white text-[#377CF3] hover:bg-[#D4E3FC]/40',
  };
  return (
    <a href={href} download className={`${base} ${styles[variant]}`}>
      <Download size={18} aria-hidden />
      {label}
    </a>
  );
}

/** Carte chiffre clé du bloc CTA final */
function CtaStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <p className="font-display text-2xl font-bold text-[#377CF3] md:text-3xl">{value}</p>
      <p className="mt-1 text-xs text-slate-600 md:text-sm">{label}</p>
    </div>
  );
}

function SommaireTableSection({
  table,
  pdfUrl,
}: {
  table: TutoSommaireTable;
  pdfUrl: string;
}) {
  const [hPiece, hContenu, hQui] = table.headers;
  return (
    <section
      className="border-t border-slate-200 bg-white ofc-band"
      aria-labelledby="sommaire-doe"
    >
      <div className="ofc-section-inner max-w-4xl">
        <h2
          id="sommaire-doe"
          className="scroll-mt-28 font-display text-2xl font-bold text-slate-900 md:text-2xl"
        >
          {table.title}
        </h2>
        {table.intro ? (
          <p className="mt-4 text-slate-700 leading-relaxed">{table.intro}</p>
        ) : null}
        <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
          <table className="min-w-full border-collapse text-left text-sm md:text-[0.95rem]">
            <thead>
              <tr className="bg-[#377CF3] text-white">
                <th scope="col" className="px-4 py-3 font-semibold sm:px-5">
                  {hPiece}
                </th>
                <th scope="col" className="px-4 py-3 font-semibold sm:px-5">
                  {hContenu}
                </th>
                <th scope="col" className="px-4 py-3 font-semibold sm:px-5">
                  {hQui}
                </th>
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row) => (
                <tr
                  key={row.piece}
                  className="border-t border-slate-200 odd:bg-white even:bg-[#F8FAFC]"
                >
                  <th
                    scope="row"
                    className="px-4 py-3.5 align-top font-semibold text-slate-900 sm:px-5"
                  >
                    {row.piece}
                  </th>
                  <td className="px-4 py-3.5 align-top text-slate-700 leading-relaxed sm:px-5">
                    {row.contenu}
                  </td>
                  <td className="px-4 py-3.5 align-top text-slate-700 leading-relaxed sm:px-5">
                    {row.qui}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8">
          <DownloadButton
            href={pdfUrl}
            variant="primary"
            label={table.downloadLabel ?? 'Télécharger le modèle DOE'}
          />
        </div>
      </div>
    </section>
  );
}

const ANTHROPIC_SKILLS_DOCS_URL =
  'https://support.claude.com/en/articles/12512198-how-to-create-custom-skills';

function TutoSkillBundleSection({ bundle }: { bundle: TutoSkillBundle }) {
  return (
    <section
      className="border-t border-slate-200 bg-white ofc-band"
      aria-labelledby={bundle.sectionId}
    >
      <div className="ofc-section-inner max-w-4xl">
        <h2
          id={bundle.sectionId}
          className="scroll-mt-28 font-display text-2xl font-bold text-slate-900 md:text-2xl"
        >
          {bundle.title}
        </h2>
        <p className="mt-4 text-slate-700 leading-relaxed">{bundle.description}</p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <DownloadButton href={bundle.skillUrl} variant="primary" label="Télécharger le skill" />
          <a
            href={`#${bundle.firstStepAnchor}`}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#377CF3] bg-white px-5 py-3 text-[0.95rem] font-semibold text-[#377CF3] transition-colors hover:bg-[#D4E3FC]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
          >
            Suivre le tutoriel
            <ArrowRight size={18} aria-hidden />
          </a>
        </div>

        <div className="mt-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#377CF3]">
            Mode d&apos;emploi
          </p>
          <ol className="mt-4 space-y-3 list-decimal pl-5 marker:font-semibold marker:text-[#377CF3]">
            {bundle.installSteps.map((step) => (
              <li key={step} className="pl-1 text-slate-700 leading-relaxed">
                {step}
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-slate-600 leading-relaxed">
            Les menus et prérequis évoluent : vérifie la{' '}
            <a
              href={ANTHROPIC_SKILLS_DOCS_URL}
              className="font-medium text-[#377CF3] underline-offset-2 hover:underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              documentation officielle Anthropic sur les skills
            </a>{' '}
            (structure SKILL.md, archive ZIP, activation dans Personnaliser → Skills).
          </p>
        </div>

        <p
          role="note"
          className="mt-8 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm leading-relaxed text-slate-700"
        >
          {bundle.disclaimer}
        </p>
      </div>
    </section>
  );
}

function LotsExamplesSection({ lots }: { lots: TutoLotsExamples }) {
  return (
    <section
      className="border-t border-slate-200 bg-white ofc-band"
      aria-labelledby="exemples-doe-par-lot"
    >
      <div className="ofc-section-inner max-w-4xl">
        <h2
          id="exemples-doe-par-lot"
          className="scroll-mt-28 font-display text-2xl font-bold text-slate-900 md:text-2xl"
        >
          {lots.title}
        </h2>
        <div className="mt-8 space-y-8">
          {lots.lots.map((lot) => (
            <div key={lot.title}>
              <h3 className="font-display text-lg font-semibold text-slate-900 md:text-xl">
                {lot.title}
              </h3>
              <p className="mt-3 text-slate-700 leading-relaxed">{lot.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Page complète d'un tuto Ressource — reproduit fidèlement la mise en page du PDF source. */
export function TutoPage({ tuto }: { tuto: TutoData }) {
  const pdfUrl = pdfUrlFor(tuto);
  const downloadLabel = tuto.heroDownloadLabel ?? tutoDownloadLabel(tuto.pdfFile);
  const graph = buildRessourceTutoJsonLd(tuto);
  const heroAnchors = computeHeroLearnAnchorIds(tuto);
  const tutoPath = `${LINKS.ressources}/${tuto.slug}`;
  const maillage = getMaillageRessourceConfig(tutoPath);
  const enBref = getTutoEnBref(tuto.slug);

  return (
    <div className="ofc-editorial min-h-screen bg-white">
      <JsonLd id={`schema-tuto-${tuto.slug}`} data={graph} />

      {/* Hero */}
      <PublicHeroFrame labelledBy={`hero-${tuto.slug}`}>
        <div className={PUBLIC_HERO_INNER}>
          <div className={`${PUBLIC_HERO_GRID} items-start`}>
            <div className={PUBLIC_HERO_COPY}>
              <p className={PUBLIC_HERO_EYEBROW}>
                {tuto.eyebrow}
              </p>
              <h1
                id={`hero-${tuto.slug}`}
                className={PUBLIC_HERO_H1}
              >
                {tuto.title}
              </h1>
              {enBref ? (
                <EnBref>
                  {enBref.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </EnBref>
              ) : null}
              <p className={`${PUBLIC_HERO_LEAD} italic`}>{tuto.subtitle}</p>

              {/* Encadré bleu plein "CE QUE TU VAS APPRENDRE" */}
              <div className="mt-8 rounded-2xl bg-[#377CF3] p-6 text-white shadow-lg md:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/85">
                  Ce que tu vas apprendre
                </p>
                <ul className="mt-4 space-y-1">
                  {tuto.heroLearnPoints.map((p, idx) => {
                    const frag = heroAnchors[idx] ?? `intro-${tuto.slug}`;
                    return (
                      <li key={`${frag}-${idx}`}>
                        <a
                          href={`#${frag}`}
                          className="group flex gap-3 rounded-lg px-1 py-1.5 text-white/95 leading-relaxed transition-colors hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                          <ChevronRight
                            size={18}
                            className="mt-1 shrink-0 text-white transition-transform group-hover:translate-x-0.5"
                            strokeWidth={2.5}
                            aria-hidden
                          />
                          <span className="underline-offset-4 group-hover:underline">{p}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className={`${PUBLIC_HERO_ACTIONS} sm:items-center`}>
                <DownloadButton href={pdfUrl} variant="primary" label={downloadLabel} />
                <p className="text-sm text-slate-600">
                  Tutoriel gratuit — sans inscription
                  {tuto.pdfFile.toLowerCase().endsWith('.docx')
                    ? ', format Word.'
                    : ', format PDF.'}
                </p>
              </div>
              {tuto.skillBundle ? (
                <p className="mt-3 text-sm text-slate-600">
                  Base skill à personnaliser :{' '}
                  <a
                    href={`#${tuto.skillBundle.sectionId}`}
                    className="font-medium text-[#377CF3] underline-offset-2 hover:underline"
                  >
                    Compte rendu de chantier
                  </a>
                </p>
              ) : null}

              <div className="mt-8 flex items-center gap-4 border-t border-slate-200 pt-6">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-1 ring-slate-200">
                  <Image
                    src={PHOTOS.siteAvatar.src}
                    alt={PHOTOS.siteAvatar.alt}
                    fill
                    className="object-cover"
                    sizes="56px"
                  
                    quality={70}
                    loading="lazy"/>
                </div>
                <div className="text-sm">
                  <p className="font-semibold text-slate-900">Laure Olivié</p>
                  <p className="text-slate-600">
                    Formatrice IA × BTP — Laure Olivié
                  </p>
                </div>
              </div>
            </div>

            {tuto.heroImage ? (
              <figure className={`${PUBLIC_HERO_MEDIA} lg:sticky lg:top-28`}>
                <div
                  className={
                    tuto.heroImage.width > tuto.heroImage.height
                      ? PUBLIC_HERO_IMAGE_FRAME
                      : 'ofc-no-media-zoom overflow-hidden rounded-full shadow-[0_20px_50px_-24px_rgba(9,35,77,0.35)] ring-1 ring-[#DCE4EF]/80'
                  }
                >
                  <Image
                    src={tuto.heroImage.src}
                    alt={tuto.heroImage.alt}
                    width={tuto.heroImage.width}
                    height={tuto.heroImage.height}
                    className={`${
                      tuto.heroImage.width > tuto.heroImage.height ? 'ofc-media-zoom ' : ''
                    }h-auto w-full object-cover`}
                    sizes="(max-width: 1024px) 100vw, 420px"
                    priority
                  
                    quality={75}/>
                </div>
              </figure>
            ) : null}
          </div>
        </div>
      </PublicHeroFrame>

      <TrustLogosBand />

      {tuto.sommaireTable ? (
        <SommaireTableSection table={tuto.sommaireTable} pdfUrl={pdfUrl} />
      ) : null}

      {tuto.lotsExamples ? <LotsExamplesSection lots={tuto.lotsExamples} /> : null}

      {/* Section intro */}
      <section className="bg-[#F8FAFC] ofc-band" aria-labelledby={`intro-${tuto.slug}`}>
        <div className="ofc-section-inner max-w-4xl">
          <h2
            id={`intro-${tuto.slug}`}
            className="scroll-mt-28 font-display text-2xl font-bold text-slate-900 md:text-2xl"
          >
            {tuto.introTitle}
          </h2>
          <div>
            {tuto.introBlocks.map((b, idx) => (
              <Block key={idx} block={b} />
            ))}
          </div>
        </div>
      </section>

      {tuto.skillBundle ? <TutoSkillBundleSection bundle={tuto.skillBundle} /> : null}

      {/* Étapes */}
      <section className="ofc-band" aria-label="Étapes du tutoriel">
        <div className="ofc-section-inner max-w-4xl">
          {tuto.steps.map((s) => (
            <StepBlock key={s.number} step={s} />
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section
        className="border-t border-slate-200 bg-[#F8FAFC] ofc-band"
        aria-labelledby={`faq-${tuto.slug}`}
      >
        <div className="ofc-section-inner max-w-4xl">
          <h2
            id={`faq-${tuto.slug}`}
            className="font-display text-2xl font-bold text-slate-900 md:text-2xl"
          >
            {tuto.faqTitle}
          </h2>
          <div className="mt-8 space-y-8">
            {tuto.faq.map((it, idx) => (
              <div key={idx} className="border-b border-slate-200 pb-6 last:border-b-0">
                <h3 className="font-display text-lg font-semibold text-slate-900 md:text-xl">
                  {it.q}
                </h3>
                <p className="mt-3 font-medium text-slate-800 leading-relaxed">{it.a}</p>
                {it.aDetail ? (
                  <p className="mt-2 text-slate-700 leading-relaxed">{it.aDetail}</p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      {TUTO_RESSOURCE_FORMATION_MOE_SLUGS.has(tuto.slug) ? (
        <div className="ofc-section-inner max-w-4xl border-t border-slate-200 pt-8">
          <FormationAssocieeMoeLigne />
        </div>
      ) : null}

      {maillage ? (
        <MaillageRessourceFromConfig
          config={maillage}
          currentPath={tutoPath}
          excludeHrefs={[LINKS.financement]}
          layout="narrow"
        />
      ) : null}

      {/* CTA final */}
      <section
        className="border-t border-slate-200 bg-white ofc-band"
        aria-labelledby={`cta-${tuto.slug}`}
      >
        <div className="ofc-section-inner max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#377CF3]">
            {tuto.cta.eyebrow}
          </p>
          <h2
            id={`cta-${tuto.slug}`}
            className="mt-2 font-display text-2xl font-bold text-slate-900 md:text-[1.75rem]"
          >
            {tuto.cta.title}
          </h2>
          <p className="mt-3 italic text-slate-700 md:text-lg">{tuto.cta.subtitle}</p>

          <div className="mt-8 rounded-2xl bg-[#377CF3] p-7 text-white shadow-lg md:p-9">
            <p className="font-display text-lg font-bold md:text-xl">
              {tuto.cta.programTitle}
            </p>
            <ul className="mt-4 space-y-2.5">
              {tuto.cta.programItems.map((p, idx) => (
                <li key={idx} className="flex gap-3 text-white/95 leading-relaxed">
                  <ChevronRight
                    size={18}
                    className="mt-1 shrink-0 text-white"
                    strokeWidth={2.5}
                    aria-hidden
                  />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 grid gap-6 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h3 className="font-display text-xl font-bold text-[#377CF3]">Laure Olivié</h3>
              <p className="text-slate-700">Formatrice IA × BTP</p>
              <ul className="mt-3 space-y-1 text-sm">
                <li>
                  <Link
                    href={LINKS.home}
                    className="text-[#377CF3] hover:underline"
                  >
                    www.laureolivie.fr
                  </Link>
                </li>
                <li className="flex items-center gap-2 text-slate-700">
                  <Mail size={14} aria-hidden className="text-slate-400" />
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="hover:underline"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </li>
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-1 md:gap-3">
              <CtaStat
                value={formatNoteSatisfactionSur5()}
                label="Personnes formées"
              />
              <CtaStat value={FINANCEMENT_STAT_VAL} label={FINANCEMENT_STAT_LABEL} />
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {tuto.finalCtaLabel ? (
              <CtaVisio
                src={`ressources-tuto-${tuto.slug}-rdv`}
                data-cta="rdv"
                className={`${OFC_CTA_PRIMARY} inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-[0.95rem] font-semibold shadow-sm`}
              />
            ) : (
              <CtaButton
                origin={`ressources-tuto-${tuto.slug}-rdv`}
                className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-[0.95rem] font-semibold shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98]" />
            )}
            <DownloadButton
              href={pdfUrl}
              variant="outline"
              label={
                tuto.heroDownloadLabel
                  ? tuto.heroDownloadLabel.replace(/^Télécharger/, 'Re-télécharger')
                  : tuto.pdfFile.toLowerCase().endsWith('.docx')
                    ? 'Re-télécharger le Word'
                    : 'Re-télécharger le PDF'
              }
            />
          </div>

          <p className="mt-8 text-sm text-slate-600">
            Atelier en groupe — Qualiopi · financement possible selon éligibilité
            (Constructys / OPCO) ·{' '}
            <Link href={LINKS.financement} className="text-[#377CF3] hover:underline">
              voir le financement
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
