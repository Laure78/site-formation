import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Euro,
  FileText,
  Gauge,
  HardHat,
  Home,
  Layers,
  Laptop,
  MapPin,
  Phone,
  Shield,
  Users,
  XCircle,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { ExternalLinkAnchor } from '@/components/ExternalLink';
import { LINKS } from '@/lib/internal-links';
import { buildPrendreRdvHref } from '@/lib/prendre-rdv-href';
import { SCHEMA_LINKEDIN_PROFILE_URL } from '@/lib/schema-constants';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { FINANCEMENT_FORMATION_FSE_PLUS_FORMULATION } from '@/lib/financement-formation-page-config';
import {
  FSE_2027_ACTION_STEPS,
  FSE_2027_BTP_GRID,
  FSE_2027_CALENDAR_STEPS,
  FSE_2027_CONSTRUCTYS_LINKS,
  FSE_2027_OPCO_EP_LINKS,
  FSE_2027_RULES_CARDS,
  FSE_2027_SOURCES,
} from '@/lib/blog-fse-2027-data';
import { blogArticleFse2027FormationIaBtp } from '@/lib/blog-fse-2027-article';

const BTN_PRIMARY =
  'inline-flex min-h-11 items-center justify-center gap-2.5 rounded-[10px] border-2 border-[#2563EB] bg-[#2563EB] px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]';

const BTN_OUTLINE =
  'inline-flex min-h-11 items-center justify-center gap-2.5 rounded-[10px] border-2 border-[#2563EB] bg-white px-5 py-3 text-base font-semibold text-[#2563EB] transition-colors hover:bg-[#EEF4FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]';

const SECTION_SCROLL = 'scroll-mt-24';

const RULE_ICONS: LucideIcon[] = [Calendar, XCircle, Laptop, FileText, Users, Clock];

function IconCircle({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full bg-white shadow-[0_4px_14px_-6px_rgba(37,99,235,0.35)] ${className}`}
    >
      {children}
    </span>
  );
}

function CardIconSoft({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-[#2563EB]">
      {children}
    </span>
  );
}

const TOC_ITEMS = [
  { href: '#opco-ep', label: "Ce qu'OPCO EP annonce" },
  { href: '#constructys', label: 'BTP : Constructys' },
  { href: '#regles', label: 'Les règles FSE+' },
  { href: '#format', label: 'Quelle formation IA ?' },
  { href: '#faq', label: 'Questions fréquentes' },
] as const;

export function Fse2027BlogArticle() {
  const rdvHero = buildPrendreRdvHref('blog-fse');
  const rdvCta = buildPrendreRdvHref('blog-fse');

  return (
    <div className="mx-auto w-full max-w-[1320px] px-3 pb-16 pt-0 sm:px-4 md:px-5">
      {/* Fil d'Ariane */}
      <nav aria-label="Fil d'Ariane" className="py-5 text-sm text-[#64748B]">
        <ol className="flex flex-wrap items-center gap-1">
          <li>
            <Link href={LINKS.home} className={OFC_LINK}>
              Accueil
            </Link>
          </li>
          <li aria-hidden className="text-[#64748B]">
            ›
          </li>
          <li>
            <Link href={LINKS.blog} className={OFC_LINK}>
              Blog
            </Link>
          </li>
          <li aria-hidden className="text-[#64748B]">
            ›
          </li>
          <li>
            <Link href={LINKS.financement} className={OFC_LINK}>
              Financement
            </Link>
          </li>
          <li aria-hidden className="text-[#64748B]">
            ›
          </li>
          <li className="text-[#64748B]">FSE+ 2026-2027 et BTP</li>
        </ol>
      </nav>

      {/* Hero */}
      <div className="grid items-center gap-10 pb-7 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <span className="inline-block rounded-[7px] bg-[#EEF4FF] px-3 py-1.5 text-[11.5px] font-bold uppercase tracking-wide text-[#0B1B3F]">
            Financement · BTP
          </span>
          <h1 className="mt-4 text-[34px] font-extrabold leading-[1.12] tracking-tight text-[#0F172A] sm:text-[46px]">
            FSE+ 2026-2027 : comment financer une formation IA quand on est une entreprise du BTP
          </h1>
          <p className="mt-4 max-w-[560px] text-lg leading-relaxed text-[#334155] sm:text-xl">
            OPCO EP a publié son calendrier FSE+ 2026-2027 ; les plafonds dépendent de l&apos;effectif et de
            l&apos;éligibilité du dossier. Dans le bâtiment et les travaux publics, ce n&apos;est en principe
            pas OPCO EP qui finance vos formations : c&apos;est Constructys.
          </p>
          <p className="mt-3 max-w-[560px] text-sm leading-relaxed text-[#475569]">
            {FINANCEMENT_FORMATION_FSE_PLUS_FORMULATION}{' '}
            <Link href={LINKS.financement} className={OFC_LINK}>
              Hub financement formation IA BTP
            </Link>
            .
          </p>
          <div className="mt-6 flex flex-wrap gap-3.5">
            <Link href={rdvHero} className={BTN_PRIMARY}>
              <Phone className="h-[18px] w-[18px]" aria-hidden />
              Réserver un appel de 20 min
            </Link>
            <Link href={LINKS.formations} className={BTN_OUTLINE}>
              Voir le catalogue
              <ArrowRight className="h-[18px] w-[18px]" aria-hidden />
            </Link>
          </div>
          <p className="mt-4 text-[15px] text-[#64748B]">
            Par Laure OLIVIÉ · Mis à jour le 29 novembre 2026 · Lecture 7 min
          </p>
        </div>

        <div
          className="relative min-h-[320px] overflow-hidden rounded-[28px] bg-gradient-to-br from-[#DCE8FF] via-[#9CC0FF] to-[#5B8DF6] sm:min-h-[470px]"
          aria-hidden
        >
          <div className="pointer-events-none absolute -bottom-20 -right-[60px] h-80 w-80 rounded-full bg-white/25" />
          <div className="absolute left-4 top-4 flex items-center gap-2 rounded-xl bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0F172A] shadow-lg">
            <CheckCircle2 className="h-[18px] w-[18px] text-[#2563EB]" aria-hidden />
            Transition numérique
          </div>
          <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-xl bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0F172A] shadow-lg">
            <Shield className="h-[18px] w-[18px] text-[#2563EB]" aria-hidden />
            Organisme certifié Qualiopi
          </div>
          <div className="absolute left-1/2 top-1/2 w-[min(300px,85%)] -translate-x-1/2 -translate-y-1/2 -rotate-[3deg] rounded-2xl bg-white p-5 shadow-[0_30px_60px_-20px_rgba(11,27,63,0.45)]">
            <span className="inline-block rounded-full bg-[#2563EB] px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wide text-white">
              QUI FINANCE ?
            </span>
            <p className="mt-3 text-[21px] font-extrabold leading-tight text-[#0F172A]">Votre formation IA</p>
            <p className="text-sm italic text-[#64748B]">L&apos;OPCO dépend de votre convention collective</p>
            <dl className="mt-3 text-[15px]">
              {[
                ['Bâtiment, TP, second œuvre', 'Constructys'],
                ['Entreprises de proximité', 'OPCO EP'],
                ['BE, MOE, géomètres', 'selon CCN'],
                ['Durée minimale FSE+', '14 h'],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between border-t border-dashed border-[#E2E8F0] py-2">
                  <dt className="text-[#334155]">{k}</dt>
                  <dd className="font-semibold text-[#2563EB]">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-2 flex justify-between rounded-[10px] bg-[#0B1B3F] px-3 py-2.5 text-[11.5px] text-white">
              <span>Demande à déposer</span>
              <strong>avant la formation</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mb-14 mt-2 grid gap-0 rounded-[20px] border border-[#DCE6FB] bg-[#F5F8FF] sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            icon: HardHat,
            title: 'Constructys',
            sub: "l'OPCO des entreprises du BTP",
          },
          {
            icon: Euro,
            title: '50 % FSE+',
            sub: 'coûts pédagogiques et rémunérations (Constructys)',
          },
          {
            icon: Clock,
            title: '14 heures',
            sub: 'minimum chez OPCO EP et AKTO',
          },
          {
            icon: Calendar,
            title: '31/12/2027',
            sub: 'fin des formations FSE+ OPCO EP',
          },
        ].map((stat, i) => (
          <div
            key={stat.title}
            className={`flex items-center gap-4 px-6 py-5 sm:py-6 ${i < 3 ? 'lg:border-r lg:border-[#D5E1F8]' : ''}`}
          >
            <IconCircle>
              <stat.icon className="h-[22px] w-[22px] stroke-[#2563EB]" aria-hidden />
            </IconCircle>
            <div>
              <strong className="block text-2xl font-bold leading-tight text-[#0F172A] sm:text-[26px]">{stat.title}</strong>
              <span className="text-[15px] leading-snug text-[#334155]">{stat.sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* En bref + sommaire */}
      <div className="-mt-4 mb-14 grid gap-4 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="rounded-[18px] border border-[#DCE6FB] bg-white p-6">
          <h2 className="text-lg font-bold text-[#0F172A]">En bref</h2>
          <ul className="mt-2 space-y-1">
            {(blogArticleFse2027FormationIaBtp.enBref as string[]).map((line) => (
              <li key={line} className="flex gap-2.5 text-base leading-relaxed text-[#334155]">
                <span className="font-bold text-[#2563EB]" aria-hidden>
                  →
                </span>
                {line}
              </li>
            ))}
          </ul>
        </div>
        <nav
          aria-label="Sommaire"
          className="rounded-[18px] border border-[#DCE6FB] bg-white p-6"
        >
          <h2 className="text-lg font-bold text-[#0F172A]">Sommaire</h2>
          {TOC_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block border-t border-[#E2E8F0] py-2 text-base text-[#0F172A] hover:text-[#2563EB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      {/* OPCO EP */}
      <section id="opco-ep" className={`mb-14 ${SECTION_SCROLL}`}>
        <h2 className="text-center text-[32px] md:text-[34px] font-extrabold tracking-tight text-[#0F172A]">
          Ce qu&apos;OPCO EP vient d&apos;annoncer
        </h2>
        <p className="mx-auto mt-1.5 max-w-[720px] text-center text-base text-[#334155] md:text-lg">
          Le FSE+ est le principal outil de l&apos;Union européenne pour financer les compétences des salariés.
          Voici les conditions d&apos;OPCO EP, l&apos;OPCO des entreprises de proximité.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-[20px] border-2 border-[#2563EB] bg-gradient-to-b from-[#F5F8FF] to-white p-6 sm:p-7">
            <span className="inline-block rounded-[7px] bg-[#EEF4FF] px-3 py-1 text-[11.5px] font-bold uppercase text-[#0B1B3F]">
              TPE · PME
            </span>
            <h3 className="mt-2 text-[22px] font-extrabold text-[#0F172A]">Moins de 50 salariés</h3>
            <p className="text-[40px] font-extrabold leading-none text-[#2563EB]">50 % + 50 %</p>
            <p className="mt-1 text-base text-[#334155]">
              répartition indicative FSE+ / OPCO EP sur les coûts pédagogiques — selon éligibilité et dossier
            </p>
            <ul className="mt-3 divide-y divide-[#E2E8F0]">
              {[
                { text: 'Plafond : 50 € HT / heure / stagiaire, 2 500 € / jour', Icon: Gauge },
                { text: 'Forfait rémunération : 12 € HT / heure / stagiaire, selon les cas', Icon: Euro },
                { text: 'Durée minimale : 14 heures', Icon: Clock },
              ].map(({ text, Icon }) => (
                <li key={text} className="flex gap-2.5 py-2.5 text-base">
                  <Icon className="mt-0.5 h-[22px] w-[22px] shrink-0 text-[#2563EB]" aria-hidden />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[20px] border border-[#E2E8F0] bg-white p-6 sm:p-7">
            <span className="inline-block rounded-[7px] bg-[#EEF4FF] px-3 py-1 text-[11.5px] font-bold uppercase text-[#0B1B3F]">
              PME · ETI
            </span>
            <h3 className="mt-2 text-[22px] font-extrabold text-[#0F172A]">50 salariés et plus</h3>
            <p className="text-[40px] font-extrabold leading-none text-[#2563EB]">jusqu&apos;à 50 %</p>
            <p className="mt-1 text-base text-[#334155]">des coûts pédagogiques par le FSE+</p>
            <ul className="mt-3 divide-y divide-[#E2E8F0]">
              {[
                'Plafond : 25 € HT / heure / stagiaire, 1 250 € / jour',
                'Forfait rémunération : 12 € HT / heure / stagiaire, selon les cas',
                'Durée minimale : 14 heures',
              ].map((text) => (
                <li key={text} className="flex gap-2.5 py-2.5 text-base">
                  <Gauge className="mt-0.5 h-[22px] w-[22px] shrink-0 text-[#2563EB]" aria-hidden />
                  <span>{text.split(/(\d[\d €/h,.]+)/).map((part, i) =>
                    /^\d/.test(part) ? (
                      <strong key={i} className="text-[#0F172A]">
                        {part}
                      </strong>
                    ) : (
                      part
                    ),
                  )}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-4 text-center text-base text-[#64748B]">
          La transition numérique fait partie des 8 thématiques retenues : c&apos;est le cadre d&apos;une formation
          IA. Sous réserve d&apos;éligibilité du dossier et de disponibilité des fonds.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FSE_2027_CALENDAR_STEPS.map((step) => (
            <div key={step.n} className="flex gap-3.5 rounded-2xl border border-[#E2E8F0] bg-white p-5">
              <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-[#A9C3FA] text-sm font-bold text-white">
                {step.n}
              </span>
              <div>
                <h3 className="text-[15px] font-bold leading-snug text-[#0F172A]">{step.title}</h3>
                <p className="text-[15px] font-bold text-[#2563EB]">{step.date}</p>
                <p className="mt-1 text-[15px] leading-snug text-[#334155]">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Constructys */}
      <section id="constructys" className={`mb-14 ${SECTION_SCROLL}`}>
        <div className="grid gap-6 rounded-[22px] bg-[#0B1B3F] p-6 text-[#CBD5E1] sm:p-8 md:grid-cols-[auto_1fr]">
          <IconCircle className="bg-white/10 shadow-none">
            <HardHat className="h-7 w-7 stroke-[#7FA8FF]" aria-hidden />
          </IconCircle>
          <div>
            <span className="inline-block rounded-md bg-[#377CF3] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
              SPÉCIAL BTP
            </span>
            <h2 className="mt-2 text-left text-[26px] font-extrabold text-white">
              Vous êtes dans le BTP ? Votre interlocuteur, c&apos;est Constructys
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed">
              Les entreprises de la construction (bâtiment, travaux publics, second œuvre) relèvent de{' '}
              <strong className="text-white">Constructys</strong>, l&apos;OPCO de la Construction. Les règles
              d&apos;OPCO EP ne s&apos;appliquent donc pas à vous. Bonne nouvelle : Constructys mobilise lui aussi le
              FSE+.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {FSE_2027_BTP_GRID.map((cell) => (
                <div key={cell.title} className="rounded-[14px] border border-white/10 bg-white/5 p-4 text-base leading-relaxed">
                  <h4 className="mb-1 text-base font-semibold text-white">{cell.title}</h4>
                  <p>{cell.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-4 flex gap-3 rounded-[14px] border border-[#FCD9A8] bg-[#FFF8EE] p-4 text-base text-[#7A4A12]">
          <XCircle className="mt-0.5 h-[22px] w-[22px] shrink-0 stroke-[#C2741B]" aria-hidden />
          <p>
            <strong className="text-[#5B3409]">À vérifier :</strong> à la date de cet article, Constructys
            n&apos;a pas encore publié sur son site les conditions détaillées de sa campagne 2026-2027 (taux,
            plafonds, dates). Appelez votre conseiller Constructys avant tout engagement.
          </p>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <article className="flex gap-3.5 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
            <CardIconSoft>
              <Layers className="h-[22px] w-[22px]" aria-hidden />
            </CardIconSoft>
            <div>
              <h3 className="text-lg font-bold text-[#0F172A]">Hors FSE+ : le plan de développement</h3>
              <p className="mt-0.5 text-[15px] leading-snug text-[#334155]">
                Bâtiment, coûts pédagogiques : 24 € HT/h/stagiaire sous 11 salariés, 19 € HT/h pour les 11 à 49
                salariés depuis le 1er juin 2026. Travaux publics : 32 € HT/h (critères 2026).
              </p>
            </div>
          </article>
          <article className="flex gap-3.5 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
            <CardIconSoft>
              <FileText className="h-[22px] w-[22px]" aria-hidden />
            </CardIconSoft>
            <div>
              <h3 className="text-lg font-bold text-[#0F172A]">Bureau d&apos;études, MOE, géomètre ?</h3>
              <p className="mt-0.5 text-[15px] leading-snug text-[#334155]">
                Votre OPCO dépend de votre convention collective : Constructys, Atlas ou OPCO EP selon les cas.
                Vérifiez sur votre bulletin de paie ou auprès de votre expert-comptable.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Règles */}
      <section id="regles" className={`mb-14 ${SECTION_SCROLL}`}>
        <h2 className="text-center text-[32px] md:text-[34px] font-extrabold tracking-tight text-[#0F172A]">
          Les règles FSE+ à connaître avant de vous lancer
        </h2>
        <p className="mx-auto mt-1.5 max-w-[720px] text-center text-base text-[#334155] md:text-lg">
          Quel que soit l&apos;OPCO, le FSE+ obéit à des règles communes.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FSE_2027_RULES_CARDS.map((card, i) => {
            const Icon = RULE_ICONS[i] ?? FileText;
            return (
              <article key={card.title} className="flex gap-3.5 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
                <CardIconSoft>
                  <Icon className="h-[22px] w-[22px]" aria-hidden />
                </CardIconSoft>
                <div>
                  <h3 className="text-lg font-bold text-[#0F172A]">{card.title}</h3>
                  <p className="mt-0.5 text-[15px] leading-snug text-[#334155]">{card.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Format formation */}
      <section id="format" className={`mb-14 ${SECTION_SCROLL}`}>
        <div className="grid gap-8 rounded-[22px] border border-[#DCE6FB] bg-[#F5F8FF] p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <span className="inline-block rounded-[7px] bg-[#EEF4FF] px-3 py-1 text-[11.5px] font-bold uppercase text-[#0B1B3F]">
              Le bon format
            </span>
            <h2 className="mt-2 text-left text-[30px] font-extrabold text-[#0F172A]">
              Quelle formation IA monter pour être éligible ?
            </h2>
            <p className="mt-2 text-lg leading-relaxed text-[#334155]">
              Avec un formateur (pas d&apos;e-learning ni d&apos;asynchrone) et suffisamment longue : une
              sensibilisation de 2 heures ne passera pas. C&apos;est le format de notre parcours{' '}
              <strong className="text-[#0F172A]">Approfondi (14 h)</strong>, en Île-de-France, en intra dans vos
              locaux ou en inter.
            </p>
            <ul className="mt-4 space-y-2">
              {[
                "Jour 1 – Les bases utiles au quotidien : bien rédiger ses demandes à l'IA, mails clients et fournisseurs, comptes rendus de chantier, relances",
                "Jour 2 – L'IA sur vos dossiers : devis et chiffrage, lecture d'un DCE, mémoire technique, communication et réseaux sociaux",
                'Chaque participant repart avec ses propres prompts, construits sur ses documents de chantier',
              ].map((line) => (
                <li key={line} className="flex gap-3 text-base text-[#0F172A]">
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#2563EB] text-[12px] font-bold text-white"
                    aria-hidden
                  >
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {line}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base leading-relaxed text-[#334155]">
              Vous débutez ? Les parcours Débutant (4 h) et Avancé (7 h) restent finançables dans le cadre du plan de
              développement des compétences Constructys, hors FSE+, selon éligibilité. Avec les plafonds horaires (24
              ou 19 € HT/h dans le Bâtiment), un reste à charge est possible : faites-le chiffrer par votre conseiller.
            </p>
          </div>
          <aside className="rounded-[18px] bg-white p-5 shadow-[0_20px_40px_-24px_rgba(11,27,63,0.4)]">
            <h3 className="text-[15px] font-bold text-[#0F172A]">Parcours Approfondi</h3>
            {[
              ['Durée', '14 h · 2 jours'],
              ['Format', 'Présentiel IDF'],
              ['Modalité', 'Intra ou inter'],
              ['Tarif par participant', '620 € HT'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between border-t border-[#E2E8F0] py-2 text-base">
                <span>{k}</span>
                <strong className="text-[#0F172A]">{v}</strong>
              </div>
            ))}
            <div className="mt-2 rounded-[10px] bg-[#EEF4FF] p-3 text-[15px]">
              Prise en charge
              <strong className="mt-0.5 block text-[18px] text-[#2563EB]">OPCO/Constructys selon éligibilité</strong>
            </div>
            <p className="mt-2 text-[11.5px] text-[#64748B]">Exonéré de TVA (art. 261-4-4°-a du CGI).</p>
          </aside>
        </div>
      </section>

      {/* Plan d'action */}
      <section className="mb-14">
        <h2 className="text-center text-[32px] md:text-[34px] font-extrabold tracking-tight text-[#0F172A]">
          Votre plan d&apos;action en 5 étapes
        </h2>
        <p className="mx-auto mt-1.5 max-w-[720px] text-center text-base text-[#334155] md:text-lg">
          De l&apos;identification de votre OPCO au dépôt du dossier.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {FSE_2027_ACTION_STEPS.map((step, i) => {
            const icons = [Layers, Phone, Clock, FileText, CheckCircle2] as const;
            const Icon = icons[i] ?? Layers;
            return (
              <div key={step.title} className="flex gap-2.5 rounded-xl border border-[#E2E8F0] bg-white p-3.5 text-base">
                <Icon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#2563EB]" aria-hidden />
                <div>
                  <strong className="block text-[#0F172A]">{step.title}</strong>
                  <span className="mt-0.5 block text-sm font-normal text-[#334155]">{step.sub}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Liens officiels */}
      <section className="mb-14">
        <h2 className="text-center text-[32px] md:text-[34px] font-extrabold tracking-tight text-[#0F172A]">
          Liens officiels utiles
        </h2>
        <p className="mx-auto mt-1.5 max-w-[720px] text-center text-base text-[#334155] md:text-lg">
          Les pages et documents à garder sous la main pour votre dossier.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            { title: 'Constructys (entreprises du BTP)', links: FSE_2027_CONSTRUCTYS_LINKS },
            { title: 'OPCO EP et FSE+', links: FSE_2027_OPCO_EP_LINKS },
          ].map((col) => (
            <div key={col.title} className="rounded-[18px] border border-[#E2E8F0] bg-white p-5 sm:p-6">
              <h3 className="text-lg font-bold text-[#0F172A]">{col.title}</h3>
              {col.links.map((link) => (
                <ExternalLinkAnchor
                  key={link.label}
                  href={link.href}
                  className="flex min-h-11 items-center gap-2.5 border-t border-[#E2E8F0] py-2 text-base text-[#0F172A] hover:text-[#2563EB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
                >
                  <ArrowRight className="h-[18px] w-[18px] shrink-0 text-[#2563EB]" aria-hidden />
                  {link.label}
                </ExternalLinkAnchor>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className={`mb-14 ${SECTION_SCROLL}`}>
        <h2 className="text-center text-[32px] md:text-[34px] font-extrabold tracking-tight text-[#0F172A]">
          Questions fréquentes
        </h2>
        <p className="mx-auto mt-1.5 max-w-[720px] text-center text-base text-[#334155] md:text-lg">
          Les réponses aux questions qu&apos;on me pose le plus en formation.
        </p>
        <div className="mx-auto mt-6 max-w-[860px]">
          {(blogArticleFse2027FormationIaBtp.faq ?? []).map((item, i) => (
            <details
              key={item.question}
              open={i === 0}
              className="mb-3 rounded-[14px] border border-[#E2E8F0] bg-white px-5 py-4 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-lg font-semibold text-[#0F172A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]">
                {item.question}
                <span className="text-[22px] leading-none text-[#2563EB]" aria-hidden>
                  +
                </span>
              </summary>
              <p className="mt-2 text-base leading-relaxed text-[#334155]">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Auteur */}
      <section className="mb-14">
        <div className="mx-auto grid max-w-[860px] grid-cols-1 items-center gap-5 rounded-[20px] border border-[#E2E8F0] p-6 sm:grid-cols-[auto_1fr]">
          <span
            className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[#377CF3] text-2xl font-extrabold text-white"
            aria-hidden
          >
            LO
          </span>
          <div>
            <h2 className="text-lg font-bold text-[#0F172A]">Laure OLIVIÉ, formatrice IA spécialisée BTP</h2>
            <p className="mt-1 text-base leading-relaxed text-[#334155]">
              7 ans d&apos;expérience dans le BTP, ancienne dirigeante d&apos;une entreprise de travaux publics en
              Île-de-France, formatrice LinkedIn Learning. Plus de 1 500 professionnels formés à l&apos;IA, note de
              satisfaction de 4,45/5.
            </p>
            <ExternalLinkAnchor
              href={SCHEMA_LINKEDIN_PROFILE_URL}
              className="mt-2 inline-flex min-h-11 items-center text-base font-semibold text-[#2563EB] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
            >
              Voir le profil LinkedIn →
            </ExternalLinkAnchor>
          </div>
        </div>
      </section>

      {/* Formation associée */}
      <section className="mb-14">
        <div className="grid gap-9 rounded-3xl border border-[#DCE6FB] bg-gradient-to-br from-[#EEF4FF] to-[#F8FAFF] p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div
            className="relative flex min-h-[230px] items-center justify-center overflow-hidden rounded-[18px] bg-gradient-to-br from-[#0B1B3F] to-[#1E3A8A]"
            aria-hidden
          >
            <div className="flex gap-2.5">
              {[
                { label: 'Débutant', h: '4 h', on: false },
                { label: 'Avancé', h: '7 h', on: false },
                { label: 'Approfondi', h: '14 h', on: true },
              ].map((lv) => (
                <div
                  key={lv.label}
                  className={`w-[70px] rounded-xl px-1.5 py-3 text-center text-[11px] text-white ${lv.on ? 'bg-[#377CF3]' : 'bg-white/10'}`}
                >
                  {lv.label}
                  <strong className={`mt-1 block text-[20px] ${lv.on ? 'text-white' : 'text-[#7FA8FF]'}`}>
                    {lv.h}
                  </strong>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[12px] font-bold uppercase tracking-wide text-[#2563EB]">FORMATION ASSOCIÉE</p>
            <h2 className="mt-1 text-left text-[32px] md:text-[34px] font-extrabold text-[#0F172A]">
              Vous voulez former vos équipes à l&apos;IA en 2027 ?
            </h2>
            <p className="mt-2 text-[#334155]">
              Je vous aide à choisir le bon parcours et à préparer les pièces demandées par votre OPCO.
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-base text-[#0F172A]">
              {[
                { icon: MapPin, text: 'Présentiel — Île-de-France' },
                { icon: Home, text: 'Intra et inter' },
                { icon: Shield, text: 'Certifié Qualiopi' },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-2">
                  <Icon className="h-[18px] w-[18px] text-[#2563EB]" aria-hidden />
                  {text}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-3.5">
              <Link href={rdvCta} className={BTN_PRIMARY}>
                <Phone className="h-[18px] w-[18px]" aria-hidden />
                Réserver un appel de 20 min
              </Link>
              <Link href={LINKS.financement} className={BTN_OUTLINE}>
                Financement OPCO et FSE+
                <ArrowRight className="h-[18px] w-[18px]" aria-hidden />
              </Link>
              <Link href={LINKS.formations} className={BTN_OUTLINE}>
                Voir le catalogue
                <ArrowRight className="h-[18px] w-[18px]" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sources */}
      <footer className="mx-auto max-w-[820px]">
        <h2 className="text-[15px] font-bold text-[#0F172A]">Sources</h2>
        <ul className="mt-2 list-disc pl-5 text-[15px] text-[#64748B]">
          {FSE_2027_SOURCES.map((src) => (
            <li key={src.href} className="my-1">
              <ExternalLinkAnchor href={src.href} className="text-[#2563EB] underline hover:text-[#1D4ED8]">
                {src.label}
              </ExternalLinkAnchor>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm italic text-[#64748B]">
          Prise en charge OPCO/Constructys selon éligibilité. Conditions susceptibles d&apos;évoluer : seule la
          validation de votre conseiller OPCO fait foi.
        </p>
      </footer>
    </div>
  );
}
