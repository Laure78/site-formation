import Link from 'next/link';
import { Reveal } from '@/components/motion/Reveal';
import { PREUVES, formatPreuvesMajLe } from '@/lib/constants';
import { LINKS } from '@/lib/internal-links';
import { OFC_SEC, OFC_SECTION_INNER } from '@/lib/ofc-section-classes';

export function AvisClientsIndicateursSection() {
  return (
    <section className={OFC_SEC.white} aria-labelledby="indicateurs-satisfaction-title">
      <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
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
          <ul className="mt-6 space-y-3 text-sm text-slate-700 md:text-base">
            <li>
              <span className="font-semibold text-slate-900">Satisfaction globale :</span> {PREUVES.satisfaction}
              /5 — {PREUVES.repondants} répondants, période {PREUVES.periode}.
            </li>
            <li>
              <span className="font-semibold text-slate-900">Dernière mise à jour :</span>{' '}
              {formatPreuvesMajLe(PREUVES.majAt)}.
            </li>
            <li>
              <span className="font-semibold text-slate-900">Source :</span> questionnaires Qualiopi OFC
              (pas la note Google Business Profile).
            </li>
          </ul>
          <p className="mt-6">
            <Link
              href={LINKS.indicateursResultats}
              className="font-semibold text-[var(--accent)] hover:underline"
            >
              Consulter tous les indicateurs de résultats
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}