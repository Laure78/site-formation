import { RevealGroupShell, RevealShell } from '@/components/motion/RevealShell';
import { NIV10_APPLICATIONS_SECTION } from '@/lib/formation-niv10';

const CARD =
  'rounded-2xl border border-slate-200 bg-white p-5 shadow-sm ring-1 ring-slate-50';

export function Niv10ApplicationsSection() {
  const s = NIV10_APPLICATIONS_SECTION;
  return (
    <section
      id="applications-metier"
      className="scroll-mt-24"
      aria-labelledby="niv10-applications-title"
    >
      <RevealShell>
        <h2 id="niv10-applications-title" className="ofc-type-h2 text-[#101936]">
          {s.title}
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">{s.intro}</p>
      </RevealShell>
      <RevealGroupShell className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3" staggerMs={60}>
        {s.cartes.map((carte) => (
          <article key={carte.numero} className={CARD}>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#377CF3]">
              {carte.numero}
            </p>
            <h3 className="mt-2 font-display text-lg font-semibold text-[#101936]">{carte.titre}</h3>
            <ul className="mt-3 space-y-1.5">
              {carte.items.map((item) => (
                <li key={item} className="flex gap-2 text-sm leading-relaxed text-slate-600">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#377CF3]" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </RevealGroupShell>
      <p className="mt-5 max-w-3xl rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3 text-sm leading-relaxed text-slate-700">
        {s.note}
      </p>
    </section>
  );
}
