import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { FormateurPortraitView } from '@/components/formateurs/FormateurPortrait';
import {
  formateurCatalogueTeaserPortraitAlt,
  getFormateursCatalogueTeaserProfiles,
} from '@/lib/formateurs/catalogue-formations-teaser';
import { getEquipeFormateurCarte } from '@/lib/formateurs/equipe';
import { LINKS } from '@/lib/internal-links';

export function FormationsCatalogueFormateursTeaser() {
  const formateurs = getFormateursCatalogueTeaserProfiles();
  if (formateurs.length === 0) return null;

  return (
    <section
      id="catalogue-formateurs"
      className="scroll-mt-28"
      aria-labelledby="catalogue-formateurs-title"
    >
      <div className="text-center">
        <h2 id="catalogue-formateurs-title" className="font-display text-2xl font-bold text-[#101936] md:text-3xl">
          Des formateurs qui connaissent les métiers du BTP
        </h2>
        <span className="mx-auto mt-3 block h-1 w-12 rounded-full bg-[#377CF3]" aria-hidden />
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
          Des expertises métier pour accompagner les professionnels du bâtiment et des travaux publics.
        </p>
      </div>

      <ul className="mt-8 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {formateurs.map((formateur) => {
          const carte = getEquipeFormateurCarte(formateur);
          const portrait =
            formateur.portrait.kind === 'photo'
              ? {
                  ...formateur.portrait,
                  alt: formateurCatalogueTeaserPortraitAlt(formateur),
                }
              : formateur.portrait;

          return (
            <li key={formateur.id}>
              <article
                className="flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_4px_20px_rgba(15,23,42,0.05)] transition-shadow hover:shadow-[0_8px_28px_rgba(15,23,42,0.08)] motion-reduce:transition-none"
                aria-labelledby={`catalogue-formateur-${formateur.id}-name`}
              >
                <FormateurPortraitView portrait={portrait} size="md" shape="square" />
                <h3
                  id={`catalogue-formateur-${formateur.id}-name`}
                  className="mt-3 font-display text-base font-bold leading-snug text-[#101936]"
                >
                  {carte.nom}
                </h3>
                <p className="mt-1 text-sm leading-snug text-slate-600">{carte.experienceBtp}</p>
                <p className="mt-2 text-sm leading-snug text-slate-600">
                  Formations animées : {carte.formationsAnimees.join(' · ') || 'Selon le programme'}
                </p>
                <p className="mt-1 text-sm leading-snug text-slate-600">Zone : {carte.zone}</p>
                <p className="mt-3">
                  <Link
                    href={carte.profileHref}
                    className="text-sm font-semibold text-[#377CF3] underline-offset-2 hover:underline"
                  >
                    Voir le profil
                  </Link>
                </p>
              </article>
            </li>
          );
        })}
      </ul>

      <p className="mt-8 text-center">
        <Link
          href={LINKS.formateurs}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[8px] border border-[#E2E8F0] bg-white px-6 py-3 text-sm font-semibold text-[#101936] shadow-sm transition-colors hover:border-[#377CF3]/40 hover:text-[#377CF3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
        >
          Découvrir tous nos formateurs
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </p>
    </section>
  );
}
