'use client';

import { useState } from 'react';
import {
  dupliquer2028PecOpcoAction,
  importerDocumentPecOpcoAction,
  marquerAlertePecOpcoAction,
  previsualiserPecOpcoAction,
  sauverReglagePecOpcoAction,
  sauverReglePecOpcoAction,
  validerReglePecOpcoAction,
} from '@/app/admin/pec-opco/actions';
import type { OpcoPecCalculResultat } from '@/lib/opco-pec/calcul';
import type { OpcoPecReglage, OpcoPecRegle } from '@/lib/opco-pec/types';

type Historique = {
  id: string;
  regle_id: string;
  statut: string;
  action: string;
  auteur: string | null;
  created_at: string;
};

type Alerte = {
  id: string;
  source_url: string;
  message: string;
  brouillon_regle_id: string | null;
  created_at: string;
  traitee: boolean;
};

export function OpcoPecAdminClient({
  regles,
  reglage,
  historique,
  alertes,
}: {
  regles: readonly OpcoPecRegle[];
  reglage: OpcoPecReglage;
  historique: readonly Historique[];
  alertes: readonly Alerte[];
}) {
  const [selection, setSelection] = useState(regles[0]?.id ?? '');
  const [payload, setPayload] = useState(
    JSON.stringify(regles.find((item) => item.id === selection) ?? regles[0] ?? {}, null, 2),
  );
  const [preview, setPreview] = useState<OpcoPecCalculResultat | null>(null);
  const courante = regles.find((item) => item.id === selection) ?? null;

  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <h2 className="text-base font-semibold text-slate-900">Réglages</h2>
        <form action={sauverReglagePecOpcoAction} className="mt-3 space-y-2 text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" name="atlas2026Valide" defaultChecked={reglage.atlas2026Valide} />
            Critères Atlas 2026 validés (affichage public uniquement pour un début en 2026)
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="ofcSubrogationFse"
              defaultChecked={reglage.ofcSubrogationFse}
            />
            Subrogation FSE+ OFC validée (sinon scénario théorique, admin uniquement)
          </label>
          <button className="rounded-lg bg-slate-900 px-3 py-2 text-white" type="submit">
            Enregistrer les réglages
          </button>
        </form>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-slate-900">Règles</h2>
          <form action={dupliquer2028PecOpcoAction}>
            <button className="rounded-lg border border-slate-300 px-3 py-2 text-sm" type="submit">
              Dupliquer la structure 2028 sans montants
            </button>
          </form>
        </div>
        <div className="mt-3 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b text-slate-500">
                <th className="py-2 pr-3">Règle</th>
                <th className="py-2 pr-3">OPCO</th>
                <th className="py-2 pr-3">Année</th>
                <th className="py-2 pr-3">Statut</th>
                <th className="py-2">Plafond horaire</th>
              </tr>
            </thead>
            <tbody>
              {regles.map((regle) => (
                <tr key={regle.id} className="border-b border-slate-100">
                  <td className="py-2 pr-3">
                    <button
                      type="button"
                      className="text-left text-[#377CF3]"
                      onClick={() => {
                        setSelection(regle.id);
                        setPayload(JSON.stringify(regle, null, 2));
                      }}
                    >
                      {regle.id}
                    </button>
                  </td>
                  <td className="py-2 pr-3">{regle.opco}</td>
                  <td className="py-2 pr-3">{regle.annee}</td>
                  <td className="py-2 pr-3">{regle.statut}</td>
                  <td className="py-2">{regle.plafondHoraireStagiaireHt ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {courante ? (
          <form action={sauverReglePecOpcoAction} className="mt-4 space-y-3">
            <label className="block text-sm font-medium text-slate-700" htmlFor="payload-regle">
              Saisie / modification — {courante.id}
            </label>
            <textarea
              id="payload-regle"
              name="payload"
              className="min-h-64 w-full rounded-lg border border-slate-300 p-3 font-mono text-xs"
              value={payload}
              onChange={(event) => setPayload(event.target.value)}
            />
            <div className="flex flex-wrap gap-2">
              <button className="rounded-lg bg-slate-900 px-3 py-2 text-sm text-white" type="submit">
                Enregistrer en l’état
              </button>
            </div>
          </form>
        ) : null}
        {courante && courante.statut !== 'validee' ? (
          <form action={validerReglePecOpcoAction} className="mt-2">
            <input type="hidden" name="id" value={courante.id} />
            <button className="rounded-lg bg-[#377CF3] px-3 py-2 text-sm text-white" type="submit">
              Valider avant publication
            </button>
          </form>
        ) : null}
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <h2 className="text-base font-semibold text-slate-900">Importer un document officiel</h2>
        <form action={importerDocumentPecOpcoAction} className="mt-3 grid gap-3 text-sm md:grid-cols-2">
          <input name="url" required placeholder="URL officielle" className="rounded-lg border px-3 py-2" />
          <input name="document" placeholder="Nom du document" className="rounded-lg border px-3 py-2" />
          <input name="page" placeholder="Page" className="rounded-lg border px-3 py-2" />
          <input name="annee" type="number" defaultValue={2027} className="rounded-lg border px-3 py-2" />
          <select name="opco" className="rounded-lg border px-3 py-2" defaultValue="Constructys">
            <option>Constructys</option>
            <option>Atlas</option>
          </select>
          <select name="branche" className="rounded-lg border px-3 py-2" defaultValue="batiment">
            <option value="batiment">Bâtiment</option>
            <option value="travaux-publics">Travaux publics</option>
            <option value="negoce">Négoce</option>
            <option value="bureaux-etudes">Bureaux d’études</option>
            <option value="economistes">Économistes</option>
          </select>
          <textarea
            name="extrait"
            required
            placeholder="Extrait du document officiel"
            className="min-h-24 rounded-lg border px-3 py-2 md:col-span-2"
          />
          <button className="rounded-lg bg-slate-900 px-3 py-2 text-white md:col-span-2" type="submit">
            Créer un brouillon sans montants
          </button>
        </form>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <h2 className="text-base font-semibold text-slate-900">Prévisualiser une simulation</h2>
        <form
          className="mt-3 grid gap-3 text-sm md:grid-cols-3"
          action={async (formData) => {
            const resultat = await previsualiserPecOpcoAction(formData);
            setPreview(resultat);
          }}
        >
          <input name="dateDebut" type="date" defaultValue="2027-03-10" className="rounded-lg border px-3 py-2" />
          <select name="activite" className="rounded-lg border px-3 py-2" defaultValue="batiment">
            <option value="batiment">Bâtiment</option>
            <option value="travaux-publics">Travaux publics</option>
            <option value="negoce">Négoce</option>
            <option value="bureau-etudes">Bureau d’études</option>
            <option value="economiste">Économiste</option>
          </select>
          <select name="dispositif" className="rounded-lg border px-3 py-2" defaultValue="pdc">
            <option value="pdc">PDC</option>
            <option value="fse-plus">FSE+</option>
          </select>
          <input name="effectifSalaries" type="number" defaultValue={8} className="rounded-lg border px-3 py-2" />
          <input name="dureeHeures" type="number" defaultValue={7} className="rounded-lg border px-3 py-2" />
          <input name="stagiaires" type="number" defaultValue={5} className="rounded-lg border px-3 py-2" />
          <select name="modalite" className="rounded-lg border px-3 py-2" defaultValue="intra">
            <option value="intra">Intra</option>
            <option value="collective">Session collective</option>
          </select>
          <input
            name="coutPedagogiqueHt"
            type="number"
            defaultValue={1550}
            className="rounded-lg border px-3 py-2"
          />
          <button className="rounded-lg bg-slate-900 px-3 py-2 text-white" type="submit">
            Calculer
          </button>
        </form>
        {preview ? (
          <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-50 p-3 text-xs">
            {JSON.stringify(preview, null, 2)}
          </pre>
        ) : null}
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <h2 className="text-base font-semibold text-slate-900">Alertes de veille</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {alertes.length === 0 ? <li>Aucune alerte.</li> : null}
          {alertes.map((alerte) => (
            <li key={alerte.id} className="rounded-lg border border-slate-100 p-3">
              <p>{alerte.message}</p>
              <p className="text-xs text-slate-500">{alerte.source_url}</p>
              {!alerte.traitee ? (
                <form action={marquerAlertePecOpcoAction} className="mt-2">
                  <input type="hidden" name="id" value={alerte.id} />
                  <button className="text-[#377CF3]" type="submit">
                    Marquer comme traitée
                  </button>
                </form>
              ) : (
                <p className="text-xs text-slate-500">Traitée</p>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <h2 className="text-base font-semibold text-slate-900">Historique</h2>
        <ul className="mt-3 space-y-1 text-sm">
          {historique.length === 0 ? <li>Aucun historique.</li> : null}
          {historique.map((item) => (
            <li key={item.id}>
              {item.created_at} · {item.action} · {item.regle_id} · {item.statut} ·{' '}
              {item.auteur ?? '—'}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
