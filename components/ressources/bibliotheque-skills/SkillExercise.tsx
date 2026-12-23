'use client';

import { useState } from 'react';
import { EXERCISE_NOTES } from '@/lib/bibliotheque-skills/page-content';
import { copyText } from './copy-text';

export function SkillExercise() {
  const [showResult, setShowResult] = useState(false);
  const [copyState, setCopyState] = useState<'idle' | 'ok' | 'manual'>('idle');

  return (
    <section id="exercice-skill" className="mt-12 scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-5 md:p-6">
      <h2 className="font-display text-2xl font-bold text-slate-900">Testez votre premier Skill IA</h2>
      <p className="mt-3 text-sm text-slate-600">
        Exemple fictif commun aux deux tutoriels. Cette démonstration est statique : elle ne simule
        pas une analyse en temps réel.
      </p>
      <pre className="mt-4 whitespace-pre-wrap rounded-xl bg-slate-50 p-4 text-sm text-slate-700">{EXERCISE_NOTES}</pre>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={async () => {
            const ok = await copyText(EXERCISE_NOTES);
            setCopyState(ok ? 'ok' : 'manual');
          }}
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
        >
          Copier les notes
        </button>
        <button
          type="button"
          onClick={() => setShowResult(true)}
          className="rounded-lg bg-[#377CF3] px-3 py-2 text-sm font-semibold text-white"
        >
          Afficher le résultat attendu
        </button>
        <button
          type="button"
          onClick={() => setShowResult(false)}
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
        >
          Masquer le résultat
        </button>
      </div>
      <p className="mt-2 text-sm text-slate-600" aria-live="polite">
        {copyState === 'ok' ? 'Notes copiées.' : null}
        {copyState === 'manual'
          ? 'La copie automatique a échoué. Sélectionnez les notes pour les copier manuellement.'
          : null}
      </p>

      {showResult ? (
        <div className="mt-5 space-y-4 text-sm text-slate-700">
          <div>
            <h3 className="font-semibold text-slate-900">Synthèse de la réunion</h3>
            <p className="mt-2">
              Réunion du lundi 8 mars 2027, Résidence Les Jardins, bâtiment B, 42 logements
              collectifs. Le plaquiste annonce trois jours de retard au R+2. Les réservations
              électriques restent à vérifier. Le plombier doit intervenir le 10 mars. Une
              infiltration est signalée dans le logement B203, sans origine connue. La livraison des
              menuiseries est annoncée le 15 mars. La prochaine réunion est prévue le 15 mars à 9 h.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full border border-slate-200 text-left text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-3 py-2">Lot</th>
                  <th className="px-3 py-2">Action</th>
                  <th className="px-3 py-2">Responsable</th>
                  <th className="px-3 py-2">Échéance</th>
                  <th className="px-3 py-2">Statut</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-200">
                  <td className="px-3 py-2">Plâtrerie</td>
                  <td className="px-3 py-2">Analyser l’incidence du retard annoncé au R+2</td>
                  <td className="px-3 py-2">À désigner</td>
                  <td className="px-3 py-2">À confirmer</td>
                  <td className="px-3 py-2">À suivre</td>
                </tr>
                <tr className="border-t border-slate-200">
                  <td className="px-3 py-2">Électricité</td>
                  <td className="px-3 py-2">Vérifier les réservations électriques</td>
                  <td className="px-3 py-2">À désigner</td>
                  <td className="px-3 py-2">À confirmer</td>
                  <td className="px-3 py-2">À faire</td>
                </tr>
                <tr className="border-t border-slate-200">
                  <td className="px-3 py-2">Plomberie</td>
                  <td className="px-3 py-2">Intervention du plombier</td>
                  <td className="px-3 py-2">Plombier</td>
                  <td className="px-3 py-2">10 mars</td>
                  <td className="px-3 py-2">Annoncé</td>
                </tr>
                <tr className="border-t border-slate-200">
                  <td className="px-3 py-2">À confirmer</td>
                  <td className="px-3 py-2">Vérifier l’infiltration du logement B203</td>
                  <td className="px-3 py-2">À désigner</td>
                  <td className="px-3 py-2">Avant le 12 mars</td>
                  <td className="px-3 py-2">À faire</td>
                </tr>
                <tr className="border-t border-slate-200">
                  <td className="px-3 py-2">Menuiseries</td>
                  <td className="px-3 py-2">Livraison annoncée</td>
                  <td className="px-3 py-2">À confirmer</td>
                  <td className="px-3 py-2">15 mars</td>
                  <td className="px-3 py-2">Annoncé</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Points de vigilance</h3>
            <ul className="mt-2 list-disc pl-5">
              <li>Retard annoncé du plaquiste.</li>
              <li>Incidence sur le planning à analyser.</li>
              <li>Infiltration dont l’origine reste inconnue.</li>
              <li>Responsable de la vérification à désigner.</li>
              <li>Réservations électriques à contrôler.</li>
            </ul>
          </div>
        </div>
      ) : null}
    </section>
  );
}
