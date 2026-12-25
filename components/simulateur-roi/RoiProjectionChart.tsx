'use client';

import { formatEuro } from '@/lib/simulateur-roi/format';
import type { RoiMoisProjection } from '@/lib/simulateur-roi/types';

type Props = {
  projection: RoiMoisProjection[];
};

export function RoiProjectionChart({ projection }: Props) {
  const max = Math.max(
    1,
    ...projection.map((row) => Math.max(row.cumulValorisationCentimes, row.cumulCoutsCentimes)),
  );

  return (
    <section aria-labelledby="roi-projection-title" className="mt-6">
      <h3 id="roi-projection-title" className="font-display text-base font-bold text-[#0b1f4d]">
        Projection cumulée
      </h3>
      <p className="mt-1 text-xs text-[#64748b]">
        Valorisation théorique cumulée et coûts cumulés. Les coûts initiaux ne sont pas répétés.
      </p>
      <div className="mt-3 flex h-40 items-end gap-px overflow-x-auto" role="img" aria-label="Graphique de projection cumulée">
        {projection.map((row) => (
          <div key={row.mois} className="flex min-w-[8px] flex-1 flex-col justify-end gap-px">
            <div
              className="w-full rounded-t-sm bg-[#377CF3]"
              style={{ height: `${(row.cumulValorisationCentimes / max) * 100}%` }}
              title={`Mois ${row.mois} — valorisation ${formatEuro(row.cumulValorisationCentimes)}`}
            />
            <div
              className="w-full bg-[#0b1f4d]/70"
              style={{ height: `${(row.cumulCoutsCentimes / max) * 100}%` }}
              title={`Mois ${row.mois} — coûts ${formatEuro(row.cumulCoutsCentimes)}`}
            />
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-[#64748b]">
        Bleu : valorisation cumulée. Marine : coûts cumulés. Dernier mois :{' '}
        {projection.length > 0
          ? formatEuro(projection[projection.length - 1]!.cumulNetCentimes)
          : '—'}{' '}
        de valeur nette cumulée théorique.
      </p>
    </section>
  );
}

export function RoiCostValueChart({
  valorisationCentimes,
  coutTotalCentimes,
}: {
  valorisationCentimes: number;
  coutTotalCentimes: number;
}) {
  const max = Math.max(1, Math.abs(valorisationCentimes), Math.abs(coutTotalCentimes));
  return (
    <section aria-labelledby="roi-cout-valeur-title" className="mt-6">
      <h3 id="roi-cout-valeur-title" className="font-display text-base font-bold text-[#0b1f4d]">
        Coûts et valorisation
      </h3>
      <div className="mt-3 space-y-2">
        <Bar label="Valorisation annuelle" value={valorisationCentimes} max={max} color="bg-[#377CF3]" />
        <Bar label="Coût total année 1" value={coutTotalCentimes} max={max} color="bg-[#0b1f4d]" />
      </div>
    </section>
  );
}

function Bar({
  label,
  value,
  max,
  color,
}: {
  label: string;
  value: number;
  max: number;
  color: string;
}) {
  const width = `${Math.min(100, (Math.abs(value) / max) * 100)}%`;
  return (
    <div>
      <div className="flex justify-between text-xs text-[#42526b]">
        <span>{label}</span>
        <span>{formatEuro(value)}</span>
      </div>
      <div className="mt-1 h-3 overflow-hidden rounded-full bg-[#eef3f9]">
        <div className={`h-full ${color}`} style={{ width }} />
      </div>
    </div>
  );
}
