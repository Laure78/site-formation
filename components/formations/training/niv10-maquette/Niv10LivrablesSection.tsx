import { NIV10_HEBERGEMENT_ENCADRE, NIV10_LIVRABLES_GROUPES } from '@/lib/formation-niv10';
import { Check } from 'lucide-react';

export function Niv10LivrablesSection() {
  return (
    <section
      id="livrables"
      className="scroll-mt-24"
      aria-labelledby="niv10-livrables-title"
    >
      <h2 id="niv10-livrables-title" className="ofc-type-h2 text-[#101936]">
        Avec quoi repartez-vous après les deux journées ?
      </h2>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {NIV10_LIVRABLES_GROUPES.map((groupe) => (
          <article
            key={groupe.titre}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h3 className="font-display text-lg font-semibold text-[#101936]">{groupe.titre}</h3>
            <ul className="mt-3 space-y-2">
              {groupe.items.map((item) => (
                <li key={item} className="flex gap-2 text-sm leading-relaxed text-slate-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#377CF3]" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <aside className="mt-6 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-5 md:p-6">
        <h3 className="font-display text-lg font-semibold text-[#101936]">
          {NIV10_HEBERGEMENT_ENCADRE.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-700 md:text-base">
          {NIV10_HEBERGEMENT_ENCADRE.texte}
        </p>
      </aside>
    </section>
  );
}
