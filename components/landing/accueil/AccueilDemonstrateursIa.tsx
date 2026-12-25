import { AccueilDemonstrateursIaClient } from '@/components/landing/accueil/AccueilDemonstrateursIaClient';
import { DEMONSTRATEUR_MENTION, DEMONSTRATEURS_IA_BTP } from '@/lib/demonstrateurs-ia-btp';

/** Démonstrateurs métiers — données prédéfinies, résultat visible aussi sans JavaScript. */
export function AccueilDemonstrateursIa() {
  const premier = DEMONSTRATEURS_IA_BTP[0];

  return (
    <section
      id="accueil-demonstrateurs"
      className="scroll-mt-24 bg-[#F5F9FF]"
      aria-labelledby="accueil-demonstrateurs-title"
    >
      <div className="ofc-container py-[clamp(1.75rem,4vw,3rem)]">
        <p className="ofc-eyebrow text-ofc-accent">Démonstrateurs métiers</p>
        <h2 id="accueil-demonstrateurs-title" className="ofc-type-h2 mt-3 text-ofc-ink">
          Découvrez concrètement ce que l’IA peut apporter à vos métiers
        </h2>
        <p className="ofc-type-lead ofc-read-width mt-4">
          Explorez des exemples de documents professionnels avant et après leur traitement assisté
          par l’intelligence artificielle.
        </p>
        <p className="mt-3 text-sm font-medium text-[#081A3D]">{DEMONSTRATEUR_MENTION}</p>

        <noscript>
          {premier ? (
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <article className="rounded-[12px] border border-[#DAE3F0] bg-white p-5">
                <h3 className="font-display text-lg font-bold text-[#081A3D]">{premier.sourceTitre}</h3>
                <pre className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-[#42526B]">
                  {premier.sourceTexte}
                </pre>
              </article>
              <article className="rounded-[12px] border border-[#DAE3F0] bg-white p-5">
                <h3 className="font-display text-lg font-bold text-[#081A3D]">Résultat structuré</h3>
                {premier.resultats.map((bloc) => (
                  <div key={bloc.titre} className="mt-3">
                    <p className="text-sm font-semibold text-[#081A3D]">{bloc.titre}</p>
                    <ul className="mt-1 list-disc pl-5 text-sm text-[#42526B]">
                      {bloc.lignes.map((ligne) => (
                        <li key={ligne}>{ligne}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </article>
            </div>
          ) : null}
        </noscript>

        <div className="mt-6">
          <AccueilDemonstrateursIaClient />
        </div>
      </div>
    </section>
  );
}
