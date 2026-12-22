import { ApplicationsMetierBtpCards } from '@/components/applications-btp/ApplicationsMetierBtpCards';
import type { ApplicationMetierBtpId } from '@/lib/applications-metier-btp';
import { LINKS } from '@/lib/internal-links';
import Link from 'next/link';

type Props = {
  ids: readonly ApplicationMetierBtpId[];
  title?: string;
};

/** Bloc compact métier — 1 ou 2 démonstrations, sans répéter la grille d’accueil. */
export function ApplicationsMetierBtpCompact({
  ids,
  title = 'Testez un outil adapté à votre métier',
}: Props) {
  return (
    <section
      className="mt-14 rounded-2xl border border-[#DAE3F0] bg-[#F7F9FC] p-5 md:p-6"
      aria-labelledby="applications-metier-btp-compact-title"
    >
      <h2
        id="applications-metier-btp-compact-title"
        className="font-display text-xl font-bold text-[#0B1220]"
      >
        {title}
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#42526B]">
        Démonstrations interactives, accès gratuit et sans inscription. Les données sont fictives et
        modifiables. L’IA prépare un exemple ; vous validez le résultat.
      </p>
      <div className="mt-5">
        <ApplicationsMetierBtpCards placement="metier" ids={ids} compact headingLevel="h3" />
      </div>
      <p className="mt-4 text-sm">
        <Link
          href={LINKS.formationDeveloppementWebIaSansCoder}
          className="font-semibold text-[#377CF3] underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
          data-demo-btp-formation=""
          data-placement="metier"
        >
          Découvrir la formation pour créer une application métier BTP
        </Link>
      </p>
    </section>
  );
}
