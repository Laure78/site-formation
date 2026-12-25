import { FORMATEURS_CHOIX_FORMATEUR } from '@/lib/formateurs/equipe';
import { OFC_TYPE_H2 } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER, ofcSectionClasses } from '@/lib/ofc-section-classes';

export function FormateursChoixFormateurSection() {
  const C = FORMATEURS_CHOIX_FORMATEUR;

  return (
    <section
      className={`${ofcSectionClasses({ tone: 'white', size: 'default', divide: false })} bg-white`}
      aria-labelledby="formateurs-choix-heading"
    >
      <div className={OFC_SECTION_INNER}>
        <h2 id="formateurs-choix-heading" className={`${OFC_TYPE_H2} text-[#101936]`}>
          {C.heading}
        </h2>
        <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-slate-600">
          {C.sentences.map((sentence) => (
            <p key={sentence}>{sentence}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
