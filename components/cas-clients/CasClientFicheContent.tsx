import Link from 'next/link';
import { CtaVisio } from '@/components/CtaVisio';
import { CasClientFichePremium } from '@/components/cas-clients/CasClientFichePremium';
import { CasClientRichText } from '@/components/cas-clients/CasClientRichText';
import { DisclaimerGains } from '@/components/formation/DisclaimerGains';
import {
  casClientByline,
  casClientFormatLine,
  type CasClientFiche,
} from '@/lib/cas-clients';
import { LINKS } from '@/lib/internal-links';
import { OFC_TYPE_HERO, OFC_TYPE_H2, OFC_LINK } from '@/lib/ofc-interaction-classes';
import { OFC_SEC, OFC_SECTION_INNER, ofcSectionClasses } from '@/lib/ofc-section-classes';

const HERO = ofcSectionClasses({
  tone: 'white',
  size: 'compact',
  mesh: true,
  divide: false,
});

type Props = {
  fiche: CasClientFiche;
};

export function CasClientFicheContent({ fiche }: Props) {
  if (fiche.premium) {
    return <CasClientFichePremium fiche={fiche} />;
  }

  const formatLine = casClientFormatLine();

  return (
    <article>
      <section
        className={`${HERO} scroll-mt-[var(--site-header-height)]`}
        aria-labelledby={`cas-client-${fiche.slug}-h1`}
      >
        <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
          <p className="text-sm text-slate-500">
            <Link href={LINKS.casClients} className={OFC_LINK}>
              Cas clients
            </Link>
          </p>
          <h1
            id={`cas-client-${fiche.slug}-h1`}
            className={`${OFC_TYPE_HERO} mt-3 max-w-3xl`}
          >
            {fiche.h1}
          </h1>
          <p className="mt-3 text-sm text-slate-500">{casClientByline(fiche.dateModified)}</p>
        </div>
      </section>

      {fiche.sections.map((section) => {
        const isResultats = section.title === 'Résultats opérationnels';
        return (
          <section
            key={section.title}
            className={OFC_SEC.white}
            aria-labelledby={`section-${slugify(section.title)}`}
          >
            <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
              <h2 id={`section-${slugify(section.title)}`} className={OFC_TYPE_H2}>
                {section.title}
              </h2>
              {section.paragraphs?.map((p) => (
                <p key={p.slice(0, 48)} className="mt-4 text-base leading-relaxed text-slate-700">
                  <CasClientRichText text={p} />
                </p>
              ))}
              {section.bullets ? (
                <ul className="mt-4 list-disc space-y-3 pl-5 text-base leading-relaxed text-slate-700">
                  {section.bullets.map((item) => (
                    <li key={item.slice(0, 64)}>
                      <CasClientRichText text={item} />
                    </li>
                  ))}
                </ul>
              ) : null}
              {section.numbered ? (
                <ol className="mt-4 list-decimal space-y-3 pl-5 text-base leading-relaxed text-slate-700">
                  {section.numbered.map((item) => (
                    <li key={item.slice(0, 64)}>
                      <CasClientRichText text={item} />
                    </li>
                  ))}
                </ol>
              ) : null}
              {section.afterNote ? (
                <p className="mt-4 text-base leading-relaxed text-slate-700">{section.afterNote}</p>
              ) : null}
              {isResultats && fiche.showGainsDisclaimer ? (
                <DisclaimerGains className="mt-4" />
              ) : null}
            </div>
          </section>
        );
      })}

      <section className={OFC_SEC.muted} aria-labelledby="livrables-titre">
        <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
          <h2 id="livrables-titre" className={OFC_TYPE_H2}>
            Livrables produits en séance
          </h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-base leading-relaxed text-slate-700">
            {fiche.livrables.map((item) => (
              <li key={item.slice(0, 64)}>
                <CasClientRichText text={item} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={OFC_SEC.white} aria-labelledby="faq-cas-titre">
        <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
          <h2 id="faq-cas-titre" className={OFC_TYPE_H2}>
            FAQ
          </h2>
          <dl className="mt-6 space-y-6">
            {fiche.faq.map((item) => (
              <div key={item.question}>
                <dt className="font-display text-base font-bold text-slate-900">{item.question}</dt>
                <dd className="mt-2 text-base leading-relaxed text-slate-700">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={OFC_SEC.muted} aria-labelledby="formations-liees-titre">
        <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
          <h2 id="formations-liees-titre" className={OFC_TYPE_H2}>
            Formation équivalente
          </h2>
          <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2 text-base">
            {fiche.formationsLiees.map((lien, index) => (
              <span key={lien.href} className="inline-flex items-center gap-2">
                {index > 0 ? (
                  <span className="text-slate-300" aria-hidden>
                    ·
                  </span>
                ) : null}
                <Link href={lien.href} className={OFC_LINK}>
                  {lien.label}
                </Link>
              </span>
            ))}
          </p>
          <p className="mt-6 text-base leading-relaxed text-slate-700">
            <span className="font-semibold text-slate-900">Format</span> : {formatLine}
          </p>
        </div>
      </section>

      <section className={OFC_SEC.whiteCompact} aria-labelledby="cas-fiche-cta-titre">
        <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
          <div className="rounded-[8px] border border-slate-200/90 bg-[#F2F2F2] px-6 py-8 text-center sm:px-8">
            <h2 id="cas-fiche-cta-titre" className="font-display text-xl font-bold text-slate-900">
              Votre entreprise a un besoin similaire ?
            </h2>
            <div className="mt-6 flex justify-center">
              <CtaVisio src={fiche.ctaSrc} />
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}

function slugify(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
