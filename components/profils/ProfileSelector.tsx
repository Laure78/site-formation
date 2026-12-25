import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  DraftingCompass,
  HardHat,
  UsersRound,
} from 'lucide-react';
import { ProfileSelectorAnalytics } from '@/components/profils/ProfileSelectorAnalytics';
import { PROFILS_IA_BTP, type ProfilIaBtpIcon } from '@/lib/profils-ia-btp';
import {
  OFC_CARD,
  OFC_CARD_ARROW,
  OFC_TYPE_H2,
  OFC_TYPE_H3,
  OFC_TYPE_LEAD,
} from '@/lib/ofc-interaction-classes';
import { OFC_EYEBROW } from '@/lib/ofc-interaction-classes';

const ICONS: Record<ProfilIaBtpIcon, typeof Building2> = {
  building2: Building2,
  usersRound: UsersRound,
  hardHat: HardHat,
  draftingCompass: DraftingCompass,
};

/** Section d’accueil — 4 cartes profil, contenu SEO rendu côté serveur. */
export function ProfileSelector() {
  return (
    <section
      id="accueil-profils"
      className="scroll-mt-24 bg-ofc-canvas"
      aria-labelledby="accueil-profils-title"
    >
      <ProfileSelectorAnalytics />
      <div className="mx-auto w-[min(100%-2rem,var(--ofc-site-max-width,80rem))] py-[clamp(1.75rem,4vw,3rem)]">
        <p className={`${OFC_EYEBROW} text-ofc-accent`}>Des formations adaptées à vos enjeux</p>
        <h2 id="accueil-profils-title" className={`${OFC_TYPE_H2} mt-3`}>
          Quel est votre projet IA ?
        </h2>
        <p className={`${OFC_TYPE_LEAD} mt-4 max-w-3xl text-ofc-ink-muted`}>
          Identifiez les formations adaptées à votre métier, à vos responsabilités et aux besoins de
          votre entreprise.
        </p>

        <ul className="mt-10 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2 lg:grid-cols-4">
          {PROFILS_IA_BTP.map((profil) => {
            const Icon = ICONS[profil.icon];
            return (
              <li key={profil.id} className="h-full min-w-0">
                <Link
                  href={profil.href}
                  data-profil-card={profil.id}
                  className={`${OFC_CARD} group flex h-full min-h-[16.5rem] flex-col p-6 motion-reduce:transform-none motion-reduce:transition-none`}
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] bg-ofc-accent-soft text-ofc-accent">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className={`${OFC_TYPE_H3} mt-4`}>{profil.cardTitle}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ofc-ink-muted">
                    {profil.cardDescription}
                  </p>
                  <span className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ofc-accent">
                    {profil.cardCta}
                    <ArrowRight className={`${OFC_CARD_ARROW} h-4 w-4 shrink-0`} aria-hidden />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
