import Image from 'next/image';
import Link from 'next/link';
import { ExternalLinkAnchor } from '@/components/ExternalLink';
import {
  LAURE_DIPLOMES,
  LAURE_LINKEDIN_COURSES,
  LAURE_LINKEDIN_INSTRUCTOR_HREF,
  LAURE_REFERENCES_LOGOS,
  LAURE_TIMELINE,
} from '@/lib/formateurs/laure-olivie/laure-olivie-content';
import { LINKS } from '@/lib/internal-links';
import { OFC_LINK, OFC_TYPE_BODY, OFC_TYPE_H2 } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER, ofcSectionClasses } from '@/lib/ofc-section-classes';

type Props = {
  /** Si true, parcours et diplômes sont rendus par le layout V2. */
  hideParcoursDiplomes?: boolean;
};

/** Sections spécifiques Laure (références, LinkedIn — et parcours/diplômes si legacy). */
export function FormateurLaureOlivieExtras({ hideParcoursDiplomes = false }: Props) {
  return (
    <>
      {!hideParcoursDiplomes ? (
        <>
          <section
            className={ofcSectionClasses({ tone: 'white', size: 'compact' })}
            aria-labelledby="laure-parcours-heading"
          >
            <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
              <h2 id="laure-parcours-heading" className={OFC_TYPE_H2}>
                Parcours et expérience professionnelle
              </h2>
              <ol className="relative mt-8 space-y-8">
                {LAURE_TIMELINE.map((step) => (
                  <li
                    key={`${step.periode}-${step.titre}`}
                    className="relative border-l-2 border-[#377CF3]/35 pl-6"
                  >
                    <span
                      className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full bg-[#377CF3]"
                      aria-hidden
                    />
                    <h3 className="font-display text-lg font-bold text-[#101936]">
                      {step.titre}
                      {step.periode ? ` — ${step.periode}` : ''}
                    </h3>
                    {step.intro ? (
                      <p className="mt-2 text-base leading-relaxed text-slate-600">{step.intro}</p>
                    ) : null}
                    {step.bullets?.length ? (
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-base text-slate-600">
                        {step.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    ) : null}
                    {step.detail ? (
                      <p className="mt-2 text-base leading-relaxed text-slate-600">{step.detail}</p>
                    ) : null}
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section
            className={ofcSectionClasses({ tone: 'muted', size: 'compact' })}
            aria-labelledby="laure-diplomes-heading"
          >
            <div className={`${OFC_SECTION_INNER} max-w-6xl`}>
              <h2 id="laure-diplomes-heading" className={OFC_TYPE_H2}>
                Diplômes et qualifications
              </h2>
              <ul className="mt-8 grid gap-4 sm:grid-cols-3">
                {LAURE_DIPLOMES.map((card) => (
                  <li
                    key={card.id}
                    className="flex h-full flex-col rounded-xl border border-slate-200/90 bg-white p-5 shadow-sm"
                  >
                    <h3 className="font-display text-lg font-bold text-[#101936]">{card.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{card.body}</p>
                    {'href' in card && card.href ? (
                      <p className="mt-4">
                        <ExternalLinkAnchor
                          href={card.href}
                          className={`${OFC_LINK} text-sm font-semibold`}
                        >
                          En savoir plus
                        </ExternalLinkAnchor>
                      </p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </>
      ) : null}

      <section
        className={ofcSectionClasses({ tone: 'white', size: 'compact' })}
        aria-labelledby="laure-references-heading"
      >
        <div className={`${OFC_SECTION_INNER} max-w-6xl`}>
          <h2 id="laure-references-heading" className={OFC_TYPE_H2}>
            Interventions auprès des acteurs du BTP
          </h2>
          <ul className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {LAURE_REFERENCES_LOGOS.map((logo) => (
              <li key={logo.id} className="flex items-center justify-center rounded-lg bg-[#F8FAFC] p-4">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.width}
                  height={logo.height}
                  className="h-auto max-h-12 w-full max-w-[140px] object-contain object-center"
                />
              </li>
            ))}
          </ul>
          <p className="mt-8">
            <Link href={LINKS.partenaires} className={`${OFC_LINK} text-sm font-semibold`}>
              Voir toutes les références
            </Link>
          </p>
        </div>
      </section>

      <section
        className={ofcSectionClasses({ tone: 'muted', size: 'compact' })}
        aria-labelledby="laure-linkedin-heading"
      >
        <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
          <h2 id="laure-linkedin-heading" className={OFC_TYPE_H2}>
            Cours LinkedIn Learning
          </h2>
          <p className={`${OFC_TYPE_BODY} mt-3 text-ofc-ink-muted`}>
            Formations à la demande — distinctes des sessions OFC en présentiel en Île-de-France.
          </p>
          <ul className="mt-6 space-y-4">
            {LAURE_LINKEDIN_COURSES.map((course) => (
              <li
                key={course.href}
                className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-sm"
              >
                <h3 className="font-display text-base font-bold text-[#101936]">
                  <ExternalLinkAnchor href={course.href}>{course.title}</ExternalLinkAnchor>
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  {course.duration} · {course.topics}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm">
            <ExternalLinkAnchor
              href={LAURE_LINKEDIN_INSTRUCTOR_HREF}
              className={`${OFC_LINK} font-semibold`}
            >
              Profil instructrice LinkedIn Learning
            </ExternalLinkAnchor>
          </p>
        </div>
      </section>
    </>
  );
}
