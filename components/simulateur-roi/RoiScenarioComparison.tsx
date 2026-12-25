'use client';

import { formatEuro, formatHeures, formatMois, formatPourcent } from '@/lib/simulateur-roi/format';
import type { RoiSaisie, RoiScenarioResultat } from '@/lib/simulateur-roi/types';

type Props = {
  saisie: RoiSaisie;
  scenarios: RoiScenarioResultat[];
  onChangeTaux: (id: 'prudent' | 'central' | 'favorable', taux: number) => void;
};

export function RoiScenarioComparison({ saisie, scenarios, onChangeTaux }: Props) {
  return (
    <section aria-labelledby="roi-scenarios-title" className="mt-6">
      <h3 id="roi-scenarios-title" className="font-display text-base font-bold text-[#0b1f4d]">
        Comparaison des scénarios
      </h3>
      <p className="mt-1 text-xs leading-relaxed text-[#64748b]">
        Taux illustratifs et modifiables : 50 %, 75 % et 100 %. Ce ne sont pas des statistiques de
        performance.
      </p>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {(['prudent', 'central', 'favorable'] as const).map((id) => (
          <label key={id} className="text-xs font-semibold text-[#0b1f4d]">
            {id === 'prudent' ? 'Prudent' : id === 'central' ? 'Central' : 'Favorable'} (%)
            <input
              type="text"
              inputMode="numeric"
              className="mt-1 min-h-10 w-full rounded-lg border border-[#d7e5f7] px-2 text-sm"
              value={Math.round(saisie.scenarios[id] * 100)}
              onChange={(event) => {
                const pct = Number(event.target.value.replace(',', '.'));
                if (Number.isFinite(pct)) onChangeTaux(id, Math.min(100, Math.max(0, pct)) / 100);
              }}
            />
          </label>
        ))}
      </div>
      <div className="mt-3 overflow-x-auto">
        <table className="min-w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#d7e5f7] text-[#0b1f4d]">
              <th className="py-2 pr-3 font-semibold">Indicateur</th>
              {scenarios.map((scenario) => (
                <th key={scenario.id} className="py-2 pr-3 font-semibold">
                  {scenario.libelle}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-[#42526b]">
            <tr className="border-b border-[#eef3f9]">
              <td className="py-2 pr-3">Temps annuel libéré</td>
              {scenarios.map((scenario) => (
                <td key={scenario.id} className="py-2 pr-3">
                  {formatHeures(scenario.indicateurs.heuresAnnuelles)}
                </td>
              ))}
            </tr>
            <tr className="border-b border-[#eef3f9]">
              <td className="py-2 pr-3">Valorisation annuelle</td>
              {scenarios.map((scenario) => (
                <td key={scenario.id} className="py-2 pr-3">
                  {formatEuro(scenario.indicateurs.valorisationCentimes)}
                </td>
              ))}
            </tr>
            <tr className="border-b border-[#eef3f9]">
              <td className="py-2 pr-3">Coût total</td>
              {scenarios.map((scenario) => (
                <td key={scenario.id} className="py-2 pr-3">
                  {formatEuro(scenario.indicateurs.coutTotalAnnee1Centimes)}
                </td>
              ))}
            </tr>
            <tr className="border-b border-[#eef3f9]">
              <td className="py-2 pr-3">Valeur nette</td>
              {scenarios.map((scenario) => (
                <td key={scenario.id} className="py-2 pr-3">
                  {formatEuro(scenario.indicateurs.valeurNetteCentimes)}
                </td>
              ))}
            </tr>
            <tr className="border-b border-[#eef3f9]">
              <td className="py-2 pr-3">ROI théorique</td>
              {scenarios.map((scenario) => (
                <td key={scenario.id} className="py-2 pr-3">
                  {formatPourcent(scenario.indicateurs.roiPourcent)}
                </td>
              ))}
            </tr>
            <tr>
              <td className="py-2 pr-3">Délai d’équilibre</td>
              {scenarios.map((scenario) => (
                <td key={scenario.id} className="py-2 pr-3">
                  {scenario.indicateurs.delaiEquilibreMois == null
                    ? 'Non atteint'
                    : formatMois(scenario.indicateurs.delaiEquilibreMois)}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
