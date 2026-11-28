import Image from 'next/image';
import Link from 'next/link';
import { Check, HardHat } from 'lucide-react';
import { CtaDevis } from '@/components/CtaDevis';
import { GuideChatgptBtpDownloadCard } from '@/components/guides/GuideChatgptBtpDownloadCard';
import { GuidePromptsList } from '@/components/guides/GuidePromptsList';
import { MaillageRessourceFromConfig } from '@/app/components/MaillageRessource';
import { RdvLink } from '@/components/RdvLink';
import { GUIDE_CONDUCTEUR_PROMPTS } from '@/lib/guides-conducteur-btp-prompts';
import {
  GUIDE_CHATGPT_BTP_A_RETENIR,
  GUIDE_CHATGPT_BTP_AUTHOR_BIO,
  GUIDE_CHATGPT_BTP_AVANT_APRES,
  GUIDE_CHATGPT_BTP_CHECKLIST,
  GUIDE_CHATGPT_BTP_EDITIONS_ANTERIEURES,
  GUIDE_CHATGPT_BTP_EN_BREF,
  GUIDE_CHATGPT_BTP_FEATURES,
  GUIDE_CHATGPT_BTP_FAQ,
  GUIDE_CHATGPT_BTP_RESSOURCES_LINKS,
  GUIDE_CHATGPT_BTP_SOMMAIRE_PDF,
  GUIDE_CHATGPT_BTP_STATS,
  GUIDE_CHATGPT_BTP_V9_NOUVEAUTES,
  GUIDE_CHATGPT_BTP_WEB_SOMMAIRE,
} from '@/lib/guide-chatgpt-btp-landing-content';
import { LINKS } from '@/lib/internal-links';
import { getMaillageRessourceConfig } from '@/lib/maillage-ressources';
import { PHOTOS } from '@/lib/photos';
import { SCHEMA_LINKEDIN_PROFILE_URL } from '@/lib/schema-constants';
import { siteGuideOgAlt } from '@/lib/schema/guide';
import { GUIDES, formatSiteGuideDateFr, SITE } from '@/lib/site-config';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { formatNoteSatisfactionAffichageComplet } from '@/lib/data/indicateurs-resultats';

const guide = GUIDES.chatgpt;
const PATH = guide.path;
const H1 = `${guide.title} : ${guide.subtitle}`;

const HERO_BENEFITS = [
  GUIDE_CHATGPT_BTP_A_RETENIR[0],
  GUIDE_CHATGPT_BTP_A_RETENIR[1],
  'Dix prompts métier prêts à copier pour les livrables récurrents.',
] as const;

export function GuideChatgptBtpLandingPage() {
  const maillage = getMaillageRessourceConfig(PATH);
  const authorLine = `Par ${SITE.marque} et l’équipe ${SITE.raisonSociale} · Mis à jour le ${formatSiteGuideDateFr(guide.dateModified)} · ${guide.pages} pages · ${guide.version}`;

  return (
    <div className="ofc-editorial min-h-screen bg-white" style={{ color: '#1A1A1A' }}>
      <section className="bg-[#377CF3] text-white" aria-labelledby="hero-guide-chatgpt-btp">
        <div className="ofc-section-inner grid gap-10 py-10 md:items-start md:gap-12 md:py-12 lg:grid-cols-2">
          <div className="min-w-0">
            <p className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
              Guide gratuit — Édition V9
            </p>
            <h1
              id="hero-guide-chatgpt-btp"
              className="mt-4 font-display text-2xl font-bold leading-tight md:text-2xl lg:text-2xl"
            >
              {H1}
            </h1>
            <p className="mt-5 max-w-none text-lg leading-relaxed text-white/95 lg:max-w-[42rem] xl:max-w-none">
              Prompts, projets, skills, Espace partagé, plugins, mode Work et tâches planifiées : des exemples tirés
              de nos formations en entreprise pour gagner du temps sur le chantier.
            </p>
            <p className="mt-3 text-sm text-white/85">{authorLine}</p>
            <ul className="mt-8 space-y-3 text-base">
              {HERO_BENEFITS.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check className="mt-0.5 h-6 w-6 shrink-0 text-white" strokeWidth={2} aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex min-w-0 flex-col gap-6 lg:sticky lg:top-24 xl:top-28">
            <figure className="mx-auto w-full max-w-[280px] lg:mx-0 lg:max-w-[320px]">
              <div className="overflow-hidden rounded-full shadow-[0_20px_48px_-16px_rgba(0,0,0,0.25)] ring-4 ring-white/30">
                <Image
                  src={guide.ogImageWebp}
                  alt={siteGuideOgAlt(guide)}
                  width={1200}
                  height={630}
                  className="h-auto w-full object-cover"
                  sizes="(max-width: 1024px) 280px, 320px"
                  priority
                  quality={75}
                />
              </div>
            </figure>
            <GuideChatgptBtpDownloadCard />
          </div>
        </div>
      </section>

      <section className="py-10 md:py-12" aria-labelledby="en-bref-guide-chatgpt">
        <div className="ofc-section-inner">
          <div className="rounded-xl border border-slate-200 bg-[#F2F2F2] px-5 py-4">
            <h2 id="en-bref-guide-chatgpt" className="text-sm font-semibold uppercase tracking-wide text-[#377CF3]">
              En bref
            </h2>
            <p className="mt-2 text-base leading-relaxed text-slate-800">{GUIDE_CHATGPT_BTP_EN_BREF}</p>
          </div>
        </div>
      </section>

      <section className="pb-6 md:pb-8" aria-labelledby="guide-sommaire-web">
        <div className="ofc-section-inner">
          <nav className="rounded-xl border border-slate-200 bg-white p-5" aria-labelledby="guide-sommaire-web">
            <h2 id="guide-sommaire-web" className="font-display text-lg font-bold text-slate-900">
              Sommaire de la page
            </h2>
            <ol className="mt-3 list-decimal space-y-1 pl-5 text-base">
              {GUIDE_CHATGPT_BTP_WEB_SOMMAIRE.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className={OFC_LINK}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      <section className="pb-10 md:pb-12" aria-labelledby="contenu">
        <div className="ofc-section-inner">
          <h2 id="contenu" className="scroll-mt-24 font-display text-2xl font-bold text-slate-900 md:text-2xl">
            Que contient le guide ChatGPT BTP ?
          </h2>
          <div className="mt-6 xl:grid xl:grid-cols-2 xl:gap-x-12 xl:gap-y-6">
            <p className="leading-relaxed text-slate-700">
              Vous y trouvez la prise en main (Chat et Work), la méthode CRAFT, une démonstration de compte rendu, dix
              prompts chantier, puis projets, skills, Espace partagé, plugins, navigation assistée, application de
              bureau, Codex et usages dans Excel, Word et PowerPoint.
            </p>
            <p className="mt-4 leading-relaxed text-slate-700 xl:mt-0">
              Des chapitres dédiés couvrent la sécurité des données, le RGPD, un comparatif Claude / ChatGPT, les grilles
              tarifaires relevées fin novembre 2026 et un plan sur 30 jours pour installer des routines fiables dans
              l&apos;équipe travaux.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b bg-[#F2F2F2] ofc-band" aria-labelledby="why-guide-chatgpt">
        <div className="ofc-section-inner">
          <h2 id="why-guide-chatgpt" className="font-display text-2xl font-bold md:text-2xl">
            Pourquoi ce guide ?
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GUIDE_CHATGPT_BTP_STATS.map((c) => (
              <div key={c.k} className="rounded-2xl border-2 border-[#377CF3] bg-white p-5 shadow-sm">
                <p className="font-display text-2xl font-bold text-[#377CF3]">{c.k}</p>
                <p className="mt-2 text-sm text-slate-700">{c.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ofc-band" aria-labelledby="nouveautes-v9-chatgpt">
        <div className="ofc-section-inner">
          <h2 id="nouveautes-v9-chatgpt" className="font-display text-2xl font-bold md:text-2xl">
            Nouveautés de la version 9
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {GUIDE_CHATGPT_BTP_V9_NOUVEAUTES.map((t) => (
              <div key={t} className="rounded-2xl p-6" style={{ backgroundColor: '#D4E3FC' }}>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#377CF3]">Nouveau en V9</p>
                <p className="mt-2 font-medium text-slate-900">{t}</p>
              </div>
            ))}
            {GUIDE_CHATGPT_BTP_EDITIONS_ANTERIEURES.map((t) => (
              <div key={t} className="rounded-2xl border border-slate-200 bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Déjà au cœur du guide</p>
                <p className="mt-2 font-medium text-slate-800">{t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-[#F8FAFC] ofc-band" aria-labelledby="fonctionnalites-chatgpt">
        <div className="ofc-section-inner">
          <h2 id="fonctionnalites-chatgpt" className="font-display text-2xl font-bold md:text-2xl">
            Les fonctionnalités de ChatGPT appliquées au BTP
          </h2>
          <p className="mt-3 max-w-3xl text-slate-600">Synthèse alignée sur le chapitre « La boîte à outils ChatGPT » du PDF.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {GUIDE_CHATGPT_BTP_FEATURES.map((row) => (
              <article key={row.name} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="font-display text-lg font-semibold text-slate-900">{row.name}</h3>
                <p className="mt-2 text-slate-700">{row.usage}</p>
                <p className="mt-3 text-xs text-slate-500">{row.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ofc-band" aria-labelledby="sommaire-pdf-chatgpt">
        <div className="ofc-section-inner">
          <h2 id="sommaire-pdf-chatgpt" className="font-display text-2xl font-bold md:text-2xl">
            Sommaire du guide PDF
          </h2>
          <p className="mt-3 max-w-3xl text-slate-600">
            Numéros de page du fichier « guide-chatgpt-btp-conducteur-de-travaux.pdf » (V9).
          </p>
          <div className="mt-10 space-y-10">
            {GUIDE_CHATGPT_BTP_SOMMAIRE_PDF.map((bloc) => (
              <div key={bloc.rubrique}>
                <h3 className="font-display text-lg font-bold text-slate-900">{bloc.rubrique}</h3>
                <ul className="mt-4 space-y-3">
                  {bloc.items.map((item) => (
                    <li
                      key={`${bloc.rubrique}-${item.page}`}
                      className="rounded-2xl border border-slate-200 bg-[#F2F2F2] p-5 text-sm text-slate-700"
                    >
                      <span className="font-semibold text-[#377CF3]">p. {item.page}</span>
                      {' — '}
                      {item.label}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="prompts-chantier"
        className="scroll-mt-24 border-y border-slate-200 bg-white ofc-band"
        aria-labelledby="prompts-heading"
      >
        <div className="ofc-section-inner">
          <h2 id="prompts-heading" className="font-display text-2xl font-bold md:text-2xl">
            Les 10 prompts du guide
          </h2>
          <p className="mt-3 max-w-3xl text-slate-600">
            Remplacez les [crochets], joignez vos pièces, relisez chaque sortie avant envoi.
          </p>
          <GuidePromptsList prompts={GUIDE_CONDUCTEUR_PROMPTS} variant="landing" />
        </div>
      </section>

      <section className="ofc-band" aria-labelledby="exemple-cr-chatgpt">
        <div className="ofc-section-inner">
          <h2 id="exemple-cr-chatgpt" className="font-display text-2xl font-bold md:text-2xl">
            Démonstration : compte rendu de chantier
          </h2>
          <p className="mt-3 max-w-3xl text-slate-600">
            Illustration alignée sur l&apos;exemple fictif du PDF (chantier « Groupe scolaire des Tilleuls »).
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-[#F2F2F2] p-6">
              <p className="text-sm font-semibold text-slate-500">Avant</p>
              <p className="mt-3 text-slate-800 leading-relaxed">{GUIDE_CHATGPT_BTP_AVANT_APRES.avant}</p>
            </div>
            <div className="rounded-2xl border-2 border-[#377CF3] bg-white p-6 shadow-sm">
              <p className="text-sm font-semibold text-[#377CF3]">Après — avec vigilance</p>
              <p className="mt-3 text-slate-800 leading-relaxed">{GUIDE_CHATGPT_BTP_AVANT_APRES.apres}</p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="piege"
        className="scroll-mt-24 border-y border-slate-200 bg-[#F8FAFC] ofc-band"
        aria-labelledby="piege-title"
      >
        <div className="ofc-section-inner max-w-3xl">
          <h2 id="piege-title" className="font-display text-2xl font-bold md:text-2xl">
            Le piège à connaître : relire chaque ligne
          </h2>
          <p className="mt-4 leading-relaxed text-slate-700">
            Dans la démonstration du guide, ChatGPT ajoute parfois une action qui ne figurait pas dans vos notes —
            formulation plausible, mais fausse. La relecture ligne par ligne reste obligatoire : validez les faits, les
            dates, les entreprises citées et les réserves avant tout envoi ou archivage dans le dossier chantier.
          </p>
        </div>
      </section>

      <section
        id="prudence"
        className="scroll-mt-24 ofc-band"
        aria-labelledby="prudence-title"
      >
        <div className="ofc-section-inner max-w-3xl">
          <h2 id="prudence-title" className="font-display text-2xl font-bold md:text-2xl">
            Les règles de prudence
          </h2>
          <p className="mt-4 text-slate-700 leading-relaxed">
            Comptes entreprise, interdiction des pièces confidentielles non anonymisées, double contrôle des montants ou
            des délais, vérification des références réglementaires : ces règles valent pour chaque livrable IA, du
            courrier à la synthèse de CCTP.
          </p>
          <h3 className="mt-8 font-display text-lg font-bold text-slate-900">Checklist « Es-tu sûr ? »</h3>
          <ul className="mt-4 space-y-3">
            {GUIDE_CHATGPT_BTP_CHECKLIST.map((item) => (
              <li key={item} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4 text-slate-800">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#377CF3]" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="a-retenir" className="scroll-mt-24 ofc-band border-t border-slate-200 bg-white" aria-labelledby="a-retenir-title">
        <div className="ofc-section-inner max-w-3xl">
          <h2 id="a-retenir-title" className="font-display text-2xl font-bold md:text-2xl">
            À retenir
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-700">
            {GUIDE_CHATGPT_BTP_A_RETENIR.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="pour-qui"
        className="scroll-mt-24 border-t border-slate-200 bg-white ofc-band"
        aria-labelledby="pour-qui-title"
      >
        <div className="ofc-section-inner">
          <h2 id="pour-qui-title" className="font-display text-2xl font-bold md:text-2xl">
            Pour qui est ce guide ?
          </h2>
          <div className="mt-8 flex gap-4 rounded-2xl border border-slate-200 bg-[#F2F2F2] p-5 md:max-w-2xl">
            <HardHat className="h-10 w-10 shrink-0 text-[#377CF3]" strokeWidth={1.5} aria-hidden />
            <p className="text-slate-700 leading-relaxed">
              Conducteurs de travaux, chefs de chantier, chargés d&apos;affaires, assistants travaux et dirigeants de PME du
              BTP qui structurent leurs échanges écrits (MOE, MOA, entreprises) sans déléguer la responsabilité des
              contenus. Le guide reste accessible : consignes en français, captures d&apos;écran, aucune ligne de code.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-[#F2F2F2] ofc-band" aria-labelledby="about-laure-chatgpt">
        <div className="ofc-section-inner grid gap-10 md:grid-cols-[200px_1fr] md:items-center">
          <div className="relative mx-auto aspect-square w-full max-w-[200px] overflow-hidden rounded-2xl border border-slate-200 shadow-md">
            <Image
              src={PHOTOS.siteAvatar.src}
              alt={PHOTOS.siteAvatar.alt}
              width={400}
              height={400}
              className="h-full w-full object-cover"
              sizes="200px"
              loading="lazy"
              quality={70}
            />
          </div>
          <div>
            <h2 id="about-laure-chatgpt" className="font-display text-2xl font-bold md:text-2xl">
              Qui est Laure Olivié ?
            </h2>
            <p className="mt-4 text-slate-700 leading-relaxed">
              Formatrice IA spécialisée BTP — Laure Olivié, organisme certifié Qualiopi. Sessions avec la FFB, le CNAM et
              de nombreuses PME du bâtiment en Île-de-France.
            </p>
            <p className="mt-3 font-semibold text-slate-900">
              {formatNoteSatisfactionAffichageComplet()} · Qualiopi · Constructys
            </p>
            <p className="mt-4 text-sm font-medium text-slate-600">Références : FFB · CNAM</p>
          </div>
        </div>
      </section>

      <section
        id="auteur"
        className="scroll-mt-24 ofc-band"
        aria-labelledby="guide-author"
      >
        <div className="ofc-section-inner max-w-3xl rounded-xl border border-slate-200 bg-white p-6">
          <h2 id="guide-author" className="font-display text-xl font-bold text-slate-900">
            Qui a écrit ce guide ?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700">{GUIDE_CHATGPT_BTP_AUTHOR_BIO}</p>
        </div>
      </section>

      <section
        id="formation"
        className="scroll-mt-24 ofc-band border-t border-slate-200"
        aria-labelledby="formation-chatgpt"
      >
        <div className="ofc-section-inner">
          <h2 id="formation-chatgpt" className="font-display text-2xl font-bold md:text-2xl">
            Se former en présentiel en Île-de-France
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-700">
            Pour aller au-delà du PDF, la formation{' '}
            <Link href={LINKS.formationConduiteTravauxSuiviChantier} className={OFC_LINK}>
              IA et conduite de travaux
            </Link>{' '}
            et le catalogue OFC permettent de pratiquer en présentiel en Île-de-France sur vos dossiers anonymisés —
            Débutant, Avancé et Approfondi, inter ou intra. Prise en charge OPCO/Constructys selon éligibilité.
          </p>
          <p className="mt-4 text-slate-700">
            Parcourir toutes les sessions sur{' '}
            <Link href={LINKS.formations} className={OFC_LINK}>
              la page formations
            </Link>
            .
          </p>
          <ul className="mt-6 list-disc space-y-2 pl-5 text-slate-700">
            <li>Présentiel inter-entreprises et intra-entreprise dans les locaux de l&apos;entreprise — Île-de-France.</li>
            <li>Prise en charge OPCO/Constructys selon éligibilité.</li>
          </ul>
          <div className="mt-8 flex flex-col flex-wrap gap-3 sm:flex-row">
            <Link
              href={LINKS.formations}
              className="inline-flex min-h-11 items-center justify-center rounded-[8px] bg-[#377CF3] px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-[#2f6bd4]"
            >
              Découvrir les formations
            </Link>
            <CtaDevis variant="secondary" className="inline-flex min-h-11 items-center justify-center rounded-[8px] px-6 py-3 text-base font-semibold" />
            <RdvLink
              origin="ressources-guide-chatgpt-btp-formation-rdv"
              variant="secondary"
              className="inline-flex min-h-11 items-center justify-center rounded-[8px] px-6 py-3 text-base font-semibold"
            />
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 ofc-band" aria-labelledby="faq-guide-chatgpt">
        <div className="ofc-section-inner max-w-3xl">
          <h2 id="faq-guide-chatgpt" className="font-display text-2xl font-bold">
            Questions fréquentes
          </h2>
          <ul className="mt-8 space-y-6">
            {GUIDE_CHATGPT_BTP_FAQ.map((item) => (
              <li key={item.question} className="border-b border-slate-200 pb-6">
                <p className="font-semibold text-slate-900">{item.question}</p>
                {item.question === 'Existe-t-il le même guide pour Claude ?' ? (
                  <p className="mt-2 text-slate-600">
                    Oui :{' '}
                    <Link href={LINKS.guideClaudeBtpConducteur} className={OFC_LINK}>
                      le guide Claude BTP
                    </Link>
                    .
                  </p>
                ) : (
                  <p className="mt-2 text-slate-600">{item.answer}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="historique" className="scroll-mt-24 ofc-band border-t border-slate-200 bg-white" aria-labelledby="guide-changelog">
        <div className="ofc-section-inner max-w-3xl">
          <h2 id="guide-changelog" className="font-display text-xl font-bold text-slate-900">
            Historique des mises à jour
          </h2>
          <ul className="mt-4 space-y-3 text-base text-slate-700">
            {guide.changelog.map((entry) => (
              <li key={`${entry.date}-${entry.text.slice(0, 24)}`}>
                <time dateTime={entry.date}>{formatSiteGuideDateFr(entry.date)}</time>
                {' — '}
                {entry.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {maillage ? (
        <MaillageRessourceFromConfig
          config={maillage}
          currentPath={PATH}
          excludeHrefs={[LINKS.ressourcesTutos, LINKS.formations]}
        />
      ) : null}

      <section className="ofc-band border-t border-slate-200 bg-white" aria-labelledby="ressources-complementaires-chatgpt">
        <div className="ofc-section-inner max-w-3xl">
          <h2 id="ressources-complementaires-chatgpt" className="font-display text-xl font-bold text-slate-900">
            Ressources complémentaires
          </h2>
          <ul className="mt-4 space-y-2 text-base">
            {GUIDE_CHATGPT_BTP_RESSOURCES_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={OFC_LINK}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-[#377CF3] py-12 text-center text-white">
        <div className="mx-auto max-w-2xl px-4">
          <h2 className="font-display text-xl font-bold md:text-2xl">
            Vous souhaitez intégrer ChatGPT dans votre entreprise du BTP ?
          </h2>
          <p className="mt-3 text-white/95">
            Échangeons sur vos besoins et vos cas d&apos;usage métier pour construire une formation adaptée à vos
            équipes.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <RdvLink
              origin="ressources-guide-chatgpt-btp-contact-rdv-page-calendly"
              variant="unstyled"
              className="inline-flex rounded-xl bg-white px-6 py-3 font-semibold text-[#377CF3] shadow-sm hover:bg-[#F2F2F2]"
            />
            <CtaDevis
              variant="secondary"
              className="inline-flex rounded-xl border-2 border-white bg-transparent px-6 py-3 font-semibold text-white hover:bg-white/10"
            />
          </div>
        </div>
      </section>

      <div className="ofc-section-inner py-8 text-center text-sm text-slate-500">
        <Link href={SCHEMA_LINKEDIN_PROFILE_URL} className="text-[#377CF3] hover:underline">
          LinkedIn — Laure Olivié
        </Link>
        {' · '}
        <Link href={LINKS.contact} className="text-[#377CF3] hover:underline">
          Demander un devis
        </Link>
      </div>
    </div>
  );
}