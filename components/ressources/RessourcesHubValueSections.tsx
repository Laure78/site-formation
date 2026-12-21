import Link from 'next/link';
import { ArrowRight, BarChart3, ClipboardCheck, Layers, Shield, Sparkles } from 'lucide-react';
import {
  OFC_CARD_ARROW,
  OFC_CARD_DESC,
  OFC_CTA_ARROW,
  OFC_CTA_PRIMARY,
  OFC_CTA_WITH_ARROW,
  OFC_ICON_HOVER,
  OFC_NAV_CARD,
} from '@/lib/ofc-interaction-classes';
import { RessourcesMaquetteSectionTitle } from '@/components/ressources/RessourcesMaquetteSectionTitle';
import { RevealGroupShell, RevealShell } from '@/components/motion/RevealShell';
import { LINKS } from '@/lib/internal-links';

const NAV_CARDS = [
  {
    icon: BarChart3,
    titre: 'Guides métier concrets',
    texte:
      'Supports utiles pour les dirigeants, chargés d’affaires, conducteurs de travaux et chefs de chantier.',
    cta: 'Consulter les guides métier',
    href: '#guides-metiers',
    hash: true,
  },
  {
    icon: Layers,
    titre: 'Prompts et méthodes',
    texte:
      'Des prompts directement utilisables pour préparer vos documents BTP et gagner du temps au quotidien.',
    cta: 'Explorer la bibliothèque de prompts',
    href: LINKS.bibliothequePromptsBtpParMetier,
    hash: false,
  },
  {
    icon: Sparkles,
    titre: 'IA maîtrisée',
    texte:
      'Encadrez vos usages IA, protégez vos données et organisez la validation humaine des livrables.',
    cta: 'Découvrir la charte IA BTP',
    href: LINKS.charteIaBtp,
    hash: false,
  },
] as const;

/** Blocs « prêtes à l'emploi » + bandeau bleu clair. */
export function RessourcesHubValueSections() {
  return (
    <div className="mx-auto max-w-[80rem] space-y-14 ofc-px py-12 sm:py-14">
      <section aria-labelledby="ressources-pretes-title">
        <RessourcesMaquetteSectionTitle
          id="ressources-pretes-title"
          title="Des ressources prêtes à l'emploi"
          description="Guides, prompts et méthodes pour gagner du temps sur vos documents BTP — avec validation humaine des livrables."
        />
        <RevealGroupShell
          className="mt-8 grid list-none grid-cols-1 gap-4 md:grid-cols-3 [&>*]:h-full"
          staggerMs={60}
          distance={12}
        >
          {NAV_CARDS.map((card) => {
            const body = (
              <>
                <span className={`${OFC_ICON_HOVER} inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF]`}>
                  <card.icon className="h-6 w-6 text-[#377CF3]" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#101936]">{card.titre}</h3>
                <p className={`${OFC_CARD_DESC} mt-2 flex-1 text-sm leading-relaxed text-slate-600`}>
                  {card.texte}
                </p>
                <span
                  className={`${OFC_CTA_WITH_ARROW} mt-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#377CF3]`}
                >
                  {card.cta}
                  <ArrowRight className={`${OFC_CTA_ARROW} ${OFC_CARD_ARROW} h-4 w-4 shrink-0`} aria-hidden />
                </span>
              </>
            );

            if (card.hash) {
              return (
                <a key={card.titre} href={card.href} className={OFC_NAV_CARD}>
                  {body}
                </a>
              );
            }

            return (
              <Link key={card.titre} href={card.href} className={OFC_NAV_CARD}>
                {body}
              </Link>
            );
          })}
        </RevealGroupShell>
      </section>

      <RevealShell distance={12}>
        <section
          aria-labelledby="ressources-retours-title"
          className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 md:flex-row md:items-center md:justify-between"
        >
          <div>
            <h2 id="ressources-retours-title" className="font-display text-lg font-semibold text-[#101936]">
              Retours de formation et interventions
            </h2>
            <p className={`${OFC_CARD_DESC} mt-2 text-sm leading-relaxed text-slate-600`}>
              Ateliers et démonstrations IA BTP auprès des écoles et des professionnels — supports téléchargeables.
            </p>
          </div>
          <Link
            href={LINKS.retoursFormations}
            className={`${OFC_CTA_PRIMARY} ${OFC_CTA_WITH_ARROW} inline-flex min-h-11 shrink-0 items-center justify-center gap-2 px-6 py-3`}
          >
            Voir les retours
            <ArrowRight className={`${OFC_CTA_ARROW} h-4 w-4 shrink-0`} aria-hidden />
          </Link>
        </section>
      </RevealShell>

      <RevealShell distance={12}>
        <section
          aria-labelledby="ressources-diagnostic-title"
          className="group flex flex-col gap-5 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-6 md:flex-row md:items-center md:justify-between md:gap-8"
        >
          <div className="flex min-w-0 gap-4 md:max-w-[62%]">
            <ClipboardCheck className={`${OFC_ICON_HOVER} mt-0.5 h-8 w-8 shrink-0 text-[#1D4ED8]`} aria-hidden />
            <div>
              <h2 id="ressources-diagnostic-title" className="font-display text-lg font-semibold text-[#101936]">
                Diagnostic IA BTP gratuit
              </h2>
              <p className={`${OFC_CARD_DESC} mt-2 text-sm leading-relaxed text-slate-700`}>
                En quelques minutes, identifiez les tâches à fort potentiel dans votre entreprise : devis, DCE,
                chantier et administratif. Synthèse indicative, sans engagement.
              </p>
            </div>
          </div>
          <Link
            href={LINKS.diagnostic}
            className={`${OFC_CTA_PRIMARY} ${OFC_CTA_WITH_ARROW} inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start px-6 py-3 md:self-center`}
          >
            Faire le diagnostic IA
            <ArrowRight className={`${OFC_CTA_ARROW} h-4 w-4 shrink-0`} aria-hidden />
          </Link>
        </section>
      </RevealShell>

      <RevealShell distance={12}>
        <section
          aria-labelledby="ressources-packs-title"
          className="group flex flex-col gap-5 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-6 md:flex-row md:items-center md:justify-between md:gap-8"
        >
          <div className="flex min-w-0 gap-4 md:max-w-[58%]">
            <Shield className={`${OFC_ICON_HOVER} mt-0.5 h-8 w-8 shrink-0 text-[#1D4ED8]`} aria-hidden />
            <div>
              <h2 id="ressources-packs-title" className="font-display text-lg font-semibold text-[#101936]">
                Guides complets, tutoriels PDF et packs à télécharger
              </h2>
              <p className={`${OFC_CARD_DESC} mt-2 text-sm leading-relaxed text-slate-700`}>
                Consultez en ligne ou téléchargez directement les ressources adaptées à votre métier.
              </p>
            </div>
          </div>
          <Link
            href="#guides-metiers"
            className={`${OFC_CTA_PRIMARY} ${OFC_CTA_WITH_ARROW} inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start px-6 py-3 md:self-center`}
          >
            Voir tous les contenus
            <ArrowRight className={`${OFC_CTA_ARROW} h-4 w-4 shrink-0`} aria-hidden />
          </Link>
        </section>
      </RevealShell>
    </div>
  );
}
