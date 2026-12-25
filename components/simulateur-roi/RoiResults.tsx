'use client';

import { RoiCostValueChart, RoiProjectionChart } from '@/components/simulateur-roi/RoiProjectionChart';
import { RoiScenarioComparison } from '@/components/simulateur-roi/RoiScenarioComparison';
import {
  SIMULATEUR_ROI_CAPACITE,
  SIMULATEUR_ROI_DISCLAIMER,
} from '@/lib/simulateur-roi/copy';
import { formatEuro, formatHeures, formatMois, formatPourcent } from '@/lib/simulateur-roi/format';
import type { RoiResultat, RoiSaisie } from '@/lib/simulateur-roi/types';

type Props = {
  saisie: RoiSaisie;
  resultat: RoiResultat;
  onChangeTaux: (id: 'prudent' | 'central' | 'favorable', taux: number) => void;
};

export function RoiResults({ saisie, resultat, onChangeTaux }: Props) {
  const i = resultat.indicateurs;
  const cards = [
    ['Heures libérées / semaine', formatHeures(i.heuresSemaine)],
    ['Heures libérées / an', formatHeures(i.heuresAnnuelles)],
    ['Valorisation annuelle', formatEuro(i.valorisationCentimes)],
    ['Investissement initial net', formatEuro(i.investissementInitialNetCentimes)],
    ['Coûts récurrents', formatEuro(i.coutsRecurrentsAnnuelsCentimes)],
    ['Valeur nette théorique', formatEuro(i.valeurNetteCentimes)],
    ['ROI économique théorique', formatPourcent(i.roiPourcent)],
    [
      'Délai d’équilibre théorique',
      i.delaiEquilibreMois == null ? i.delaiEquilibreLibelle : formatMois(i.delaiEquilibreMois),
    ],
    [
      'Seuil de rentabilité',
      i.seuilHeures == null ? 'Non calculable' : formatHeures(i.seuilHeures),
    ],
  ] as const;

  return (
    <div id="roi-resultats" aria-live="polite">
      <h2 className="font-display text-xl font-bold text-[#0b1f4d]">Résultats</h2>
      {saisie.exempleFictif ? (
        <p className="mt-2 rounded-lg bg-[#fff7ed] px-3 py-2 text-sm text-[#9a3412]">
          Exemple pédagogique fictif. Ces chiffres ne décrivent pas un client réel.
        </p>
      ) : null}
      <dl className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {cards.map(([label, value]) => (
          <div key={label} className="rounded-xl border border-[#d7e5f7] bg-white p-3">
            <dt className="text-xs text-[#64748b]">{label}</dt>
            <dd className="mt-1 text-sm font-semibold text-[#0b1f4d]">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 rounded-xl border border-[#d7e5f7] bg-[#f7f9fc] p-3 text-sm text-[#42526b]">
        <p>
          Temps potentiellement libéré : <strong>{formatHeures(i.heuresAnnuelles)}</strong>
        </p>
        <p className="mt-1">
          Valorisation théorique du temps : <strong>{formatEuro(i.valorisationCentimes)}</strong>
        </p>
        <p className="mt-1">
          Économies financières documentées :{' '}
          <strong>{formatEuro(i.economiesDocumenteesCentimes)}</strong>
        </p>
        <p className="mt-1">
          Coûts de formation : <strong>{formatEuro(saisie.coutsInitiaux.formationCentimes)}</strong>
        </p>
        <p className="mt-1">
          Coûts de déploiement (hors formation) :{' '}
          <strong>
            {formatEuro(
              i.investissementInitialBrutCentimes - saisie.coutsInitiaux.formationCentimes,
            )}
          </strong>
        </p>
        <p className="mt-2 text-xs leading-relaxed">{SIMULATEUR_ROI_CAPACITE}</p>
      </div>

      {resultat.alertes.length > 0 ? (
        <ul className="mt-3 space-y-2">
          {resultat.alertes.map((alerte) => (
            <li key={alerte.code} role="status" className="text-xs text-[#9a3412]">
              {alerte.message}
            </li>
          ))}
        </ul>
      ) : null}

      <RoiCostValueChart
        valorisationCentimes={i.valorisationCentimes}
        coutTotalCentimes={i.coutTotalAnnee1Centimes}
      />
      <RoiScenarioComparison saisie={saisie} scenarios={resultat.scenarios} onChangeTaux={onChangeTaux} />

      {resultat.parMetier.length > 0 ? (
        <section className="mt-6">
          <h3 className="font-display text-base font-bold text-[#0b1f4d]">Répartition par métier</h3>
          <ul className="mt-2 space-y-1 text-sm text-[#42526b]">
            {resultat.parMetier.map((item) => (
              <li key={item.metier}>
                {item.libelle} — {formatHeures(item.heuresAnnuelles)} ·{' '}
                {formatEuro(item.valorisationCentimes)}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {resultat.taches.length > 0 ? (
        <section className="mt-6">
          <h3 className="font-display text-base font-bold text-[#0b1f4d]">Répartition par tâche</h3>
          <ul className="mt-2 space-y-1 text-sm text-[#42526b]">
            {resultat.taches.map((tache) => (
              <li key={tache.id}>
                {tache.libelle} — {formatHeures(tache.heuresAnnuelles)} ·{' '}
                {formatEuro(tache.valorisationCentimes)}
                {tache.heuresAnnuelles < 0 ? ' (gain négatif)' : ''}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <RoiProjectionChart projection={resultat.projection} />

      <p className="mt-4 text-xs leading-relaxed text-[#64748b]">{SIMULATEUR_ROI_DISCLAIMER}</p>
      <p className="mt-2 text-xs leading-relaxed text-[#64748b]">
        Le délai d’équilibre théorique n’est pas un délai de récupération de trésorerie.
      </p>
    </div>
  );
}
