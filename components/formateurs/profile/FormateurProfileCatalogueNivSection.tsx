import { FormationsCatalogueGridCard } from '@/components/formations/catalogue/FormationsCatalogueGridCard';
import type { FormateurProfile } from '@/lib/formateurs';
import {
  getFormateurCatalogueRefsByNiveau,
  getFormateurDisplayNiveaux,
} from '@/lib/formateurs/formateur-catalogue-by-niveau';
import { formateurNiveauResumeLabel } from '@/lib/formateurs/formateur-niveau-resume';
import { getFormationCatalogueByRef } from '@/lib/formations-catalogue-display';
import { formationNiveauOfficielLabel } from '@/lib/formation-niveaux-officiels';
import { OFC_TYPE_BODY, OFC_TYPE_H2 } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER, ofcSectionClasses } from '@/lib/ofc-section-classes';

type Props = {
  formateur: FormateurProfile;
  sectionId: string;
  headingId: string;
  title: string;
  intro: string;
};

export function FormateurProfileCatalogueNivSection({
  formateur,
  sectionId,
  headingId,
  title,
  intro,
}: Props) {
  const at = new Date();
  const byNiveau = getFormateurCatalogueRefsByNiveau(formateur, at);
  const niveaux = getFormateurDisplayNiveaux(formateur);

  return (
    <section
      id={sectionId}
      className={ofcSectionClasses({ tone: 'muted', size: 'compact', divide: true })}
      aria-labelledby={headingId}
    >
      <div className={`${OFC_SECTION_INNER} max-w-6xl`}>
        <h2 id={headingId} className={OFC_TYPE_H2}>
          {title}
        </h2>
        <p className={`${OFC_TYPE_BODY} mt-4 max-w-3xl text-ofc-ink-muted`}>{intro}</p>
        {niveaux.map((niveau) => {
          const refs = byNiveau[niveau];
          if (refs.length === 0) return null;
          return (
            <div key={niveau} className="mt-10">
              <h3 className="font-display text-xl font-bold text-[#101936]">
                {formationNiveauOfficielLabel(niveau)}
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-600">
                {formateurNiveauResumeLabel(niveau)}
              </p>
              <ul className="mt-6 grid list-none gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {refs.map((ref) => {
                  const entry = getFormationCatalogueByRef(ref);
                  if (!entry) return null;
                  return (
                    <li key={ref} className="min-w-0">
                      <FormationsCatalogueGridCard entry={entry} />
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}