import { NIV10_HEBERGEMENT_ENCADRE } from '@/lib/formation-niv10';

/** Encadré hébergement application métier BTP — le bloc livrables est affiché plus haut (« Vos livrables »). */
export function Niv10LivrablesSection() {
  return (
    <aside className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-5 md:p-6">
      <h2 className="font-display text-lg font-semibold text-[#101936]">
        {NIV10_HEBERGEMENT_ENCADRE.title}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-slate-700 md:text-base">
        {NIV10_HEBERGEMENT_ENCADRE.texte}
      </p>
    </aside>
  );
}
