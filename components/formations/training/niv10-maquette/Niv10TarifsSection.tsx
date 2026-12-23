import {
  NIV10_DUREE_LABEL,
  NIV10_PREREQUIS_ITEMS,
  NIV10_TARIF_PARTICIPANT_LABEL,
  NIV10_TARIFS_SECTION,
} from '@/lib/formation-niv10';

export function Niv10TarifsSection() {
  return (
    <section
      id="tarifs-modalites"
      className="scroll-mt-24"
      aria-labelledby="niv10-tarifs-title"
    >
      <h2 id="niv10-tarifs-title" className="ofc-type-h2 text-[#101936]">
        {NIV10_TARIFS_SECTION.title}
      </h2>
      <div className="mt-6 rounded-2xl border border-[#BFDBFE] bg-[#F8FAFC] p-6 shadow-sm">
        <p className="font-display text-2xl font-bold text-[#101936]">{NIV10_TARIF_PARTICIPANT_LABEL}</p>
        <p className="mt-2 text-sm font-medium text-slate-700">{NIV10_DUREE_LABEL} · Présentiel</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">{NIV10_TARIFS_SECTION.fraisDeplacement}</p>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700">
          <li>{NIV10_TARIFS_SECTION.effectif}</li>
          <li>{NIV10_TARIFS_SECTION.minimum}</li>
          <li>{NIV10_TARIFS_SECTION.identique}</li>
          <li>{NIV10_TARIFS_SECTION.tva}</li>
          <li>{NIV10_TARIFS_SECTION.financement}</li>
          <li>{NIV10_TARIFS_SECTION.reglement}</li>
          <li>{NIV10_TARIFS_SECTION.geo}</li>
        </ul>
      </div>
      <div className="mt-6">
        <h3 className="font-display text-lg font-semibold text-[#101936]">Prérequis</h3>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700">
          {NIV10_PREREQUIS_ITEMS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Les comptes Claude Team ou ChatGPT Business servent à construire l’application pendant la
          formation. Les utilisateurs terrain n’ont pas besoin d’un compte IA pour saisir leurs
          informations sur téléphone.
        </p>
      </div>
    </section>
  );
}
