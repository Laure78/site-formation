'use client';

import Link from 'next/link';
import { useMemo, useState, useSyncExternalStore } from 'react';
import { CtaDevis } from '@/components/CtaDevis';
import { CtaVisio } from '@/components/CtaVisio';
import { RoiDetailedForm } from '@/components/simulateur-roi/RoiDetailedForm';
import { RoiFinanceForm } from '@/components/simulateur-roi/RoiFinanceForm';
import { RoiQuickForm } from '@/components/simulateur-roi/RoiQuickForm';
import { RoiResults } from '@/components/simulateur-roi/RoiResults';
import { contactDevisHref } from '@/lib/contact-href';
import { sendGa4Event } from '@/lib/ga4-analytics';
import { LINKS } from '@/lib/internal-links';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import {
  effacerBudgetPourRoi,
  lireBudgetPourRoi,
} from '@/lib/simulateur-roi/budget-handoff';
import { calculerRoi } from '@/lib/simulateur-roi/calculations';
import { creerExempleFictif, creerSaisieVide } from '@/lib/simulateur-roi/defaults';
import { formatEuro } from '@/lib/simulateur-roi/format';
import { telechargerRoiPdf } from '@/lib/simulateur-roi/pdf';
import { buildRoiMailto, buildRoiShareText } from '@/lib/simulateur-roi/share';
import type { RoiSaisie } from '@/lib/simulateur-roi/types';

function subscribeNoop() {
  return () => undefined;
}

export function RoiSimulator() {
  const [saisie, setSaisie] = useState<RoiSaisie>(() => creerExempleFictif());
  const budgetStocke = useSyncExternalStore(subscribeNoop, lireBudgetPourRoi, () => null);
  const [budgetIgnore, setBudgetIgnore] = useState(false);
  const budgetPropose = budgetIgnore ? null : budgetStocke;
  const [copieOk, setCopieOk] = useState(false);
  const [pdfErreur, setPdfErreur] = useState<string | null>(null);
  const resultat = useMemo(() => calculerRoi(saisie), [saisie]);

  const devisHref = contactDevisHref({
    src: 'simulateur-roi',
    objet: 'intra',
    formation: 'Formation IA BTP intra-entreprise',
  });

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(20rem,0.95fr)] lg:items-start">
      <div className="min-w-0 space-y-6">
        {budgetPropose != null ? (
          <div className="rounded-xl border border-[#d7e5f7] bg-white p-4">
            <p className="text-sm text-[#0b1f4d]">
              Un budget de {formatEuro(budgetPropose)} a été estimé par le simulateur de coût.
              Souhaitez-vous le reprendre comme coût pédagogique de la formation ?
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                className="inline-flex min-h-11 items-center rounded-[8px] bg-[#377CF3] px-4 text-sm font-semibold text-white"
                onClick={() => {
                  setSaisie((current) => ({
                    ...current,
                    exempleFictif: false,
                    coutsInitiaux: {
                      ...current.coutsInitiaux,
                      formationCentimes: budgetPropose,
                    },
                  }));
                  effacerBudgetPourRoi();
                  setBudgetIgnore(true);
                }}
              >
                Reprendre ce budget
              </button>
              <button
                type="button"
                className="inline-flex min-h-11 items-center rounded-[8px] border border-[#0b1f4d] px-4 text-sm font-semibold text-[#0b1f4d]"
                onClick={() => {
                  effacerBudgetPourRoi();
                  setBudgetIgnore(true);
                }}
              >
                Ignorer
              </button>
            </div>
          </div>
        ) : null}

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Mode de simulation">
          <button
            type="button"
            role="tab"
            aria-selected={saisie.mode === 'rapide'}
            className={`min-h-11 rounded-[8px] px-4 text-sm font-semibold ${
              saisie.mode === 'rapide'
                ? 'bg-[#377CF3] text-white'
                : 'border border-[#d7e5f7] bg-white text-[#0b1f4d]'
            }`}
            onClick={() => {
              setSaisie((current) => ({ ...current, mode: 'rapide', exempleFictif: current.mode === 'rapide' ? current.exempleFictif : false }));
              sendGa4Event('simulateur_roi_mode', { mode: 'rapide', page_path: window.location.pathname });
            }}
          >
            Mode rapide
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={saisie.mode === 'detaille'}
            className={`min-h-11 rounded-[8px] px-4 text-sm font-semibold ${
              saisie.mode === 'detaille'
                ? 'bg-[#377CF3] text-white'
                : 'border border-[#d7e5f7] bg-white text-[#0b1f4d]'
            }`}
            onClick={() => {
              setSaisie((current) => ({ ...current, mode: 'detaille', exempleFictif: false }));
              sendGa4Event('simulateur_roi_mode', { mode: 'detaille', page_path: window.location.pathname });
            }}
          >
            Mode détaillé
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="inline-flex min-h-11 items-center rounded-[8px] border border-[#0b1f4d] px-4 text-sm font-semibold text-[#0b1f4d]"
            onClick={() => setSaisie(creerExempleFictif())}
          >
            Charger l’exemple fictif
          </button>
          <button
            type="button"
            className="inline-flex min-h-11 items-center rounded-[8px] border border-[#d7e5f7] px-4 text-sm font-semibold text-[#0b1f4d]"
            onClick={() => setSaisie(creerSaisieVide())}
          >
            Réinitialiser
          </button>
        </div>

        <div className="rounded-2xl border border-[#d7e5f7] bg-white p-4 md:p-5">
          {saisie.mode === 'rapide' ? (
            <RoiQuickForm saisie={saisie} onChange={setSaisie} />
          ) : (
            <RoiDetailedForm saisie={saisie} onChange={setSaisie} />
          )}
        </div>

        <div className="rounded-2xl border border-[#d7e5f7] bg-white p-4 md:p-5">
          <RoiFinanceForm saisie={saisie} onChange={setSaisie} />
        </div>
      </div>

      <aside className="min-w-0 space-y-4 lg:sticky lg:top-24 lg:max-h-[calc(100vh-6.5rem)] lg:overflow-y-auto lg:pr-1">
        <p className="lg:hidden">
          <a href="#roi-resultats" className={OFC_LINK}>
            Voir le résumé des résultats
          </a>
        </p>
        <div className="rounded-2xl border border-[#d7e5f7] bg-white p-4 md:p-5">
          <RoiResults
            saisie={saisie}
            resultat={resultat}
            onChangeTaux={(id, taux) =>
              setSaisie((current) => ({
                ...current,
                exempleFictif: false,
                scenarios: { ...current.scenarios, [id]: taux },
              }))
            }
          />
        </div>

        <div className="rounded-2xl border border-[#d7e5f7] bg-white p-4">
          <h2 className="font-display text-base font-bold text-[#0b1f4d]">
            Partager cette estimation avec ma direction
          </h2>
          <div className="mt-3 flex flex-col gap-2">
            <button
              type="button"
              className="inline-flex min-h-11 items-center justify-center rounded-[8px] bg-[#377CF3] px-4 text-sm font-semibold text-white"
              onClick={() => {
                setPdfErreur(null);
                void telechargerRoiPdf(saisie, resultat).catch(() => {
                  setPdfErreur('Le PDF n’a pas pu être généré. Réessayez ou copiez la synthèse.');
                });
                sendGa4Event('simulateur_roi_pdf', { page_path: window.location.pathname });
              }}
            >
              Télécharger mon estimation ROI
            </button>
            <button
              type="button"
              className="inline-flex min-h-11 items-center justify-center rounded-[8px] border border-[#0b1f4d] px-4 text-sm font-semibold text-[#0b1f4d]"
              onClick={async () => {
                await navigator.clipboard.writeText(buildRoiShareText(saisie, resultat));
                setCopieOk(true);
                sendGa4Event('simulateur_roi_copy', { page_path: window.location.pathname });
              }}
            >
              Copier une synthèse
            </button>
            {copieOk ? (
              <p className="text-xs text-[#0b1f4d]" role="status">
                Synthèse copiée.
              </p>
            ) : null}
            {pdfErreur ? (
              <p className="text-xs text-[#b42318]" role="alert">
                {pdfErreur}
              </p>
            ) : null}
            <a
              href={buildRoiMailto(saisie, resultat)}
              className="inline-flex min-h-11 items-center justify-center rounded-[8px] border border-[#d7e5f7] px-4 text-sm font-semibold text-[#0b1f4d]"
            >
              Ouvrir un brouillon d’email
            </a>
            <CtaDevis href={devisHref} />
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#64748b]">
            Aucun email n’est envoyé automatiquement. Le PDF n’est ni un devis, ni une garantie de
            résultat. Aucune adresse e-mail n’est demandée pour le télécharger.
          </p>
        </div>

        <div className="rounded-2xl border border-[#d7e5f7] bg-white p-4">
          <div className="flex flex-col gap-2">
            <Link
              href={LINKS.formationIaIntraEntrepriseBtp}
              className="inline-flex min-h-11 items-center justify-center rounded-[8px] border border-[#0b1f4d] px-4 text-sm font-semibold text-[#0b1f4d]"
            >
              Organiser une formation intra-entreprise
            </Link>
            <CtaVisio src="simulateur-roi" variant="secondary" />
          </div>
          <p className="mt-3 text-sm">
            <Link href={LINKS.simulateurCoutFormation} className={OFC_LINK}>
              Estimer d’abord le coût de la formation
            </Link>
          </p>
        </div>
      </aside>
    </div>
  );
}
