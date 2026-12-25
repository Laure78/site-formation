'use client';

import { RoiEuroField, RoiNumberField } from '@/components/simulateur-roi/RoiFields';
import { SIMULATEUR_ROI_FINANCEMENT, SIMULATEUR_ROI_TVA } from '@/lib/simulateur-roi/copy';
import type { RoiSaisie } from '@/lib/simulateur-roi/types';

type Props = {
  saisie: RoiSaisie;
  onChange: (next: RoiSaisie) => void;
};

export function RoiFinanceForm({ saisie, onChange }: Props) {
  const patchInit = (partial: Partial<RoiSaisie['coutsInitiaux']>) =>
    onChange({
      ...saisie,
      exempleFictif: false,
      coutsInitiaux: { ...saisie.coutsInitiaux, ...partial },
    });
  const patchRec = (partial: Partial<RoiSaisie['coutsRecurrents']>) =>
    onChange({
      ...saisie,
      exempleFictif: false,
      coutsRecurrents: { ...saisie.coutsRecurrents, ...partial },
    });

  return (
    <div className="space-y-6">
      <fieldset className="space-y-3">
        <legend className="font-display text-lg font-bold text-[#0b1f4d]">Investissements initiaux</legend>
        <p className="text-xs leading-relaxed text-[#64748b]">{SIMULATEUR_ROI_TVA}</p>
        <RoiEuroField
          label="Coût pédagogique de la formation"
          centimes={saisie.coutsInitiaux.formationCentimes}
          onChange={(formationCentimes) => patchInit({ formationCentimes })}
        />
        <RoiEuroField
          label="Coût du temps passé en formation"
          centimes={saisie.coutsInitiaux.tempsFormationCentimes}
          onChange={(tempsFormationCentimes) => patchInit({ tempsFormationCentimes })}
        />
        <RoiEuroField
          label="Coûts de préparation"
          centimes={saisie.coutsInitiaux.preparationCentimes}
          onChange={(preparationCentimes) => patchInit({ preparationCentimes })}
        />
        <RoiEuroField
          label="Coûts de paramétrage"
          centimes={saisie.coutsInitiaux.parametrageCentimes}
          onChange={(parametrageCentimes) => patchInit({ parametrageCentimes })}
        />
        <RoiEuroField
          label="Coûts d’intégration"
          centimes={saisie.coutsInitiaux.integrationCentimes}
          onChange={(integrationCentimes) => patchInit({ integrationCentimes })}
        />
        <RoiEuroField
          label="Coûts d’accompagnement"
          centimes={saisie.coutsInitiaux.accompagnementCentimes}
          onChange={(accompagnementCentimes) => patchInit({ accompagnementCentimes })}
        />
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="font-display text-lg font-bold text-[#0b1f4d]">Coûts récurrents</legend>
        <p className="text-sm leading-relaxed text-[#42526b]">
          Le nombre de licences se saisit séparément de l’effectif. Tous les collaborateurs n’ont
          pas nécessairement une licence individuelle. Les prix d’abonnement sont ceux que vous
          constatez, à la date de votre simulation.
        </p>
        <RoiNumberField
          label="Nombre de licences ChatGPT"
          unit="licences"
          value={saisie.coutsRecurrents.licencesChatGpt}
          onChange={(licencesChatGpt) => patchRec({ licencesChatGpt })}
        />
        <RoiEuroField
          label="Prix mensuel d’une licence ChatGPT"
          centimes={saisie.coutsRecurrents.prixMensuelChatGptCentimes}
          onChange={(prixMensuelChatGptCentimes) => patchRec({ prixMensuelChatGptCentimes })}
        />
        <RoiNumberField
          label="Nombre de licences Claude"
          unit="licences"
          value={saisie.coutsRecurrents.licencesClaude}
          onChange={(licencesClaude) => patchRec({ licencesClaude })}
        />
        <RoiEuroField
          label="Prix mensuel d’une licence Claude"
          centimes={saisie.coutsRecurrents.prixMensuelClaudeCentimes}
          onChange={(prixMensuelClaudeCentimes) => patchRec({ prixMensuelClaudeCentimes })}
        />
        <RoiEuroField
          label="Autres licences IA"
          centimes={saisie.coutsRecurrents.autresLicencesCentimesAnnuels}
          onChange={(autresLicencesCentimesAnnuels) => patchRec({ autresLicencesCentimesAnnuels })}
          hint="Montant annuel."
        />
        <RoiEuroField
          label="Consommation API"
          centimes={saisie.coutsRecurrents.apiCentimesAnnuels}
          onChange={(apiCentimesAnnuels) => patchRec({ apiCentimesAnnuels })}
          hint="Montant annuel."
        />
        <RoiEuroField
          label="Hébergement"
          centimes={saisie.coutsRecurrents.hebergementCentimesAnnuels}
          onChange={(hebergementCentimesAnnuels) => patchRec({ hebergementCentimesAnnuels })}
          hint="Montant annuel."
        />
        <RoiEuroField
          label="Automatisations"
          centimes={saisie.coutsRecurrents.automatisationsCentimesAnnuels}
          onChange={(automatisationsCentimesAnnuels) => patchRec({ automatisationsCentimesAnnuels })}
          hint="Montant annuel."
        />
        <RoiEuroField
          label="Maintenance"
          centimes={saisie.coutsRecurrents.maintenanceCentimesAnnuels}
          onChange={(maintenanceCentimesAnnuels) => patchRec({ maintenanceCentimesAnnuels })}
          hint="Montant annuel."
        />
        <RoiEuroField
          label="Temps de supervision"
          centimes={saisie.coutsRecurrents.supervisionCentimesAnnuels}
          onChange={(supervisionCentimesAnnuels) => patchRec({ supervisionCentimesAnnuels })}
          hint="Montant annuel."
        />
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="font-display text-lg font-bold text-[#0b1f4d]">Financement</legend>
        <p className="text-sm leading-relaxed text-[#42526b]">{SIMULATEUR_ROI_FINANCEMENT}</p>
        <RoiEuroField
          label="Montant de prise en charge confirmé"
          centimes={saisie.financementConfirmeCentimes}
          onChange={(financementConfirmeCentimes) =>
            onChange({ ...saisie, exempleFictif: false, financementConfirmeCentimes })
          }
        />
        <RoiEuroField
          label="Économies financières réellement documentées"
          centimes={saisie.economiesDocumenteesCentimes}
          onChange={(economiesDocumenteesCentimes) =>
            onChange({ ...saisie, exempleFictif: false, economiesDocumenteesCentimes })
          }
          hint="Facultatif. Affiché à part : une heure libérée n’est pas une économie de caisse."
        />
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="font-display text-lg font-bold text-[#0b1f4d]">Montée en charge</legend>
        <label className="flex items-start gap-2 text-sm text-[#0b1f4d]">
          <input
            type="checkbox"
            className="mt-1"
            checked={saisie.monteeEnCharge.active}
            onChange={(event) =>
              onChange({
                ...saisie,
                exempleFictif: false,
                monteeEnCharge: { ...saisie.monteeEnCharge, active: event.target.checked },
              })
            }
          />
          Tenir compte du temps d’appropriation de l’IA
        </label>
        {saisie.monteeEnCharge.active ? (
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {saisie.monteeEnCharge.coefficientsMensuels.map((coeff, index) => (
              <RoiNumberField
                key={`mois-${index + 1}`}
                label={`Mois ${index + 1}`}
                unit="% des gains cibles"
                value={Math.round(coeff * 100)}
                onChange={(pct) => {
                  const next = [...saisie.monteeEnCharge.coefficientsMensuels];
                  next[index] = Math.min(100, Math.max(0, pct)) / 100;
                  onChange({
                    ...saisie,
                    exempleFictif: false,
                    monteeEnCharge: { ...saisie.monteeEnCharge, coefficientsMensuels: next },
                  });
                }}
                min={0}
                max={100}
              />
            ))}
          </div>
        ) : null}
        <p className="text-xs leading-relaxed text-[#64748b]">
          Exemple illustratif : 25 %, 50 %, 75 %, puis 100 %. Ces coefficients ne sont pas des
          statistiques. Le taux de réalisation et la montée en charge sont deux paramètres distincts.
        </p>
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="font-display text-lg font-bold text-[#0b1f4d]">Projection</legend>
        <label className="text-sm font-semibold text-[#0b1f4d]">
          Horizon
          <select
            className="mt-1 min-h-11 w-full rounded-lg border border-[#d7e5f7] bg-white px-3 text-sm"
            value={saisie.projectionAnnees}
            onChange={(event) =>
              onChange({
                ...saisie,
                projectionAnnees: Number(event.target.value) as 1 | 2 | 3,
              })
            }
          >
            <option value={1}>12 mois</option>
            <option value={2}>24 mois</option>
            <option value={3}>36 mois</option>
          </select>
        </label>
        <p className="text-xs leading-relaxed text-[#64748b]">
          Les coûts initiaux ne sont comptés qu’une fois. Les coûts récurrents sont maintenus.
          Hypothèse actuelle : gains stables après la première année
          {saisie.hypothesesStables ? '' : ''}.
        </p>
      </fieldset>
    </div>
  );
}
