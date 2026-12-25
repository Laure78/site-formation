import type { CasClientFiche } from '@/lib/cas-clients';
import { getCasClientStructureCommune } from '@/lib/cas-clients-structure';
import { OFC_TYPE_H2, OFC_TYPE_H3 } from '@/lib/ofc-interaction-classes';
import { OFC_SEC, OFC_SECTION_INNER_WIDE } from '@/lib/ofc-section-classes';

type Props = {
  fiche: CasClientFiche;
};

/** Plan de lecture commun — contenus déjà publiés sur la fiche, sans ajout fictif. */
export function CasClientStructureCommune({ fiche }: Props) {
  const blocs = getCasClientStructureCommune(fiche);

  return (
    <section className={OFC_SEC.white} aria-labelledby={`cas-structure-${fiche.slug}`}>
      <div className={`${OFC_SECTION_INNER_WIDE} max-w-[1280px]`}>
        <h2 id={`cas-structure-${fiche.slug}`} className={OFC_TYPE_H2}>
          Lecture du cas
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {blocs.map((bloc) => (
            <article
              key={bloc.id}
              className="rounded-[12px] border border-[#DAE3F0] bg-white p-5"
            >
              <h3 className={OFC_TYPE_H3}>{bloc.title}</h3>
              {bloc.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-sm leading-relaxed text-ofc-ink-muted md:text-base">
                  {paragraph}
                </p>
              ))}
              {bloc.bullets && bloc.bullets.length > 0 ? (
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ofc-ink-muted md:text-base">
                  {bloc.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
