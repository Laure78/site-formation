'use client';

import { RoiEuroField, RoiNumberField } from '@/components/simulateur-roi/RoiFields';
import { creerGroupeVide, creerTacheVide } from '@/lib/simulateur-roi/defaults';
import { ROI_METIERS, tachesPourMetier } from '@/lib/simulateur-roi/taches';
import type { RoiGroupeSaisie, RoiMetierId, RoiSaisie, RoiTacheSaisie } from '@/lib/simulateur-roi/types';

type Props = {
  saisie: RoiSaisie;
  onChange: (next: RoiSaisie) => void;
};

export function RoiDetailedForm({ saisie, onChange }: Props) {
  const setGroupes = (groupes: RoiGroupeSaisie[]) =>
    onChange({ ...saisie, exempleFictif: false, groupes });

  const updateGroupe = (id: string, partial: Partial<RoiGroupeSaisie>) => {
    setGroupes(saisie.groupes.map((groupe) => (groupe.id === id ? { ...groupe, ...partial } : groupe)));
  };

  const updateTache = (groupeId: string, tacheId: string, partial: Partial<RoiTacheSaisie>) => {
    setGroupes(
      saisie.groupes.map((groupe) =>
        groupe.id !== groupeId
          ? groupe
          : {
              ...groupe,
              taches: groupe.taches.map((tache) =>
                tache.id === tacheId ? { ...tache, ...partial } : tache,
              ),
            },
      ),
    );
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-lg font-bold text-[#0b1f4d]">Mode détaillé</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#42526b]">
          Calculez par métier et par tâche. Aucun gain de temps n’est prérempli. Le temps de
          contrôle humain s’ajoute au temps après IA : ne le comptez pas deux fois.
        </p>
      </div>

      {saisie.groupes.map((groupe) => (
        <section
          key={groupe.id}
          className="rounded-xl border border-[#d7e5f7] bg-[#f7f9fc] p-4"
          aria-labelledby={`${groupe.id}-title`}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h3 id={`${groupe.id}-title`} className="font-semibold text-[#0b1f4d]">
              {groupe.nom}
            </h3>
            <button
              type="button"
              className="text-sm font-semibold text-[#b42318]"
              onClick={() => setGroupes(saisie.groupes.filter((item) => item.id !== groupe.id))}
            >
              Supprimer le groupe
            </button>
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <label className="text-sm font-semibold text-[#0b1f4d]">
              Nom du groupe
              <input
                className="mt-1 min-h-11 w-full rounded-lg border border-[#d7e5f7] bg-white px-3 text-sm"
                value={groupe.nom}
                onChange={(event) => updateGroupe(groupe.id, { nom: event.target.value })}
              />
            </label>
            <label className="text-sm font-semibold text-[#0b1f4d]">
              Métier
              <select
                className="mt-1 min-h-11 w-full rounded-lg border border-[#d7e5f7] bg-white px-3 text-sm"
                value={groupe.metier}
                onChange={(event) =>
                  updateGroupe(groupe.id, { metier: event.target.value as RoiMetierId })
                }
              >
                {ROI_METIERS.map((metier) => (
                  <option key={metier.id} value={metier.id}>
                    {metier.libelle}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-3">
            <RoiNumberField
              label="Effectif déclaré du groupe"
              unit="collaborateurs"
              value={groupe.collaborateursGroupe}
              onChange={(collaborateursGroupe) => updateGroupe(groupe.id, { collaborateursGroupe })}
              hint="Sert à repérer un double comptage. Les calculs utilisent l’effectif de chaque tâche."
            />
          </div>

          <div className="mt-4">
            <p className="text-sm font-semibold text-[#0b1f4d]">Ajouter une tâche de la bibliothèque</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {tachesPourMetier(groupe.metier).map((tache) => (
                <button
                  key={tache.id}
                  type="button"
                  className="rounded-full border border-[#d7e5f7] bg-white px-3 py-1.5 text-xs font-medium text-[#0b1f4d]"
                  onClick={() =>
                    updateGroupe(groupe.id, {
                      taches: [
                        ...groupe.taches,
                        creerTacheVide({
                          libelle: tache.libelle,
                          collaborateurs: groupe.collaborateursGroupe,
                        }),
                      ],
                    })
                  }
                >
                  {tache.libelle}
                </button>
              ))}
              <button
                type="button"
                className="rounded-full border border-[#377CF3] bg-white px-3 py-1.5 text-xs font-semibold text-[#377CF3]"
                onClick={() =>
                  updateGroupe(groupe.id, {
                    taches: [...groupe.taches, creerTacheVide({ collaborateurs: groupe.collaborateursGroupe })],
                  })
                }
              >
                Tâche personnalisée
              </button>
            </div>
          </div>

          <div className="mt-4 space-y-4">
            {groupe.taches.map((tache) => (
              <article key={tache.id} className="rounded-lg border border-[#d7e5f7] bg-white p-3">
                <div className="flex items-start justify-between gap-2">
                  <label className="min-w-0 flex-1 text-sm font-semibold text-[#0b1f4d]">
                    Tâche
                    <input
                      className="mt-1 min-h-11 w-full rounded-lg border border-[#d7e5f7] px-3 text-sm font-normal"
                      value={tache.libelle}
                      onChange={(event) =>
                        updateTache(groupe.id, tache.id, { libelle: event.target.value })
                      }
                    />
                  </label>
                  <button
                    type="button"
                    className="mt-6 text-xs font-semibold text-[#b42318]"
                    onClick={() =>
                      updateGroupe(groupe.id, {
                        taches: groupe.taches.filter((item) => item.id !== tache.id),
                      })
                    }
                  >
                    Supprimer
                  </button>
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <RoiNumberField
                    label="Collaborateurs concernés"
                    unit="personnes"
                    value={tache.collaborateurs}
                    onChange={(collaborateurs) => updateTache(groupe.id, tache.id, { collaborateurs })}
                  />
                  <RoiNumberField
                    label="Occurrences par semaine et par collaborateur"
                    unit="fois / semaine"
                    value={tache.occurrencesParSemaine}
                    onChange={(occurrencesParSemaine) =>
                      updateTache(groupe.id, tache.id, { occurrencesParSemaine })
                    }
                    step={0.5}
                  />
                  <RoiNumberField
                    label="Temps actuel par occurrence"
                    unit="minutes"
                    value={tache.tempsInitialMinutes}
                    onChange={(tempsInitialMinutes) =>
                      updateTache(groupe.id, tache.id, { tempsInitialMinutes })
                    }
                  />
                  <RoiNumberField
                    label="Temps estimé après utilisation de l’IA"
                    unit="minutes"
                    value={tache.tempsApresIaMinutes}
                    onChange={(tempsApresIaMinutes) =>
                      updateTache(groupe.id, tache.id, { tempsApresIaMinutes })
                    }
                    hint="Hors relecture humaine, si vous la saisissez à part."
                  />
                  <RoiNumberField
                    label="Temps supplémentaire de vérification humaine"
                    unit="minutes"
                    value={tache.tempsControleMinutes}
                    onChange={(tempsControleMinutes) =>
                      updateTache(groupe.id, tache.id, { tempsControleMinutes })
                    }
                  />
                  <RoiNumberField
                    label="Taux de réalisation"
                    unit="%"
                    value={Math.round(tache.tauxRealisation * 100)}
                    onChange={(pct) =>
                      updateTache(groupe.id, tache.id, {
                        tauxRealisation: Math.min(100, Math.max(0, pct)) / 100,
                      })
                    }
                    min={0}
                    max={100}
                  />
                  <RoiEuroField
                    label="Coût horaire chargé"
                    centimes={tache.coutHoraireCentimes}
                    onChange={(coutHoraireCentimes) =>
                      updateTache(groupe.id, tache.id, { coutHoraireCentimes })
                    }
                  />
                  <RoiNumberField
                    label="Semaines travaillées"
                    unit="semaines / an"
                    value={tache.semainesTravaillees}
                    onChange={(semainesTravaillees) =>
                      updateTache(groupe.id, tache.id, { semainesTravaillees })
                    }
                  />
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}

      <button
        type="button"
        className="inline-flex min-h-11 items-center rounded-[8px] border border-[#0b1f4d] px-4 text-sm font-semibold text-[#0b1f4d]"
        onClick={() => setGroupes([...saisie.groupes, creerGroupeVide()])}
      >
        Ajouter un groupe de collaborateurs
      </button>
    </div>
  );
}
