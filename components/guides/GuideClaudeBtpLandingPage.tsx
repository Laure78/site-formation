import Image from 'next/image';
import Link from 'next/link';
import {
  Briefcase,
  Building2,
  Check,
  ClipboardList,
  HardHat,
  UserCog,
  Users,
} from 'lucide-react';
import { CtaDevis } from '@/components/CtaDevis';
import { GuideClaudeBtpDownloadCard } from '@/components/guides/GuideClaudeBtpDownloadCard';
import { GuidePromptsList } from '@/components/guides/GuidePromptsList';
import { MaillageRessourceFromConfig } from '@/app/components/MaillageRessource';
import { RdvLink } from '@/components/RdvLink';
import { GUIDE_CONDUCTEUR_PROMPTS } from '@/lib/guides-conducteur-btp-prompts';
import {
  GUIDE_CLAUDE_BTP_AUDIENCE,
  GUIDE_CLAUDE_BTP_CHECKLIST,
  GUIDE_CLAUDE_BTP_EDITIONS_ANTERIEURES,
  GUIDE_CLAUDE_BTP_EN_BREF,
  GUIDE_CLAUDE_BTP_FAQ,
  GUIDE_CLAUDE_BTP_FEATURES,
  GUIDE_CLAUDE_BTP_RESSOURCES_LINKS,
  GUIDE_CLAUDE_BTP_SOMMAIRE,
  GUIDE_CLAUDE_BTP_STATS,
  GUIDE_CLAUDE_BTP_V9_NOUVEAUTES,
} from '@/lib/guide-claude-btp-landing-content';
import { LINKS } from '@/lib/internal-links';
import { getMaillageRessourceConfig } from '@/lib/maillage-ressources';
import { PHOTOS } from '@/lib/photos';
import { SCHEMA_LINKEDIN_PROFILE_URL } from '@/lib/schema-constants';
import { siteGuideOgAlt } from '@/lib/schema/guide';
import { GUIDES, formatSiteGuideDateFr } from '@/lib/site-config';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { formatNoteSatisfactionAffichageComplet } from '@/lib/data/indicateurs-resultats';

const guide = GUIDES.claude;
const PATH = guide.path;

const AUDIENCE_ICONS = [HardHat, Users, Briefcase, ClipboardList, UserCog, Building2] as const;

const PRESENTATION_BULLETS = [
  'Découvrir les fonctionnalités de Claude.',
  'Apprendre à rédiger des prompts efficaces avec la méthode CRAFT.',
  'Organiser ses dossiers de chantier avec les projets.',
  'Créer des assistants métier réutilisables (skills).',
  'Sécuriser ses pratiques professionnelles (RGPD, relecture, données).',
] as const;

const AVANT_APRES = {
  avant:
    'Notes brutes (exemple fictif — chantier « Groupe scolaire des Tilleuls ») : « Réunion MOE 14h — retard cloison lot 3 — réserve fuite hall — manque plan VMC — SSI à confirmer ».',
  apres:
    'Compte rendu structuré : présents, avancement par lot, observations, tableau d’actions (responsable, échéance). Les zones « À confirmer » signalent ce que le conducteur doit valider avant envoi.',
} as const;

export function GuideClaudeBtpLandingPage() {
  const maillage = getMaillageRessourceConfig(PATH);

  return (
    <div className="ofc-editorial min-h-screen bg-white" style={{ color: '#1A1A1A' }}>
      <section className="bg-[#377CF3] text-white" aria-labelledby="hero-guide-claude-btp">
        <div className="ofc-section-inner grid gap-10 py-10 md:items-start md:gap-12 md:py-12 lg:grid-cols-2">
          <div className="min-w-0">
            <p className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
              Guide gratuit — Édition V9
            </p>
            <h1
              id="hero-guide-claude-btp"
              className="mt-4 font-display text-2xl font-bold leading-tight md:text-2xl lg:text-2xl"
            >
              Guide Claude pour le BTP — Le conducteur de travaux augmenté par l&apos;IA
            </h1>
            <p className="mt-5 max-w-none text-lg leading-relaxed text-white/95 lg:max-w-[42rem] xl:max-w-none">
              Découvrez comment utiliser Claude dans vos activités quotidiennes : comptes rendus de chantier, analyse de
              CCTP, courriers, planning, suivi des réserves et préparation des livrables.
            </p>
            <p className="mt-4 max-w-none text-base leading-relaxed text-white/90">
              Un guide pratique illustré de captures d&apos;écran pour intégrer progressivement l&apos;intelligence
              artificielle dans votre entreprise du BTP.
            </p>
            <ul className="mt-8 space-y-3 text-base">
              <li className="flex gap-3">
                <Check className="mt-0.5 h-6 w-6 shrink-0 text-white" strokeWidth={2} aria-hidden />
                <span>Structurer ses dossiers chantier avec les projets Claude.</span>
              </li>
              <li className="flex gap-3">
                <Check className="mt-0.5 h-6 w-6 shrink-0 text-white" strokeWidth={2} aria-hidden />
                <span>Standardiser ses livrables avec les skills.</span>
              </li>
              <li className="flex gap-3">
                <Check className="mt-0.5 h-6 w-6 shrink-0 text-white" strokeWidth={2} aria-hidden />
                <span>Exploiter les fonctionnalités avancées de Claude.</span>
              </li>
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
            <GuideClaudeBtpDownloadCard />
          </div>
        </div>
      </section>

      <section className="py-10 md:py-12" aria-labelledby="en-bref-guide-claude">
        <div className="ofc-section-inner">
          <div className="rounded-xl border border-slate-200 bg-[#F2F2F2] px-5 py-4">
            <h2 id="en-bref-guide-claude" className="text-sm font-semibold uppercase tracking-wide text-[#377CF3]">
              En bref
            </h2>
            <p className="mt-2 text-base leading-relaxed text-slate-800">{GUIDE_CLAUDE_BTP_EN_BREF}</p>
          </div>
        </div>
      </section>

      <section className="pb-10 md:pb-12" aria-labelledby="presentation-guide-claude">
        <div className="ofc-section-inner">
          <h2 id="presentation-guide-claude" className="font-display text-2xl font-bold text-slate-900 md:text-2xl">
            Présentation du guide
          </h2>
          <div className="mt-6 xl:grid xl:grid-cols-2 xl:gap-x-12 xl:gap-y-6">
            <div className="space-y-4">
              <p className="leading-relaxed text-slate-700">
                Ce guide Claude BTP est un support opérationnel : chaque chapitre montre une fonctionnalité, une
                capture d&apos;écran et un exemple issu du terrain. Vous apprenez à intégrer l&apos;IA dans la chaîne
                documentaire sans vous substituer au métier.
              </p>
              <ul className="list-disc space-y-2 pl-5 text-slate-700">
                {PRESENTATION_BULLETS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="mt-4 space-y-4 xl:mt-0">
              <p className="leading-relaxed text-slate-700">
                Claude assiste les professionnels du bâtiment et des travaux publics pour préparer des brouillons
                relatifs, analyser des pièces contractuelles et standardiser les écrits récurrents. Il ne remplace ni
                l&apos;expertise du conducteur de travaux, ni les logiciels métiers (planning, chiffrage, gestion
                d&apos;affaires).
              </p>
              <p className="text-sm text-slate-600">
                Mis à jour le {formatSiteGuideDateFr(guide.dateModified)} — {guide.version} — {guide.pages} pages.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b bg-[#F2F2F2] ofc-band" aria-labelledby="why-guide-claude">
        <div className="ofc-section-inner">
          <h2 id="why-guide-claude" className="font-display text-2xl font-bold md:text-2xl">
            Pourquoi ce guide ?
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GUIDE_CLAUDE_BTP_STATS.map((c) => (
              <div key={c.k} className="rounded-2xl border-2 border-[#377CF3] bg-white p-5 shadow-sm">
                <p className="font-display text-2xl font-bold text-[#377CF3]">{c.k}</p>
                <p className="mt-2 text-sm text-slate-700">{c.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ofc-band" aria-labelledby="nouveautes-v9">
        <div className="ofc-section-inner">
          <h2 id="nouveautes-v9" className="font-display text-2xl font-bold md:text-2xl">
            Nouveautés de la version 9
          </h2>
          <p className="mt-3 max-w-3xl text-slate-600">
            La V9 enrichit le socle des éditions précédentes. Les thèmes ci-dessous sont ceux mis à jour dans le PDF de
            novembre 2026.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {GUIDE_CLAUDE_BTP_V9_NOUVEAUTES.map((t) => (
              <div key={t} className="rounded-2xl p-6" style={{ backgroundColor: '#D4E3FC' }}>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#377CF3]">Nouveau en V9</p>
                <p className="mt-2 font-medium text-slate-900">{t}</p>
              </div>
            ))}
            {GUIDE_CLAUDE_BTP_EDITIONS_ANTERIEURES.map((t) => (
              <div key={t} className="rounded-2xl border border-slate-200 bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Déjà au cœur du guide</p>
                <p className="mt-2 font-medium text-slate-800">{t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-[#F8FAFC] ofc-band" aria-labelledby="fonctionnalites-claude">
        <div className="ofc-section-inner">
          <h2 id="fonctionnalites-claude" className="font-display text-2xl font-bold md:text-2xl">
            Les fonctionnalités de Claude appliquées au BTP
          </h2>
          <p className="mt-3 max-w-3xl text-slate-600">
            Toutes les briques ne sont pas incluses dans chaque abonnement. Le guide détaille les conditions ; synthèse
            ci-dessous.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {GUIDE_CLAUDE_BTP_FEATURES.map((row) => (
              <FeatureCard key={row.name} name={row.name} usage={row.usage} note={row.note} />
            ))}
          </div>
        </div>
      </section>

      <section className="ofc-band" aria-labelledby="sommaire-pdf-claude">
        <div className="ofc-section-inner">
          <h2 id="sommaire-pdf-claude" className="font-display text-2xl font-bold md:text-2xl">
            Sommaire du guide PDF
          </h2>
          <p className="mt-3 max-w-3xl text-slate-600">
            Organisation en quatre parties. Les numéros de page renvoient au fichier «
            guide-claude-btp-conducteur-de-travaux.pdf » (V9).
          </p>
          <div className="mt-10 space-y-10">
            {GUIDE_CLAUDE_BTP_SOMMAIRE.map((bloc) => (
              <div key={bloc.rubrique}>
                <h3 className="font-display text-lg font-bold text-slate-900">{bloc.rubrique}</h3>
                <ul className="mt-4 space-y-3">
                  {bloc.items.map((item) => (
                    <li
                      key={`${bloc.rubrique}-${item.page}-${item.label.slice(0, 32)}`}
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

      <section className="border-y border-slate-200 bg-white ofc-band" aria-labelledby="prompts-claude-btp">
        <div className="ofc-section-inner">
          <h2 id="prompts-claude-btp" className="font-display text-2xl font-bold md:text-2xl">
            Les 10 prompts Claude pour le BTP
          </h2>
          <p className="mt-3 max-w-3xl text-slate-600">
            Contenu identique au PDF (p. 7). Remplacez les [crochets], joignez vos pièces, relisez avant envoi.
          </p>
          <GuidePromptsList prompts={GUIDE_CONDUCTEUR_PROMPTS} variant="landing" />
        </div>
      </section>

      <section className="ofc-band" aria-labelledby="exemple-avant-apres">
        <div className="ofc-section-inner">
          <h2 id="exemple-avant-apres" className="font-display text-2xl font-bold md:text-2xl">
            Exemple concret avant / après
          </h2>
          <p className="mt-3 max-w-3xl text-slate-600">
            Illustration alignée sur l&apos;exemple fictif du PDF (chantier « Groupe scolaire des Tilleuls »).
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-[#F2F2F2] p-6">
              <p className="text-sm font-semibold text-slate-500">Avant</p>
              <p className="mt-3 text-slate-800 leading-relaxed">{AVANT_APRES.avant}</p>
            </div>
            <div className="rounded-2xl border-2 border-[#377CF3] bg-white p-6 shadow-sm">
              <p className="text-sm font-semibold text-[#377CF3]">Après — brouillon à valider</p>
              <p className="mt-3 text-slate-800 leading-relaxed">{AVANT_APRES.apres}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-[#F8FAFC] ofc-band" aria-labelledby="checklist-prudence">
        <div className="ofc-section-inner max-w-3xl">
          <h2 id="checklist-prudence" className="font-display text-2xl font-bold md:text-2xl">
            Checklist « Es-tu sûr ? »
          </h2>
          <p className="mt-3 text-slate-600">
            Les livrables générés sont des documents de travail : ils doivent être contrôlés avant diffusion.
          </p>
          <ul className="mt-6 space-y-3">
            {GUIDE_CLAUDE_BTP_CHECKLIST.map((item) => (
              <li key={item} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4 text-slate-800">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#377CF3]" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white ofc-band" aria-labelledby="audience-claude">
        <div className="ofc-section-inner">
          <h2 id="audience-claude" className="font-display text-2xl font-bold md:text-2xl">
            À qui s&apos;adresse ce guide ?
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {GUIDE_CLAUDE_BTP_AUDIENCE.map((card, idx) => {
              const Icon = AUDIENCE_ICONS[idx] ?? HardHat;
              return (
                <div
                  key={card.title}
                  className="flex gap-4 rounded-2xl border border-slate-200 bg-[#F2F2F2] p-5"
                >
                  <Icon className="h-10 w-10 shrink-0 text-[#377CF3]" strokeWidth={1.5} aria-hidden />
                  <div>
                    <p className="font-semibold text-slate-900">{card.title}</p>
                    <p className="mt-1 text-sm text-slate-600">{card.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-[#F2F2F2] ofc-band" aria-labelledby="about-laure-claude">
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
            <h2 id="about-laure-claude" className="font-display text-2xl font-bold md:text-2xl">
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

      <section className="ofc-band" aria-labelledby="formation-claude-btp">
        <div className="ofc-section-inner">
          <h2 id="formation-claude-btp" className="font-display text-2xl font-bold md:text-2xl">
            Formation Claude pour le BTP
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-700">
            Pour aller plus loin que le PDF, la formation « Maîtriser Claude AI pour le BTP » (7 h, journée en
            présentiel) propose des exercices sur vos documents métier, des cas issus du bâtiment et des travaux publics,
            et un focus sur les fonctionnalités avancées (projets, skills, connecteurs, Claude Code selon le public).
          </p>
          <ul className="mt-6 list-disc space-y-2 pl-5 text-slate-700">
            <li>Présentiel inter-entreprises et intra-entreprise dans les locaux de l&apos;entreprise — Île-de-France.</li>
            <li>Prise en charge OPCO/Constructys selon éligibilité.</li>
            <li>Organisme certifié Qualiopi — OFC Création d&apos;Entreprise.</li>
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={LINKS.formationMaitriserClaudeAiBtp}
              className="inline-flex min-h-11 items-center justify-center rounded-[8px] bg-[#377CF3] px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-[#2f6bd4]"
            >
              Découvrir la formation
            </Link>
            <CtaDevis
              href={`${LINKS.contact}?formation=maitriser-claude-ai-btp`}
              variant="secondary"
              className="inline-flex min-h-11 items-center justify-center rounded-[8px] px-6 py-3 text-base font-semibold"
            />
          </div>
        </div>
      </section>

      <section className="ofc-band" aria-labelledby="faq-guide-claude">
        <div className="ofc-section-inner max-w-3xl">
          <h2 id="faq-guide-claude" className="font-display text-2xl font-bold">
            Questions fréquentes
          </h2>
          <ul className="mt-8 space-y-6">
            {GUIDE_CLAUDE_BTP_FAQ.map((item) => (
              <li key={item.question} className="border-b border-slate-200 pb-6">
                <p className="font-semibold text-slate-900">{item.question}</p>
                <p className="mt-2 text-slate-600">{item.answer}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {maillage ? (
        <MaillageRessourceFromConfig
          config={maillage}
          currentPath={PATH}
          excludeHrefs={[LINKS.ressourcesTutos, LINKS.formations, LINKS.claudeAiBtp]}
        />
      ) : null}

      <section className="ofc-band border-t border-slate-200 bg-white" aria-labelledby="ressources-complementaires">
        <div className="ofc-section-inner max-w-3xl">
          <h2 id="ressources-complementaires" className="font-display text-xl font-bold text-slate-900">
            Ressources complémentaires
          </h2>
          <ul className="mt-4 space-y-2 text-base">
            {GUIDE_CLAUDE_BTP_RESSOURCES_LINKS.map((link) => (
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
            Vous souhaitez intégrer Claude dans votre entreprise du BTP ?
          </h2>
          <p className="mt-3 text-white/95">
            Échangeons sur vos besoins et vos cas d&apos;usage métier pour construire une formation adaptée à vos
            équipes.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <RdvLink
              origin="ressources-guide-claude-btp-contact-rdv-page-calendly"
              variant="unstyled"
              className="inline-flex rounded-xl bg-white px-6 py-3 font-semibold text-[#377CF3] shadow-sm hover:bg-[#F2F2F2]"
            />
            <CtaDevis
              href={`${LINKS.contact}?formation=maitriser-claude-ai-btp`}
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

function FeatureCard({
  name,
  usage,
  note,
}: {
  name: string;
  usage: string;
  note: string;
}) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="font-display text-lg font-semibold text-slate-900">{name}</h3>
      <p className="mt-2 text-slate-700">{usage}</p>
      <p className="mt-3 text-xs text-slate-500">{note}</p>
    </article>
  );
}