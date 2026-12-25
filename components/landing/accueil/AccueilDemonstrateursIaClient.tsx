'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import { trackDemonstrateur } from '@/lib/ga4-accueil-ux';
import {
  DEMONSTRATEUR_MENTION,
  DEMONSTRATEURS_IA_BTP,
  type DemonstrateurIaBtp,
} from '@/lib/demonstrateurs-ia-btp';
import { OFC_CTA_PRIMARY, OFC_CTA_SECONDARY, OFC_LINK } from '@/lib/ofc-interaction-classes';

function Resultat({ demo }: { demo: DemonstrateurIaBtp }) {
  return (
    <div>
      {demo.resultats.map((bloc) => (
        <div key={bloc.titre} className="mt-4 first:mt-0">
          <h4 className="text-sm font-semibold text-[#081A3D]">{bloc.titre}</h4>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm leading-relaxed text-[#42526B]">
            {bloc.lignes.map((ligne) => (
              <li key={ligne}>{ligne}</li>
            ))}
          </ul>
        </div>
      ))}
      <aside className="mt-5 rounded-[8px] border border-[#DAE3F0] bg-[#F7F9FC] p-4">
        <h4 className="text-sm font-semibold text-[#081A3D]">Points à vérifier</h4>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-[#42526B]">
          {demo.pointsAVerifier.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </aside>
      <p className="mt-4">
        <Link href={demo.formationHref} className={`${OFC_LINK} text-sm font-semibold`}>
          {demo.formationLabel}
        </Link>
      </p>
    </div>
  );
}

export function AccueilDemonstrateursIaClient() {
  const labelId = useId();
  const [demoId, setDemoId] = useState(DEMONSTRATEURS_IA_BTP[0]?.id ?? 'dce');
  const [revealed, setRevealed] = useState(false);
  const demo = DEMONSTRATEURS_IA_BTP.find((item) => item.id === demoId) ?? DEMONSTRATEURS_IA_BTP[0];

  if (!demo) return null;

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-labelledby={labelId}>
        <p id={labelId} className="sr-only">
          Choisir un cas d’usage
        </p>
        {DEMONSTRATEURS_IA_BTP.map((item) => {
          const selected = item.id === demo.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              className={`min-h-11 rounded-[8px] border px-3 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3] ${
                selected
                  ? 'border-[#377CF3] bg-[#377CF3] text-white'
                  : 'border-[#DAE3F0] bg-white text-[#081A3D]'
              }`}
              onClick={() => {
                setDemoId(item.id);
                setRevealed(false);
                trackDemonstrateur('select', item.id);
              }}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <article className="rounded-[12px] border border-[#DAE3F0] bg-white p-5">
          <h3 className="font-display text-lg font-bold text-[#081A3D]">Document source</h3>
          <p className="mt-1 text-sm text-[#42526B]">{demo.sourceTitre}</p>
          <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#42526B]">
            {demo.sourceTexte}
          </pre>
        </article>
        <article className="rounded-[12px] border border-[#DAE3F0] bg-white p-5">
          <h3 className="font-display text-lg font-bold text-[#081A3D]">Résultat structuré</h3>
          {revealed ? (
            <div className="mt-3">
              <Resultat demo={demo} />
            </div>
          ) : (
            <p className="mt-3 text-sm leading-relaxed text-[#42526B]">
              Affichez le résultat prédéfini correspondant à cet exemple fictif. Aucune analyse en
              temps réel n’est lancée.
            </p>
          )}
        </article>
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          className={OFC_CTA_PRIMARY}
          onClick={() => {
            setRevealed(true);
            trackDemonstrateur('afficher', demo.id);
          }}
        >
          Afficher le résultat
        </button>
        <button
          type="button"
          className={OFC_CTA_SECONDARY}
          onClick={() => {
            setRevealed(false);
            trackDemonstrateur('reset', demo.id);
          }}
        >
          Réinitialiser
        </button>
      </div>
      <p className="mt-3 text-sm text-[#42526B]">{DEMONSTRATEUR_MENTION}</p>
    </div>
  );
}
