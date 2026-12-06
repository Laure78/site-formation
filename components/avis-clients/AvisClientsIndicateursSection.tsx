import Link from 'next/link';
import { Reveal } from '@/components/motion/Reveal';
import { PREUVES, formatPreuvesMajLe } from '@/lib/constants';
import { LINKS } from '@/lib/internal-links';
import { OFC_SEC, OFC_SECTION_INNER } from '@/lib/ofc-section-classes';

export function AvisClientsIndicateursSection() {
  return (
    <section
      className={`${OFC_SEC.soft} border-y border-[#377CF3]/10`}
      aria-labelledby="indicateurs-satisfaction-title"
    >
      <div className={`${OFC_SECTION_INNER} max-w-4xl`}>
        <Reveal>
          <h2
            id="indicateurs-satisfaction-title"
            className="font-display text-2xl font-bold text-slate-900 md:text-2xl"
          >
            Indicateurs de satisfaction Qualiopi
          </h2>
          <p className="mt-4 text-slate-600 md:text-lg">
            Les avis Google et les résultats des questionnaires de satisfaction ne mesurent pas la même
            chose. Les indicateurs ci-dessous proviennent des évaluations recueillies à l&apos;issue des
            sessions OFC, publiés sur la page officielle{' '}
            <Link
              href={LINKS.indicateursResultats}
              className="font-medium text-[var(--accent)] hover:underline"
            >
              indicateurs de résultats
            </Link>
            .
          </p>

          <div className="mt-8 rounded-2xl border border-white/80 bg-white/90 p-6 shadow-sm md:p-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#377CF3]">
              Questionnaires à chaud (sessions OFC)
            </p>
            <p className="mt-3 font-display text-4xl font-bold text-[#377CF3] md:text-5xl">
              {PREUVES.satisfaction}
            </p>
            <p className="mt-2 text-base text-slate-700">
              {PREUVES.repondants} répondants · période {PREUVES.periode}
            </p>
            <p className="mt-4 text-sm text-slate-600">
              Dernière mise à jour : {formatPreuvesMajLe(PREUVES.majAt)}. Source : questionnaires
              Qualiopi OFC — pas la note Google Business Profile.
            </p>
          </div>

          <p className="mt-6">
            <Link
              href={LINKS.indicateursResultats}
              className="font-semibold text-[var(--accent)] hover:underline"
            >
              Voir les indicateurs de résultats →
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}