import { FormationsCatalogueToolbar } from '@/components/formations/catalogue-2027/FormationsCatalogueToolbar';
import { CatalogModulesLegacyAnchor } from '@/components/formations/catalogue-2027/CatalogModulesLegacyAnchor';
import { CatalogueFiltersProvider } from '@/components/formations/catalogue-2027/CatalogueFiltersProvider';
import { FormationsCatalogueFilteredGrid } from '@/components/formations/catalogue-2027/FormationsCatalogueFilteredGrid';
import { getProchaineSessionParFormation } from '@/lib/dates-lieux/prochaine-session';
import { formatSessionDateFr } from '@/lib/session-date-format';

export async function FormationsIaDisponibles() {
  const prochaines = await getProchaineSessionParFormation();
  const prochaineDateParSlug = Object.fromEntries(
    Object.values(prochaines).map((s) => [s.formationSlug, formatSessionDateFr(s.sessionDate)]),
  );

  return (
    <section
      id="catalogue-formations"
      className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)]"
      aria-label="Les formations IA BTP"
    >
      <CatalogModulesLegacyAnchor />

      <CatalogueFiltersProvider>
        <FormationsCatalogueToolbar />
        <FormationsCatalogueFilteredGrid prochaineDateParSlug={prochaineDateParSlug} />
      </CatalogueFiltersProvider>
    </section>
  );
}