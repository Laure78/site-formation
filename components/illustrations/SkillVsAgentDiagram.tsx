type Props = {
  className?: string;
};

/** Schéma court Skill Claude / agent — fichier manquant dans l’arbre local, nécessaire au rendu des fiches. */
export function SkillVsAgentDiagram({ className }: Props) {
  return (
    <div className={className}>
      <p className="text-sm leading-relaxed text-slate-600">
        Un Skill Claude prépare un livrable à la demande. Un agent enchaîne des actions selon un
        scénario configuré. Dans les deux cas, une personne relit et valide.
      </p>
    </div>
  );
}
