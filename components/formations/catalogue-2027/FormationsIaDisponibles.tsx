import { getCataloguePageCoreFormations } from '@/lib/formations-catalogue-page-config';
import { FormationsCatalogueToolbar } from '@/components/formations/catalogue-2027/FormationsCatalogueToolbar';
import { CatalogModulesLegacyAnchor } from '@/components/formations/catalogue-2027/CatalogModulesLegacyAnchor';
import { CatalogueFiltersProvider } from '@/components/formations/catalogue-2027/CatalogueFiltersProvider';
import { FormationsCatalogueFilteredGrid } from '@/components/formations/catalogue-2027/FormationsCatalogueFilteredGrid';

export function FormationsIaDisponibles() {
  const catalogueProgrammeCount = getCataloguePageCoreFormations().length;

  return (
    <section
      id="catalogue-formations"
      className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
      aria-labelledby="catalogue-formations-title"
    >
      <CatalogModulesLegacyAnchor />

      <div className="text-center">
        <h2 id="catalogue-formations-title" className="font-display text-2xl font-bold text-[#101936] md:text-3xl">
          Les formations IA BTP
        </h2>
        <span className="mx-auto mt-3 block h-1 w-12 rounded-full bg-[#377CF3]" aria-hidden />
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
          {catalogueProgrammeCount} programmes Qualiopi en présentiel en Île-de-France — triés par
          niveau pédagogique (Niveau 1 · Débutant, Niveau 2 · Avancé, Niveau 3 · Approfondi).
        </p>
      </div>

      <CatalogueFiltersProvider>
        <div className="mt-8">
          <FormationsCatalogueToolbar />
        </div>
        <FormationsCatalogueFilteredGrid />
      </CatalogueFiltersProvider>
    </section>
  );
}