/** Schéma métier Skill Claude vs agent IA — illustration UI, pas une photo. */
export function SkillVsAgentDiagram({ className = '' }: { className?: string }) {
  return (
    <figure
      className={`overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-5 ${className}`}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-[#DAE3F0] bg-[#F7F9FC] p-4">
          <p className="font-display text-base font-bold text-[#0B1220]">Skill Claude</p>
          <ol className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
            <li className="rounded-[8px] bg-[#377CF3] px-3 py-2 text-white">Demande</li>
            <li aria-hidden className="text-[#377CF3]">
              →
            </li>
            <li className="rounded-[8px] border border-[#377CF3] bg-white px-3 py-2 text-[#0B1220]">
              Livrable relu
            </li>
          </ol>
          <p className="mt-3 text-sm leading-relaxed text-[#42526B]">
            CCTP, CR, devis, courrier. Vous lancez la conversation.
          </p>
          <p className="mt-2 text-sm font-semibold text-[#0B1220]">Le professionnel valide</p>
        </div>
        <div className="rounded-2xl border border-[#DAE3F0] bg-[#EFF6FF] p-4">
          <p className="font-display text-base font-bold text-[#0B1220]">Agent IA BTP</p>
          <ol className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
            <li className="rounded-[8px] bg-[#377CF3] px-3 py-2 text-white">Déclencheur</li>
            <li aria-hidden className="text-[#377CF3]">
              →
            </li>
            <li className="rounded-[8px] border border-[#377CF3] bg-white px-3 py-2 text-[#0B1220]">
              Actions + validation
            </li>
          </ol>
          <p className="mt-3 text-sm leading-relaxed text-[#42526B]">
            Relance, CR, demande. Scénario Make supervisé.
          </p>
          <p className="mt-2 text-sm font-semibold text-[#0B1220]">Le professionnel valide</p>
        </div>
      </div>
      <figcaption className="mt-3 text-xs text-slate-500">
        Le Skill prépare un livrable. L’agent relie des outils. L’IA prépare, le métier valide.
      </figcaption>
    </figure>
  );
}
