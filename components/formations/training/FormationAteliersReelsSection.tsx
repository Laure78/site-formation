import Link from 'next/link';
import type { CatalogueAteliersReelsConfig } from '@/lib/catalogue-formation-ateliers-reels';
import { TRAINING_ANCHOR } from '@/lib/training-fiche-nav';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { TrainingSection } from '@/components/formations/training/TrainingSection';

type Props = {
  config: CatalogueAteliersReelsConfig;
};

/** Cartes tâches travaillées en session — fiches MOE et conduite de travaux. */
export function FormationAteliersReelsSection({ config }: Props) {
  const title = config.title ?? 'Quelles tâches travaille-t-on en atelier ?';

  return (
    <TrainingSection
      id={TRAINING_ANCHOR.ateliersReels}
      title={title}
      tone="muted"
      description={config.intro}
    >
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {config.cards.map((card) => (
          <li
            key={`${card.href}-${card.title}`}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h3 className="font-display text-lg font-semibold text-slate-900">{card.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{card.description}</p>
            <p className="mt-4">
              <Link href={card.href} className={`${OFC_LINK} text-sm font-semibold`}>
                {card.linkLabel}
              </Link>
            </p>
          </li>
        ))}
      </ul>

      {config.crossPromo ? (
        <div className="mt-8 rounded-2xl border border-[#377CF3]/30 bg-[#377CF3]/5 px-5 py-6 md:px-8">
          <h3 className="font-display text-lg font-semibold text-slate-900">{config.crossPromo.title}</h3>
          <p className="mt-2 text-base leading-relaxed text-slate-700">{config.crossPromo.body}</p>
          <p className="mt-4">
            <Link href={config.crossPromo.href} className={`${OFC_LINK} font-semibold`}>
              {config.crossPromo.linkLabel}
            </Link>
          </p>
        </div>
      ) : null}
    </TrainingSection>
  );
}