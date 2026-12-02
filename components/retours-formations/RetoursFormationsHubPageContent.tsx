import Link from 'next/link';
import { CtaVisio } from '@/components/CtaVisio';
import { RetoursFormationsInterventionCard } from '@/components/retours-formations/RetoursFormationsInterventionCard';
import { OFC_SECTION_INNER } from '@/lib/ofc-section-classes';
import {
  getPublishedRetoursFormations,
  getRetoursFormationCategoriesWithContent,
  RETOURS_FORMATIONS_HUB_LINKS,
} from '@/lib/retours-formations';
import { LINKS } from '@/lib/internal-links';

export function RetoursFormationsHubPageContent() {
  const interventions = getPublishedRetoursFormations();
  const categories = getRetoursFormationCategoriesWithContent();

  return (
    <div className="accueil-maquette min-h-screen bg-white">
      <section
        className="relative overflow-hidden bg-gradient-to-b from-[#EAF3FF] via-[#F5F9FF] to-white"
        aria-labelledby="retours-formations-h1"
      >
        <div className={`${OFC_SECTION_INNER} relative px-4 py-10 sm:px-6 md:py-14 lg:px-8`}>
          <p className="inline-block rounded-full bg-white/90 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#377CF3] shadow-sm ring-1 ring-[#377CF3]/15 sm:text-[11px]">
            Formations IA BTP · Interventions professionnelles
          </p>
          <h1
            id="retours-formations-h1"
            className="mt-4 max-w-3xl font-display text-[clamp(1.5rem,1.1rem+1.4vw,2.35rem)] font-extrabold leading-[1.12] tracking-tight text-[#081A3D] text-balance"
          >
            Retours de formation et interventions IA BTP
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ofc-ink-muted">
            Laure Olivié accompagne les PME du bâtiment et des travaux publics dans l’intégration de l’intelligence
            artificielle à leurs pratiques professionnelles. Organisme de formation certifié Qualiopi, OFC Création
            d’Entreprise propose des formations IA en présentiel en Île-de-France.
          </p>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ofc-ink-muted">
            Cette rubrique présente les retours de formation, ateliers et interventions professionnelles autour de
            ChatGPT, Claude et des usages métier de l’intelligence artificielle dans la construction.
          </p>
        </div>
      </section>

      <section className="border-t border-slate-100 bg-white py-10 md:py-14" aria-labelledby="grille-interventions">
        <div className={`${OFC_SECTION_INNER} px-4 sm:px-6 lg:px-8`}>
          <h2 id="grille-interventions" className="sr-only">
            Interventions publiées
          </h2>
          {categories.length > 0 ? (
            <ul className="mb-8 flex flex-wrap gap-2" aria-label="Catégories d’interventions">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <span className="inline-flex rounded-full border border-[#377CF3]/25 bg-[#EAF3FF] px-3 py-1 text-xs font-semibold text-[#081A3D]">
                    {cat.label}
                  </span>
                </li>
              ))}
            </ul>
          ) : null}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {interventions.map((item) => (
              <RetoursFormationsInterventionCard key={item.slug} intervention={item} />
            ))}
          </div>
          <nav className="mt-10 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <Link href={RETOURS_FORMATIONS_HUB_LINKS.aPropos} className="font-semibold text-[#377CF3] hover:underline">
              Organisme de formation OFC
            </Link>
            <Link href={RETOURS_FORMATIONS_HUB_LINKS.formations} className="font-semibold text-[#377CF3] hover:underline">
              Catalogue formations IA BTP
            </Link>
            <Link href={RETOURS_FORMATIONS_HUB_LINKS.ressources} className="font-semibold text-[#377CF3] hover:underline">
              Ressources pédagogiques gratuites
            </Link>
            <Link href={RETOURS_FORMATIONS_HUB_LINKS.avisClients} className="font-semibold text-[#377CF3] hover:underline">
              Avis clients BTP
            </Link>
          </nav>
        </div>
      </section>

      <section className="border-t border-[#377CF3]/10 bg-[#071B42] py-10 md:py-12" aria-labelledby="retours-cta">
        <div className={`${OFC_SECTION_INNER} px-4 text-center sm:px-6 lg:px-8`}>
          <h2 id="retours-cta" className="font-display text-xl font-extrabold text-white md:text-2xl">
            Formez vos équipes à l’intelligence artificielle dans le BTP
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/90">
            Formations en présentiel en Île-de-France, organisme certifié Qualiopi — prise en charge OPCO selon
            éligibilité.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <CtaVisio src="retours-formations-hub" />
            <Link
              href={LINKS.formations}
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/30 px-6 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              Découvrir les formations IA BTP
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}