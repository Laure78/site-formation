import { NIV10_PROGRAMME_JOURS, niv10DureeTotaleMinutes } from '@/lib/formation-niv10';

export function Niv10ProgrammeSection({ id = 'programme' }: { id?: string }) {
  return (
    <section
      id={id}
      className="scroll-mt-24"
      aria-labelledby="niv10-programme-title"
    >
      <h2 id="niv10-programme-title" className="ofc-type-h2 text-[#101936]">
        Votre programme de formation en 2 jours
      </h2>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
        Deux journées de 7 heures, 11 modules. Horaires : 9h00 – 12h30 / 13h30 – 17h00.
      </p>

      <div className="mt-8 space-y-10">
        {NIV10_PROGRAMME_JOURS.map((jour) => (
          <div key={jour.id}>
            <div className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] px-5 py-4">
              <h3 className="font-display text-lg font-semibold text-[#101936] md:text-xl">
                {jour.titre}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#1D4ED8]">{jour.sousTitre}</p>
            </div>
            <ol className="mt-4 space-y-4">
              {jour.modules.map((module) => {
                const headingId = `niv10-module-${module.numero}`;
                return (
                  <li key={module.numero}>
                    <article
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                      aria-labelledby={headingId}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#377CF3]">
                          Module {module.numero}
                        </p>
                        <p className="text-sm font-semibold text-[#101936]">{module.dureeLabel}</p>
                      </div>
                      <h4
                        id={headingId}
                        className="mt-2 font-display text-base font-semibold leading-snug text-[#101936] md:text-lg"
                      >
                        {module.titre}
                      </h4>
                      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-600">
                        {module.activites.map((activite) => (
                          <li key={activite}>{activite}</li>
                        ))}
                      </ul>
                      <p className="mt-3 rounded-lg border border-[#BFDBFE]/70 bg-[#F8FAFC] px-3 py-2 text-sm text-slate-700">
                        <span className="font-medium text-[#101936]">Livrable : </span>
                        {module.livrable}
                      </p>
                    </article>
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </div>
      <p className="mt-5 text-sm text-slate-600">
        Durée totale : {niv10DureeTotaleMinutes()} minutes, soit 14 heures.
      </p>
    </section>
  );
}
