'use client';

import { RoiEuroField, RoiNumberField } from '@/components/simulateur-roi/RoiFields';
import type { RoiSaisie } from '@/lib/simulateur-roi/types';

type Props = {
  saisie: RoiSaisie;
  onChange: (next: RoiSaisie) => void;
};

export function RoiQuickForm({ saisie, onChange }: Props) {
  const rapide = saisie.rapide;
  const patch = (partial: Partial<RoiSaisie['rapide']>) =>
    onChange({ ...saisie, exempleFictif: false, rapide: { ...rapide, ...partial } });

  return (
    <fieldset className="space-y-4">
      <legend className="font-display text-lg font-bold text-[#0b1f4d]">Mode rapide</legend>
      <p className="text-sm leading-relaxed text-[#42526b]">
        Estimation globale. Les heures économisées sont vos hypothèses, pas des gains garantis.
      </p>
      <RoiNumberField
        label="Nombre de collaborateurs"
        unit="personnes"
        value={rapide.collaborateurs}
        onChange={(collaborateurs) => patch({ collaborateurs })}
        min={0}
        max={200}
        slider
        error={rapide.collaborateurs < 0 ? 'Le nombre de collaborateurs ne peut pas être négatif.' : undefined}
      />
      <RoiNumberField
        label="Temps potentiellement économisé par semaine et par collaborateur"
        unit="heures / semaine"
        value={rapide.heuresSemaineParCollaborateur}
        onChange={(heuresSemaineParCollaborateur) => patch({ heuresSemaineParCollaborateur })}
        min={0}
        max={20}
        step={0.5}
        slider
      />
      <RoiEuroField
        label="Coût horaire chargé"
        centimes={rapide.coutHoraireCentimes}
        onChange={(coutHoraireCentimes) => patch({ coutHoraireCentimes })}
        hint="Saisissez un coût horaire chargé cohérent avec votre entreprise."
      />
      <RoiNumberField
        label="Nombre de semaines travaillées"
        unit="semaines / an"
        value={rapide.semainesTravaillees}
        onChange={(semainesTravaillees) => patch({ semainesTravaillees })}
        min={0}
        max={53}
        slider
      />
      <RoiNumberField
        label="Taux de réalisation des gains estimés"
        unit="%"
        value={Math.round(rapide.tauxRealisation * 100)}
        onChange={(pct) => patch({ tauxRealisation: Math.min(100, Math.max(0, pct)) / 100 })}
        min={0}
        max={100}
        slider
        hint="Ce taux traduit vos hypothèses d’adoption. Ce n’est pas une statistique de performance."
      />
    </fieldset>
  );
}
