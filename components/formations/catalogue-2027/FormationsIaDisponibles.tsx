import { getCataloguePageCoreFormations } from '@/lib/formations-catalogue-page-config';
import { FormationsCatalogueToolbar } from '@/components/formations/catalogue-2027/FormationsCatalogueToolbar';
import { CatalogModulesLegacyAnchor } from '@/components/formations/catalogue-2027/CatalogModulesLegacyAnchor';
import { CatalogueFiltersProvider } from '@/components/formations/catalogue-2027/CatalogueFiltersProvider';
import { FormationsCatalogueFilteredGrid } from '@/components/formations/catalogue-2027/FormationsCatalogueFilteredGrid';
import { getProchaineSessionParFormation } from '@/lib/dates-lieux/prochaine-session';
import { formatSessionDateFr } from '@/lib/session-date-format';

export async function FormationsIaDisponibles() {
  const catalogueProgrammeCount = getCataloguePageCoreFormations().length;
  const prochaines = await getProchaineSessionParFormation();
  const prochaineDateParSlug = Object.fromEntries(
    Object.values(prochaines).map((s) => [s.formationSlug, formatSessionDateFr(s.sessionDate)]),
  );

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
        <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
          {catalogueProgrammeCount} programmes Qualiopi en présentiel : sessions collectives à Paris 12e, intra en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux. Recherchez
          par mot-clé, puis affinez si besoin.
        </p>
      </div>

      <CatalogueFiltersProvider>
        <div className="mt-5">
          <FormationsCatalogueToolbar />
        </div>
        <FormationsCatalogueFilteredGrid prochaineDateParSlug={prochaineDateParSlug} />
      </CatalogueFiltersProvider>
    </section>
  );
}