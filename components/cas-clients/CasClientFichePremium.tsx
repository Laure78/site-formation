import Image from 'next/image';
import Link from 'next/link';
import { CtaVisio } from '@/components/CtaVisio';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import { DisclaimerGains } from '@/components/formation/DisclaimerGains';
import { HomeFaqDetailsList } from '@/components/landing/HomeFaqDetailsList';
import {
  casClientByline,
  casClientCitationPubliee,
  casClientPath,
  casClientPreuvesAffichees,
  getCasClientBySlug,
  type CasClientFiche,
  type CasClientLivrableCard,
  type CasClientModule,
} from '@/lib/cas-clients';
import { LINKS } from '@/lib/internal-links';
import {
  OFC_CTA_SECONDARY,
  OFC_LINK,
  OFC_TYPE_H2,
  OFC_TYPE_H3,
} from '@/lib/ofc-interaction-classes';
import { OFC_SEC, OFC_SECTION_INNER, OFC_SECTION_INNER_WIDE } from '@/lib/ofc-section-classes';
import {
  PUBLIC_HERO_ACTIONS,
  PUBLIC_HERO_COPY,
  PUBLIC_HERO_EYEBROW,
  PUBLIC_HERO_GRID,
  PUBLIC_HERO_H1,
  PUBLIC_HERO_IMAGE,
  PUBLIC_HERO_IMAGE_FRAME,
  PUBLIC_HERO_INNER,
  PUBLIC_HERO_LEAD,
  PUBLIC_HERO_MEDIA,
  PUBLIC_HERO_META,
} from '@/lib/public-hero-frame';
import { PHOTOS } from '@/lib/photos';
import { CasClientFicheEditorial } from '@/components/cas-clients/CasClientFicheEditorial';

type Props = {
  fiche: CasClientFiche;
};

const NAVY = '#081A3D';
const ACCENT = '#377CF3';

function ModuleIcon({ index }: { index: number }) {
  const common = 'h-6 w-6 text-[#377CF3]';
  if (index % 4 === 0) {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 5.5h16v13H4v-13Z"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <path d="M8 9.5h8M8 12.5h8M8 15.5h5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    );
  }
  if (index % 4 === 1) {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 4.5v15M7 9.5l5-5 5 5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M5 19.5h14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    );
  }
  if (index % 4 === 2) {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M7 3.5h7.5L19 8v12.5a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <path d="M14.5 3.5V8H19" stroke="currentColor" strokeWidth="1.75" />
      </svg>
    );
  }
  return (
    <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 3.5 19.5 7v5.2c0 4.3-3 7.8-7.5 9.3-4.5-1.5-7.5-5-7.5-9.3V7L12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LivrableIcon({ icon }: { icon: CasClientLivrableCard['icon'] }) {
  const common = 'h-7 w-7 text-[#377CF3]';
  if (icon === 'charte' || icon === 'document') {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M7 3.5h7.5L19 8v12.5a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <path d="M14.5 3.5V8H19" stroke="currentColor" strokeWidth="1.75" />
        <path d="M9 12h6M9 15.5h6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    );
  }
  if (icon === 'competences' || icon === 'laptop') {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 5.5h16v11H4v-11Z"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <path d="M2.5 18.5h19" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    );
  }
  if (icon === 'layers') {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="m12 4 8 4.5-8 4.5-8-4.5L12 4Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="m4 12.5 8 4.5 8-4.5M4 16.5l8 4.5 8-4.5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 3.5 19.5 7v5.2c0 4.3-3 7.8-7.5 9.3-4.5-1.5-7.5-5-7.5-9.3V7L12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="m9 12 2.1 2.1L15.5 9.7"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function relatedFiches(fiche: CasClientFiche): CasClientFiche[] {
  const slugs = fiche.premium?.relatedCasSlugs?.filter((s) => s !== fiche.slug) ?? [];
  return slugs
    .map((slug) => getCasClientBySlug(slug))
    .filter((f): f is CasClientFiche => f != null)
    .slice(0, 3);
}

function ModuleCard({
  module,
  index,
  ressource,
}: {
  module: CasClientModule;
  index: number;
  ressource?: CasClientModule['ressource'];
}) {
  return (
    <li className="flex h-full flex-col rounded-[12px] border border-[#DAE3F0] bg-white p-6 shadow-[0_8px_24px_-18px_rgba(8,26,61,0.2)] transition-shadow motion-safe:hover:shadow-[0_12px_28px_-16px_rgba(8,26,61,0.28)]">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-[8px] bg-[#EFF6FF]">
          <ModuleIcon index={index} />
        </div>
        <span className="inline-flex items-center rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#377CF3]">
          {module.duree}
        </span>
      </div>
      <h3 className="mt-4 font-display text-lg font-bold text-[#081A3D]">{module.title}</h3>
      {module.exercices.length > 0 ? (
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ofc-ink-muted">
          {module.exercices.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-sm bg-[#081A3D]" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {module.livrables.length > 0 ? (
        <div className="mt-4 border-t border-[#DAE3F0] pt-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#081A3D]">Livrables</p>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-ofc-ink-muted">
            {module.livrables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ) : null}
      {ressource ? (
        <p className="mt-auto pt-4">
          <Link
            href={ressource.href}
            className={`${OFC_LINK} inline-flex items-center gap-1.5 text-sm font-semibold`}
          >
            {ressource.label}
            <span aria-hidden>→</span>
          </Link>
        </p>
      ) : null}
    </li>
  );
}

/**
 * Fiche cas client — direction artistique maquette (hero 2 col., infos clés,
 * enjeux / solution, programme sur mesure, résultats, livrables, FAQ, CTA).
 */
export function CasClientFichePremium({ fiche }: Props) {
  const premium = fiche.premium;
  if (!premium) return null;
  if (premium.layout === 'editorial') {
    return <CasClientFicheEditorial fiche={fiche} />;
  }

  const photoKey = premium.heroPhotoKey ?? 'casClientsHubHero2026';
  const photo = PHOTOS[photoKey];
  const related = relatedFiches(fiche);
  const faqItems = fiche.faq.map((item) => ({ q: item.question, a: item.answer }));
  const programmeHref = premium.programmeSurMesureHref ?? '#programme-sur-mesure';
  const reservedHrefs = new Set<string>(fiche.formationsLiees.map((l) => l.href));
  if (premium.formationCatalogue) reservedHrefs.add(premium.formationCatalogue.href);
  const moduleRessources = (premium.programme?.modules ?? []).map((module) => {
    const href = module.ressource?.href;
    if (!href || reservedHrefs.has(href)) return undefined;
    reservedHrefs.add(href);
    return module.ressource;
  });

  const hasResultats =
    fiche.resultatKind === 'mesure' &&
    premium.resultatsVerifies != null &&
    premium.resultatsVerifies.length > 0;
  const showGainsDisclaimer = Boolean(fiche.showGainsDisclaimer && hasResultats);
  const preuvesLignes = casClientPreuvesAffichees(fiche.preuves);
  const citation = casClientCitationPubliee(fiche.preuves);
  const formationSuivie = fiche.formationsLiees[0];
  const catalogueHref = premium.formationCatalogue?.href;
  const formationsAside = fiche.formationsLiees.filter((lien) => lien.href !== catalogueHref);

  return (
    <article>
      {/* —— 1. Hero —— */}
      <PublicHeroFrame labelledBy={`cas-client-${fiche.slug}-h1`}>
        <div className={`${PUBLIC_HERO_INNER} ${PUBLIC_HERO_GRID}`}>
          <div className={PUBLIC_HERO_COPY}>
            <p className={PUBLIC_HERO_EYEBROW}>{premium.eyebrow}</p>
            <h1 id={`cas-client-${fiche.slug}-h1`} className={PUBLIC_HERO_H1}>
              {fiche.h1}
            </h1>
            <p className={PUBLIC_HERO_LEAD}>{premium.lead}</p>
            <p className={PUBLIC_HERO_META}>{casClientByline(fiche.dateModified)}</p>
            <div className={PUBLIC_HERO_ACTIONS}>
              <CtaVisio src={fiche.ctaSrc} variant="primary" />
              <a href={programmeHref} className={OFC_CTA_SECONDARY}>
                Voir le programme sur mesure
              </a>
            </div>
          </div>
          <figure className={PUBLIC_HERO_MEDIA}>
            <div className={`${PUBLIC_HERO_IMAGE_FRAME} aspect-[4/3]`}>
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width ?? 1152}
                height={photo.height ?? 864}
                priority
                sizes="(max-width: 1024px) 90vw, 480px"
                className={`${PUBLIC_HERO_IMAGE} aspect-[4/3]`}
              />
            </div>
            {premium.heroCaption ? (
              <figcaption className="mt-2 text-center text-sm italic text-ofc-ink-subtle">
                {premium.heroCaption}
              </figcaption>
            ) : null}
          </figure>
        </div>
      </PublicHeroFrame>

      {/* —— 2. Informations clés —— */}
      {premium.chiffresCles && premium.chiffresCles.length > 0 ? (
        <section
          className="border-y border-[#DAE3F0] bg-white ofc-px"
          aria-label="Informations clés de la formation"
        >
          <div className={`${OFC_SECTION_INNER_WIDE} max-w-[1280px] py-8 md:py-10`}>
            <ul className="grid gap-8 sm:grid-cols-3 sm:gap-0">
              {premium.chiffresCles.map((item, index) => (
                <li
                  key={`${item.value}-${item.label}`}
                  className={`text-center sm:px-6 ${
                    index > 0 ? 'sm:border-l sm:border-[#DAE3F0]' : ''
                  }`}
                >
                  <p
                    className="font-display text-3xl font-bold tracking-tight md:text-4xl"
                    style={{ color: ACCENT }}
                  >
                    {item.value}
                  </p>
                  <p className="mt-2 text-sm font-medium text-[#081A3D] md:text-base">{item.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {preuvesLignes.length > 0 || citation || formationSuivie ? (
        <section className={OFC_SEC.whiteCompact} aria-labelledby="cas-preuves-titre">
          <div className={`${OFC_SECTION_INNER_WIDE} max-w-[1280px]`}>
            <h2 id="cas-preuves-titre" className={`${OFC_TYPE_H2} text-[#081A3D]`}>
              {preuvesLignes.length > 0 || citation ? 'Éléments documentés' : 'Formation suivie'}
            </h2>
            {preuvesLignes.length > 0 ? (
              <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {preuvesLignes.map((ligne) => (
                  <div
                    key={ligne.label}
                    className="rounded-[12px] border border-[#DAE3F0] bg-white p-5"
                  >
                    <dt className="text-xs font-semibold uppercase tracking-wide text-[#377CF3]">
                      {ligne.label}
                    </dt>
                    <dd className="mt-2 text-base font-medium text-[#081A3D]">{ligne.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {citation ? (
              <blockquote className="mt-8 max-w-3xl border-l-4 border-[#377CF3] pl-5">
                <p className="text-base leading-relaxed text-[#081A3D] md:text-lg">
                  « {citation.citation} »
                </p>
                {citation.fonctionAuteur ? (
                  <footer className="mt-2 text-sm text-ofc-ink-subtle">{citation.fonctionAuteur}</footer>
                ) : null}
              </blockquote>
            ) : null}
            {formationSuivie ? (
              <p className={`${preuvesLignes.length > 0 || citation ? 'mt-8' : 'mt-4'} text-base`}>
                <span className="font-semibold text-[#081A3D]">Formation suivie : </span>
                <Link href={formationSuivie.href} className={`${OFC_LINK} font-semibold`}>
                  {formationSuivie.label}
                </Link>
              </p>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* —— 3. Enjeux / solution —— */}
      {(premium.enjeux.length > 0 || premium.reponse.length > 0) && (
        <section className={OFC_SEC.muted} aria-labelledby="cas-enjeux-reponse">
          <div className={`${OFC_SECTION_INNER_WIDE} max-w-[1280px]`}>
            <h2 id="cas-enjeux-reponse" className={`${OFC_TYPE_H2} text-[#081A3D]`}>
              Une réponse concrète aux enjeux métier
            </h2>
            <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:gap-8">
              {premium.enjeux.length > 0 ? (
                <div className="rounded-[12px] border border-[#DAE3F0] bg-white p-6 sm:p-8">
                  <h3 className={`${OFC_TYPE_H3} text-[#081A3D]`}>
                    {premium.enjeuxTitle ?? 'Les enjeux métier'}
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {premium.enjeux.map((item) => (
                      <li key={item} className="flex gap-3 text-base leading-relaxed text-ofc-ink-muted">
                        <span
                          className="mt-2 h-2 w-2 shrink-0 rounded-sm bg-[#081A3D]"
                          aria-hidden
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {premium.reponse.length > 0 ? (
                <div className="rounded-[12px] border border-[#DAE3F0] bg-white p-6 sm:p-8">
                  <h3 className={`${OFC_TYPE_H3} text-[#081A3D]`}>
                    {premium.reponseTitle ?? 'La solution déployée'}
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {premium.reponse.map((item) => (
                      <li key={item} className="flex gap-3 text-base leading-relaxed text-ofc-ink-muted">
                        <span
                          className="mt-2 h-2 w-2 shrink-0 rounded-sm bg-[#377CF3]"
                          aria-hidden
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      )}

      {/* —— 4. Programme sur mesure —— */}
      {premium.programme && premium.programme.modules.length > 0 ? (
        <section
          id="programme-sur-mesure"
          className={`${OFC_SEC.white} scroll-mt-[calc(var(--site-header-height)+1rem)]`}
          aria-labelledby="cas-programme-titre"
        >
          <div className={`${OFC_SECTION_INNER_WIDE} max-w-[1280px]`}>
            <div className="max-w-3xl">
              <h2 id="cas-programme-titre" className={`${OFC_TYPE_H2} text-[#081A3D]`}>
                {premium.programme.title ?? 'Programme de formation sur mesure'}
              </h2>
              <p className="mt-2 text-sm text-ofc-ink-subtle md:text-base">{premium.programme.meta}</p>
              {premium.programme.distinctionCatalogue ? (
                <p className="mt-4 text-base leading-relaxed text-ofc-ink-muted">
                  {premium.programme.distinctionCatalogue}
                </p>
              ) : null}
            </div>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2">
              {premium.programme.modules.map((module, index) => (
                <ModuleCard
                  key={module.title}
                  module={module}
                  index={index}
                  ressource={moduleRessources[index]}
                />
              ))}
            </ul>
            {premium.formationCatalogue ? (
              <div className="mt-10 flex justify-center">
                <Link href={premium.formationCatalogue.href} className={OFC_CTA_SECONDARY}>
                  Voir la formation catalogue
                </Link>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {hasResultats ? (
        <section className={OFC_SEC.muted} aria-labelledby="cas-resultats-titre">
          <div className={`${OFC_SECTION_INNER_WIDE} max-w-[1280px]`}>
            <h2 id="cas-resultats-titre" className={`${OFC_TYPE_H2} text-[#081A3D]`}>
              {premium.resultatsTitle ?? 'Résultat mesuré'}
            </h2>
            <ul className="mt-6 space-y-3">
              {premium.resultatsVerifies!.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-relaxed text-ofc-ink-muted">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-sm bg-[#377CF3]" aria-hidden />
                  <strong className="font-semibold text-[#081A3D]">{item}</strong>
                </li>
              ))}
            </ul>
            {showGainsDisclaimer ? <DisclaimerGains className="mt-6" /> : null}
          </div>
        </section>
      ) : null}

      {/* —— 6. Livrables opérationnels —— */}
      {premium.livrableCards && premium.livrableCards.length > 0 ? (
        <section className={OFC_SEC.white} aria-labelledby="cas-livrables-titre">
          <div className={`${OFC_SECTION_INNER_WIDE} max-w-[1280px]`}>
            <h2 id="cas-livrables-titre" className={`${OFC_TYPE_H2} text-[#081A3D]`}>
              Livrable obtenu
            </h2>
            <ul className="mt-8 grid gap-5 md:grid-cols-3">
              {premium.livrableCards.map((card) => (
                <li
                  key={card.title}
                  className="rounded-[12px] border border-[#DAE3F0] bg-white p-6 shadow-[0_8px_24px_-18px_rgba(8,26,61,0.25)]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-[8px] bg-[#EFF6FF]">
                    <LivrableIcon icon={card.icon} />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#081A3D]">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ofc-ink-muted md:text-base">
                    {card.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* —— 7. Usage responsable (optionnel) —— */}
      {premium.usageResponsable ? (
        <section className={OFC_SEC.muted} aria-labelledby="cas-responsable-titre">
          <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
            <div className="rounded-[12px] border border-[#DAE3F0] bg-white p-6 sm:p-8">
              <h2 id="cas-responsable-titre" className={OFC_TYPE_H2}>
                {premium.usageResponsable.title}
              </h2>
              {premium.usageResponsable.intro ? (
                <p className="mt-4 text-base leading-relaxed text-ofc-ink-muted">
                  {premium.usageResponsable.intro}
                </p>
              ) : null}
              <ul className="mt-5 space-y-3">
                {premium.usageResponsable.points.map((point) => (
                  <li key={point} className="flex gap-3 text-base leading-relaxed text-ofc-ink-muted">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-sm bg-[#377CF3]" aria-hidden />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-ofc-ink-subtle">
                {premium.usageResponsable.disclaimer}{' '}
                <a
                  href="https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:02024R1689-20260727"
                  className={OFC_LINK}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Règlement (UE) 2024/1689
                </a>
                {' · '}
                <a
                  href="https://eur-lex.europa.eu/eli/reg/2016/679/oj"
                  className={OFC_LINK}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  RGPD
                </a>
                .
              </p>
            </div>
          </div>
        </section>
      ) : null}

      {/* —— 8. FAQ + formations + cas liés —— */}
      <section className={OFC_SEC.white} aria-labelledby="cas-faq-titre">
        <div className={`${OFC_SECTION_INNER_WIDE} max-w-[1280px]`}>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
            <div>
              <h2 id="cas-faq-titre" className={OFC_TYPE_H2}>
                FAQ
              </h2>
              <div className="mt-6">
                <HomeFaqDetailsList items={faqItems} />
              </div>
            </div>
            <aside className="space-y-10">
              <div>
                <h2 className={OFC_TYPE_H2}>Formations associées</h2>
                <ul className="mt-5 space-y-3">
                  {(premium.formationCatalogue ? formationsAside : fiche.formationsLiees).map(
                    (lien) => (
                      <li key={lien.href}>
                        <Link href={lien.href} className={`${OFC_LINK} text-base font-semibold`}>
                          {lien.label}
                        </Link>
                      </li>
                    ),
                  )}
                </ul>
                <p className="mt-5">
                  <Link href={LINKS.casClients} className={OFC_LINK}>
                    Tous les cas clients
                  </Link>
                </p>
              </div>
              {related.length > 0 ? (
                <div>
                  <h3 className="font-display text-lg font-bold text-[#081A3D]">
                    Cas clients associés
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {related.map((autre) => (
                      <li key={autre.slug}>
                        <Link
                          href={casClientPath(autre.slug)}
                          className={`${OFC_LINK} text-sm font-medium md:text-base`}
                        >
                          {autre.premium?.breadcrumbLabel ?? autre.hub.metier}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </aside>
          </div>
        </div>
      </section>

      {/* —— 9. CTA final —— */}
      <section className={OFC_SEC.whiteCompact} aria-labelledby="cas-fiche-cta-titre">
        <div className={`${OFC_SECTION_INNER_WIDE} max-w-[1280px]`}>
          <div
            className="flex flex-col items-start justify-between gap-6 rounded-[12px] px-6 py-10 text-center sm:px-10 md:flex-row md:items-center md:text-left"
            style={{ backgroundColor: NAVY }}
          >
            <div className="mx-auto max-w-xl md:mx-0">
              <h2
                id="cas-fiche-cta-titre"
                className="font-display text-xl font-bold text-white md:text-2xl"
              >
                {premium.ctaTitle ?? 'Construisons votre formation IA sur mesure'}
              </h2>
              {premium.ctaDescription ? (
                <p className="mt-3 text-sm leading-relaxed text-white/85 md:text-base">
                  {premium.ctaDescription}
                </p>
              ) : null}
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <CtaVisio src={fiche.ctaSrc} variant="primary" className="w-full sm:w-auto" />
              <Link
                href={LINKS.formations}
                className="inline-flex min-h-11 items-center justify-center rounded-[8px] border border-white/40 bg-transparent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Découvrir les formations
              </Link>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
