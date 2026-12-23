import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Download, Package } from 'lucide-react';
import { CtaDevis } from '@/components/CtaDevis';
import { CtaVisio } from '@/components/CtaVisio';
import { ExternalLinkAnchor } from '@/components/ExternalLink';
import { JsonLd } from '@/components/JsonLd';
import { FAQSection } from '@/components/landing/FAQSection';
import { ContentUpdatedLine } from '@/components/seo/ContentUpdatedLine';
import { SchemaHowTo } from '@/components/seo/SchemaHowTo';
import { RevealShell } from '@/components/motion/RevealShell';
import { SkillVsAgentDiagram } from '@/components/illustrations/SkillVsAgentDiagram';
import { LINKS } from '@/lib/internal-links';
import { contactDevisHref } from '@/lib/contact-href';
import { createPageMetadata, SITE_CONFIG } from '@/lib/seo';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import {
  PUBLIC_HERO_ACTIONS,
  PUBLIC_HERO_EYEBROW,
  PUBLIC_HERO_GRID,
  PUBLIC_HERO_H1,
  PUBLIC_HERO_IMAGE,
  PUBLIC_HERO_IMAGE_FRAME,
  PUBLIC_HERO_INNER,
  PUBLIC_HERO_LEAD,
} from '@/lib/public-hero-frame';
import {
  ANTHROPIC_SKILLS_DOCS,
  buildSkillsClaudeBtpPageJsonLd,
  SKILLS_CLAUDE_BTP_CARDS,
  SKILLS_CLAUDE_BTP_CONTROLES,
  SKILLS_CLAUDE_BTP_CONTENT_UPDATED_AT,
  SKILLS_CLAUDE_BTP_FAQ,
  SKILLS_CLAUDE_BTP_HERO_PHOTO,
  SKILLS_CLAUDE_BTP_IMAGE,
  SKILLS_CLAUDE_BTP_INSTALL_STEPS,
  SKILLS_CLAUDE_BTP_INTRO,
  SKILLS_CLAUDE_BTP_LICENSE_MENTION,
  SKILLS_CLAUDE_BTP_META,
  SKILLS_CLAUDE_BTP_PARCOURS,
  SKILLS_CLAUDE_BTP_PREPARER,
  SKILLS_VS_PROMPT_PROJET,
} from '@/lib/skills-claude-btp-content';

export const revalidate = 3600;

const PATH = LINKS.skillsClaudeBtp;
const BASE = SITE_CONFIG.url.replace(/\/$/, '');
const CANONICAL = `${BASE}${PATH}`;

const META_TITLE = SKILLS_CLAUDE_BTP_META.title;
const META_DESCRIPTION = SKILLS_CLAUDE_BTP_META.description;
const DEVIS_HREF = contactDevisHref({
  formation: 'maitriser-claude-ai-btp',
  src: 'skills-claude-btp',
});

export const metadata: Metadata = createPageMetadata({
  title: META_TITLE,
  titleAbsolute: META_TITLE,
  description: META_DESCRIPTION,
  descriptionFinal: true,
  path: PATH,
  appendAuthorSuffix: false,
  openGraphTitle: META_TITLE,
  openGraphDescription: META_DESCRIPTION,
  image: {
    url: SKILLS_CLAUDE_BTP_IMAGE.src,
    width: SKILLS_CLAUDE_BTP_IMAGE.width,
    height: SKILLS_CLAUDE_BTP_IMAGE.height,
    alt: SKILLS_CLAUDE_BTP_IMAGE.alt,
  },
});

const btnPack =
  'inline-flex min-h-12 w-full max-w-xl items-center justify-center gap-2 rounded-[8px] bg-[#377CF3] px-8 py-4 text-base font-semibold text-white shadow-[0_10px_28px_-10px_rgba(55,124,243,0.35)] transition-colors hover:bg-[#2d66d6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3] sm:text-lg';
const btnCard =
  'inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[8px] border border-[#377CF3] bg-white px-4 py-2.5 text-sm font-semibold text-[#377CF3] transition-colors hover:bg-[#EFF6FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]';
const linkClass =
  'font-medium text-[#377CF3] underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]';

const TOC = [
  { href: '#qu-est-ce-qu-un-skill', label: 'Qu’est-ce qu’un Skill' },
  { href: '#usages-btp', label: 'Six exemples BTP' },
  { href: '#tuto-importer', label: 'Créer et importer' },
  { href: '#quelle-solution', label: 'Quelle formation' },
  { href: '#faq', label: 'FAQ' },
] as const;

const pageJsonLd = buildSkillsClaudeBtpPageJsonLd({
  canonical: CANONICAL,
  metaTitle: META_TITLE,
  metaDescription: META_DESCRIPTION,
});

function parcoursHref(key: (typeof SKILLS_CLAUDE_BTP_PARCOURS)[number]['hrefKey']): string {
  return LINKS[key];
}

export default function SkillsClaudeBtpPage() {
  return (
    <div className="min-h-screen bg-white">
      <JsonLd id="schema-skills-claude-btp-page" data={pageJsonLd} />
      <SchemaHowTo
        name="Importer un skill Claude pour le BTP"
        description="Importer un skill Claude (.zip) sur claude.ai via Personnalisation → Compétences, puis l’utiliser en joignant un document métier BTP."
        totalTime="PT5M"
        steps={[...SKILLS_CLAUDE_BTP_INSTALL_STEPS]}
      />

      <PublicHeroFrame as="header">
        <div className={`${PUBLIC_HERO_INNER} ${PUBLIC_HERO_GRID} items-start`}>
          <div>
            <p className={PUBLIC_HERO_EYEBROW}>{SKILLS_CLAUDE_BTP_META.eyebrow}</p>
            <h1 className={PUBLIC_HERO_H1}>
              <PublicHeroTitleText title={SKILLS_CLAUDE_BTP_META.h1} />
            </h1>
            <ContentUpdatedLine
              date={SKILLS_CLAUDE_BTP_CONTENT_UPDATED_AT}
              className="mt-3 max-w-3xl text-xs text-slate-500"
            />
            <p className={`${PUBLIC_HERO_LEAD} max-w-3xl`}>{SKILLS_CLAUDE_BTP_INTRO.definition}</p>
            <ul className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-slate-700">
              <li className="rounded-full border border-slate-200 bg-white px-3 py-1.5">
                Présentiel · Île-de-France
              </li>
              <li className="rounded-full border border-slate-200 bg-white px-3 py-1.5">
                Organisme certifié Qualiopi
              </li>
              <li className="rounded-full border border-slate-200 bg-white px-3 py-1.5">
                Relecture humaine obligatoire
              </li>
            </ul>
            <div className={PUBLIC_HERO_ACTIONS}>
              <CtaVisio src="skills-claude-btp-hero" />
              <CtaDevis href={DEVIS_HREF} variant="secondary" />
            </div>
            <p className="mt-3 text-sm text-slate-600">
              <a href="#usages-btp" className={linkClass}>
                Voir les six exemples BTP
              </a>
              {' · '}
              <a href="#tuto-importer" className={linkClass}>
                Comment créer et importer un Skill
              </a>
            </p>
            <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-slate-700">
              <p>{SKILLS_CLAUDE_BTP_INTRO.contexte}</p>
              <p>{SKILLS_CLAUDE_BTP_INTRO.auteur}</p>
            </div>
          </div>
          <figure className={`${PUBLIC_HERO_IMAGE_FRAME} ofc-no-media-zoom bg-white`}>
            <Image
              src={SKILLS_CLAUDE_BTP_HERO_PHOTO.src}
              alt={SKILLS_CLAUDE_BTP_HERO_PHOTO.alt}
              width={SKILLS_CLAUDE_BTP_HERO_PHOTO.width}
              height={SKILLS_CLAUDE_BTP_HERO_PHOTO.height}
              className={`${PUBLIC_HERO_IMAGE} h-auto`}
              sizes="(max-width: 768px) 100vw, 420px"
              priority
            />
            <figcaption className="border-t border-slate-100 px-3 py-2 text-xs text-slate-500">
              Documents chantier et consignes métier : le Skill structure, le professionnel valide.
            </figcaption>
          </figure>
        </div>
      </PublicHeroFrame>

      <nav className="border-b border-slate-200 bg-white" aria-label="Sommaire de la page">
        <div className="mx-auto flex max-w-5xl gap-2 overflow-x-auto ofc-px py-3">
          {TOC.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 rounded-full border border-slate-200 bg-[#F2F2F2] px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#377CF3] hover:text-[#377CF3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      <main>
        <section
          id="qu-est-ce-qu-un-skill"
          className="mx-auto max-w-5xl ofc-px py-12 md:py-14"
          aria-labelledby="definition-skill-heading"
        >
          <RevealShell>
            <h2
              id="definition-skill-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-900 md:text-3xl"
            >
              Qu’est-ce qu’un Skill Claude ?
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700">
              Pour automatiser les tâches administratives BTP sans tout retaper, il faut
              distinguer trois notions. Sources officielles Anthropic&nbsp;:{' '}
              <ExternalLinkAnchor href={ANTHROPIC_SKILLS_DOCS.overview.href} className={linkClass}>
                {ANTHROPIC_SKILLS_DOCS.overview.label}
              </ExternalLinkAnchor>
              {' · '}
              <ExternalLinkAnchor href={ANTHROPIC_SKILLS_DOCS.explained.href} className={linkClass}>
                {ANTHROPIC_SKILLS_DOCS.explained.label}
              </ExternalLinkAnchor>
              .
            </p>
          </RevealShell>
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {SKILLS_VS_PROMPT_PROJET.map((item) => (
              <li
                key={item.term}
                className="rounded-2xl border border-slate-200 bg-[#F7F9FC] p-5 shadow-sm transition-shadow hover:shadow-ofc-card-hover"
              >
                <h3 className="font-display text-base font-bold text-slate-900">{item.term}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{item.text}</p>
              </li>
            ))}
          </ul>
          <SkillVsAgentDiagram className="mt-8" />
          <p className="mt-6 text-sm leading-relaxed text-slate-600">
            Pour installer l’environnement Claude (Projets, Skills, connecteurs) côté BTP,
            consultez aussi le{' '}
            <Link href={LINKS.guideClaudeBtpOfc} className={linkClass}>
              guide Claude BTP — Projets, Skills et connecteurs
            </Link>
            . Méthode et modèles côté ChatGPT&nbsp;:{' '}
            <Link href={LINKS.skillsChatgptBtp} className={linkClass}>
              Skills ChatGPT pour le BTP
            </Link>
            . Tutoriel SKILL.md&nbsp;:{' '}
            <Link href={LINKS.ressourcesCreerSkillChatgptClaudeBtp} className={linkClass}>
              créer un skill ChatGPT et Claude
            </Link>
            .
          </p>
        </section>

        <section
          id="usages-btp"
          className="scroll-mt-28 border-y border-slate-200 bg-[#F2F2F2]"
          aria-labelledby="usages-heading"
        >
          <div className="mx-auto max-w-5xl ofc-px py-12 md:py-16">
            <h2
              id="usages-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-900 md:text-3xl"
            >
              Quels usages pour une entreprise du BTP ?
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
              Six Skills Claude BTP prêts à importer — exemples pédagogiques à adapter à vos
              méthodes. Complétez les zones métier de votre entreprise. Catalogue élargi&nbsp;:{' '}
              <Link href={LINKS.bibliothequeSkills} className={linkClass}>
                bibliothèque de skills Claude BTP
              </Link>
              .
            </p>

            <ul className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
              {SKILLS_CLAUDE_BTP_CARDS.map((skill) => (
                <li
                  key={skill.slug}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-ofc-card-hover md:p-6"
                >
                  <h3 className="font-display text-lg font-bold text-slate-900">{skill.label}</h3>
                  <p className="mt-1 font-mono text-xs text-slate-500">{skill.title}</p>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-[#377CF3]">
                    {skill.metier}
                  </p>
                  <dl className="mt-4 flex-1 space-y-3 text-sm leading-relaxed text-slate-700">
                    <div>
                      <dt className="font-semibold text-slate-900">Document fourni</dt>
                      <dd className="mt-0.5">{skill.document}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-900">Tâche confiée</dt>
                      <dd className="mt-0.5">{skill.tache}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-900">Résultat attendu</dt>
                      <dd className="mt-0.5">{skill.resultat}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-900">Vérification humaine</dt>
                      <dd className="mt-0.5">{skill.verification}</dd>
                    </div>
                  </dl>
                  <a href={`/skills/${skill.slug}.zip`} className={`${btnCard} mt-5`} download>
                    <Download size={16} aria-hidden />
                    Télécharger
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-8 max-w-3xl text-sm leading-relaxed text-slate-600">
              {SKILLS_CLAUDE_BTP_LICENSE_MENTION}
            </p>

            <div id="pack-complet" className="mt-10 flex justify-center scroll-mt-28">
              <a href={LINKS.skillsClaudeBtpPackComplet} className={btnPack} download>
                <Package size={22} aria-hidden />
                Télécharger le pack complet
              </a>
            </div>
          </div>
        </section>

        <section id="tuto-importer" className="scroll-mt-28" aria-labelledby="installer-heading">
          <div className="mx-auto max-w-5xl ofc-px py-12 md:py-16">
            <h2
              id="installer-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-900 md:text-3xl"
            >
              Comment créer et utiliser un Skill ?
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
              Pour créer un Skill Claude à partir de vos consignes, partez d’une tâche
              répétitive, rédigez les étapes dans un SKILL.md, testez sur un vrai document,
              puis ajustez. Pour démarrer vite, importez l’un des .zip ci-dessus.
            </p>

            <ol className="mt-8 space-y-4">
              {SKILLS_CLAUDE_BTP_INSTALL_STEPS.map((step, index) => (
                <li
                  key={step.name}
                  className="flex gap-4 rounded-2xl border border-slate-200 bg-[#F7F9FC] p-5"
                >
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#377CF3] font-display text-lg font-bold text-white"
                    aria-hidden
                  >
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold text-slate-900">{step.name}</p>
                    <p className="mt-1 text-base leading-relaxed text-slate-700">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-6 text-sm leading-relaxed text-slate-600">
              Vue d’ensemble Claude côté bâtiment&nbsp;:{' '}
              <Link href={LINKS.claudeAiBtp} className={linkClass}>
                Claude AI pour le BTP
              </Link>
              .
            </p>
          </div>
        </section>

        <section
          id="preparer-documents"
          className="border-y border-slate-200 bg-[#F2F2F2]"
          aria-labelledby="preparer-heading"
        >
          <div className="mx-auto max-w-5xl ofc-px py-12 md:py-14">
            <h2
              id="preparer-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-900 md:text-3xl"
            >
              Quels documents et consignes préparer ?
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
              Avant de créer un Skill Claude ou d’adapter un exemple, rassemblez&nbsp;:
            </p>
            <ul className="mt-6 space-y-3">
              {SKILLS_CLAUDE_BTP_PREPARER.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-slate-700 md:text-base"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#377CF3]" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-slate-600">
              Méthode courte&nbsp;: choisir une tâche → définir les consignes → tester → ajuster.
              L’IA prépare, le conducteur de travaux ou le référent métier valide.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-5xl ofc-px py-12 md:py-14" aria-labelledby="controles-heading">
          <div
            role="note"
            className="rounded-2xl border-2 border-[#377CF3]/25 bg-[#EFF6FF] p-6 md:p-8"
          >
            <h2
              id="controles-heading"
              className="font-display text-xl font-bold text-slate-900 md:text-2xl"
            >
              Quels contrôles effectuer sur les résultats ?
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700 md:text-base">
              {SKILLS_CLAUDE_BTP_CONTROLES.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#377CF3]" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="quelle-solution"
          className="scroll-mt-28 border-y border-slate-200 bg-[#F7F9FC]"
          aria-labelledby="solution-heading"
        >
          <div className="mx-auto max-w-5xl ofc-px py-12 md:py-16">
            <h2
              id="solution-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-900 md:text-3xl"
            >
              Quelle solution correspond à votre besoin ?
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
              Cette page sert à tester des Skills Claude. Pour former une équipe, choisissez la
              fiche catalogue adaptée — présentiel en Île-de-France, sessions collectives ou intra.
            </p>
            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {SKILLS_CLAUDE_BTP_PARCOURS.map((item) => (
                <li
                  key={item.title}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <h3 className="font-display text-lg font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{item.text}</p>
                  {'anchor' in item && item.anchor ? (
                    <a href={item.anchor} className={`${linkClass} mt-4 text-sm`}>
                      {item.cta}
                    </a>
                  ) : (
                    <Link href={parcoursHref(item.hrefKey)} className={`${linkClass} mt-4 text-sm`}>
                      {item.cta}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <FAQSection
          items={SKILLS_CLAUDE_BTP_FAQ}
          title="Questions fréquentes — Skills Claude BTP"
          subtitle="Import, confidentialité, licence CC BY 4.0 et choix de formation."
          id="faq"
          className="border-t border-slate-200 bg-white py-12 md:py-14"
        />

        <section className="border-t border-slate-200 bg-[#377CF3]" aria-labelledby="cta-formations-heading">
          <div className="mx-auto max-w-5xl ofc-px py-12 text-center md:py-16">
            <h2
              id="cta-formations-heading"
              className="font-display text-2xl font-bold text-white md:text-3xl"
            >
              Former votre équipe aux Skills Claude
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/95 md:text-lg">
              Session collective ou intra en présentiel en Île-de-France. Prise en charge
              OPCO (Atlas, Constructys, OPCO EP) selon éligibilité. Organisme certifié Qualiopi.
            </p>
            <div className="mt-8 flex justify-center">
              <CtaVisio
                src="skills-claude-btp-fin"
                className="!bg-white !text-[#377CF3] hover:!bg-slate-50"
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
