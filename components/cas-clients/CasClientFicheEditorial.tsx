import Image from 'next/image';
import Link from 'next/link';
import { CtaVisio } from '@/components/CtaVisio';
import { CasClientAnimation } from '@/components/cas-clients/CasClientAnimation';
import { CasClientPlanGrid } from '@/components/cas-clients/CasClientPlanGrid';
import { CasClientReveal } from '@/components/cas-clients/CasClientReveal';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import { HomeFaqDetailsList } from '@/components/landing/HomeFaqDetailsList';
import { QUALIOPI_DISCLAIMER_GAINS } from '@/config/qualiopi';
import {
  casClientByline,
  casClientCitationPubliee,
  casClientPath,
  casClientPreuvesAffichees,
  getCasClientBySlug,
  type CasClientFiche,
  type CasClientLivrableCard,
  type CasClientModule,
  type CasClientModuleIcon,
} from '@/lib/cas-clients';
import { LINKS } from '@/lib/internal-links';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER_WIDE } from '@/lib/ofc-section-classes';
import {
  PUBLIC_HERO_ACTIONS,
  PUBLIC_HERO_EYEBROW,
  PUBLIC_HERO_GRID,
  PUBLIC_HERO_H1,
  PUBLIC_HERO_IMAGE_FRAME,
  PUBLIC_HERO_INNER,
  PUBLIC_HERO_LEAD,
  PUBLIC_HERO_MEDIA,
  PUBLIC_HERO_META,
} from '@/lib/public-hero-frame';
import { PHOTOS } from '@/lib/photos';

type Props = {
  fiche: CasClientFiche;
};

const NAVY = '#081A3D';
const H2_CLASS =
  'font-display text-[26px] font-bold leading-tight tracking-tight text-[#081A3D] md:text-[32px]';
const SECTION_PAD = 'px-4 py-14 md:px-6 md:py-20';
const PILL_SECONDARY =
  'inline-flex h-[52px] min-h-[52px] items-center justify-center rounded-full border border-[#377CF3] bg-white px-6 text-base font-semibold text-[#377CF3] transition-[border-color,color,transform] duration-200 hover:bg-[#EFF6FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]';
const PILL_ON_NAVY =
  'inline-flex h-[52px] min-h-[52px] items-center justify-center rounded-full border border-white/50 bg-transparent px-6 text-base font-semibold text-white transition-colors duration-200 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

function relatedFiches(fiche: CasClientFiche): CasClientFiche[] {
  const slugs = fiche.premium?.relatedCasSlugs?.filter((s) => s !== fiche.slug) ?? [];
  return slugs
    .map((slug) => getCasClientBySlug(slug))
    .filter((f): f is CasClientFiche => f != null)
    .slice(0, 3);
}

function ModuleGlyph({ icon }: { icon: CasClientModuleIcon }) {
  const common = 'h-6 w-6 text-[#377CF3]';
  if (icon === 'dce') {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M6 4.5h8.5L18 8v11.5H6V4.5Z" stroke="currentColor" strokeWidth="1.75" />
        <path d="M14.5 4.5V8H18" stroke="currentColor" strokeWidth="1.75" />
        <circle cx="11" cy="13" r="2.4" stroke="currentColor" strokeWidth="1.75" />
        <path d="m12.8 14.8 2.4 2.4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    );
  }
  if (icon === 'micro') {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect x="9" y="4" width="6" height="10" rx="3" stroke="currentColor" strokeWidth="1.75" />
        <path d="M7 12.5a5 5 0 0 0 10 0M12 17.5V20M9 20h6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    );
  }
  if (icon === 'acte') {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M6 4.5h8.5L18 8v11.5H6V4.5Z" stroke="currentColor" strokeWidth="1.75" />
        <path d="M14.5 4.5V8H18" stroke="currentColor" strokeWidth="1.75" />
        <path d="M8.5 15.5c1.2-2 2.2-2 3 0s1.8 2 3.2 0" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M8 7h11M8 12h11M8 17h11" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path d="m4.5 7 1.2 1.2L7.5 6.4M4.5 12l1.2 1.2L7.5 11.4M4.5 17l1.2 1.2L7.5 16.4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LivrableIcon({ icon }: { icon: CasClientLivrableCard['icon'] }) {
  const common = 'h-7 w-7 text-[#377CF3]';
  if (icon === 'laptop') {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M4 5.5h16v11H4v-11Z" stroke="currentColor" strokeWidth="1.75" />
        <path d="M2.5 18.5h19" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    );
  }
  if (icon === 'layers') {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="m12 4 8 4.5-8 4.5-8-4.5L12 4Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
        <path d="m4 12.5 8 4.5 8-4.5M4 16.5l8 4.5 8-4.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M7 3.5h7.5L19 8v12.5a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="1.75" />
      <path d="M14.5 3.5V8H19" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  );
}

function DocumentGlyph() {
  return (
    <svg className="mt-0.5 h-4 w-4 shrink-0 text-[#377CF3]" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M7 3.5h7.5L19 8v12.5H7V3.5Z" stroke="currentColor" strokeWidth="1.75" />
      <path d="M14.5 3.5V8H19" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  );
}

function EditorialModuleCard({
  module,
  index,
  ressource,
}: {
  module: CasClientModule;
  index: number;
  ressource?: CasClientModule['ressource'];
}) {
  const icon = module.icon ?? 'dce';
  return (
    <div className="flex h-full flex-col rounded-[12px] border border-[#DAE3F0] bg-white p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-[8px] bg-[#EFF6FF]">
          <ModuleGlyph icon={icon} />
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-[#081A3D]">
            Module {index + 1}
          </span>
          <span className="inline-flex items-center rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#377CF3]">
            {module.duree}
          </span>
        </div>
      </div>
      <h3 className="mt-4 font-display text-lg font-bold text-[#081A3D]">{module.title}</h3>
      {module.exercices.length > 0 ? (
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#42526B]">
          {module.exercices.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-sm bg-[#94A3B8]" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {module.livrables.length > 0 ? (
        <div className="mt-4 rounded-[8px] bg-[#F2F2F2] p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#081A3D]">Livrables</p>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[#42526B]">
            {module.livrables.map((item) => (
              <li key={item} className="flex gap-2">
                <DocumentGlyph />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {ressource ? (
        <p className="mt-auto pt-4">
          <Link href={ressource.href} className={`${OFC_LINK} inline-flex items-center gap-1.5 text-sm font-semibold`}>
            {ressource.label}
            <span aria-hidden>→</span>
          </Link>
        </p>
      ) : null}
    </div>
  );
}

/** Variante éditoriale — uniquement si `premium.layout === 'editorial'`. */
export function CasClientFicheEditorial({ fiche }: Props) {
  const premium = fiche.premium;
  if (!premium) return null;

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
  const resultatsCartes = premium.resultatsCartes ?? [];

  return (
    <article className="pb-28 md:pb-32">
      <PublicHeroFrame labelledBy={`cas-client-${fiche.slug}-h1`} className="relative">
        <div className={`${PUBLIC_HERO_INNER} ${PUBLIC_HERO_GRID}`}>
          <div className="relative min-w-0">
            <p className={PUBLIC_HERO_EYEBROW}>{premium.eyebrow}</p>
            <h1 id={`cas-client-${fiche.slug}-h1`} className={PUBLIC_HERO_H1}>
              {fiche.h1}
            </h1>
            <p className={PUBLIC_HERO_LEAD}>{premium.lead}</p>
            <p className={PUBLIC_HERO_META}>{casClientByline(fiche.dateModified)}</p>
            <div className={PUBLIC_HERO_ACTIONS}>
              <CtaVisio src={fiche.ctaSrc} variant="header" />
              <a href={programmeHref} className={PILL_SECONDARY}>
                Voir le programme sur mesure
              </a>
            </div>
          </div>
          <figure className={`${PUBLIC_HERO_MEDIA} relative`}>
            <div className="pointer-events-none absolute -inset-8">
              <CasClientPlanGrid idPrefix="cas-moex-hero" />
            </div>
            <div className={`${PUBLIC_HERO_IMAGE_FRAME} relative aspect-[4/3]`}>
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width ?? 1152}
                height={photo.height ?? 864}
                priority
                sizes="(max-width: 1024px) 90vw, 480px"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </figure>
        </div>
      </PublicHeroFrame>

      {premium.chiffresCles && premium.chiffresCles.length > 0 ? (
        <section className="border-y border-[#DAE3F0] bg-white px-4 py-10 md:px-6" aria-label="Informations clés de la formation">
          <div className={`${OFC_SECTION_INNER_WIDE} max-w-[1280px]`}>
            <ul className="grid gap-8 sm:grid-cols-3 sm:gap-0">
              {premium.chiffresCles.map((item, index) => (
                <li
                  key={`${item.value}-${item.label}`}
                  className={`text-center sm:px-6 ${index > 0 ? 'sm:border-l sm:border-[#DAE3F0]' : ''}`}
                >
                  <p className="font-display text-3xl font-bold tracking-tight text-[#377CF3] md:text-4xl">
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
        <section className={`bg-white ${SECTION_PAD}`} aria-labelledby="cas-preuves-titre">
          <div className={`${OFC_SECTION_INNER_WIDE} max-w-[1280px]`}>
            <CasClientReveal>
              <h2 id="cas-preuves-titre" className={H2_CLASS}>
                {preuvesLignes.length > 0 || citation ? 'Éléments documentés' : 'Formation suivie'}
              </h2>
            </CasClientReveal>
            {preuvesLignes.length > 0 ? (
              <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {preuvesLignes.map((ligne, index) => (
                  <CasClientReveal key={ligne.label} delayMs={index * 70}>
                    <div className="rounded-[12px] border border-[#DAE3F0] bg-white p-5">
                      <dt className="text-xs font-semibold uppercase tracking-wide text-[#377CF3]">{ligne.label}</dt>
                      <dd className="mt-2 text-base font-medium text-[#081A3D]">{ligne.value}</dd>
                    </div>
                  </CasClientReveal>
                ))}
              </dl>
            ) : null}
            {citation ? (
              <blockquote className="mt-8 max-w-3xl border-l-4 border-[#377CF3] pl-5">
                <p className="text-base leading-relaxed text-[#081A3D] md:text-lg">
                  « {citation.citation} »
                </p>
                {citation.fonctionAuteur ? (
                  <footer className="mt-2 text-sm text-[#475569]">{citation.fonctionAuteur}</footer>
                ) : null}
              </blockquote>
            ) : null}
            {formationSuivie ? (
              <p className="mt-8 text-base">
                <span className="font-semibold text-[#081A3D]">Formation suivie : </span>
                <Link href={formationSuivie.href} className={`${OFC_LINK} font-semibold`}>
                  {formationSuivie.label}
                </Link>
              </p>
            ) : null}
          </div>
        </section>
      ) : null}

      {(premium.enjeux.length > 0 || premium.reponse.length > 0) && (
        <section className={`bg-[#F4F7FB] ${SECTION_PAD}`} aria-labelledby="cas-enjeux-reponse">
          <div className={`${OFC_SECTION_INNER_WIDE} max-w-[1280px]`}>
            <CasClientReveal>
              <h2 id="cas-enjeux-reponse" className={H2_CLASS}>
                Une réponse concrète aux enjeux métier
              </h2>
            </CasClientReveal>
            <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:gap-8">
              {premium.enjeux.length > 0 ? (
                <CasClientReveal>
                  <div className="h-full rounded-[12px] border border-[#DAE3F0] bg-white p-6 sm:p-8">
                    <h3 className="font-display text-lg font-bold text-[#081A3D]">
                      {premium.enjeuxTitle ?? 'Les enjeux métier'}
                    </h3>
                    <ul className="mt-5 space-y-3">
                      {premium.enjeux.map((item) => (
                        <li key={item} className="flex gap-3 text-base leading-relaxed text-[#42526B]">
                          <span className="mt-2 h-2 w-2 shrink-0 rounded-sm bg-[#94A3B8]" aria-hidden />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CasClientReveal>
              ) : null}
              {premium.reponse.length > 0 ? (
                <CasClientReveal delayMs={70}>
                  <div className="h-full rounded-[12px] border border-[#DAE3F0] border-t-[3px] border-t-[#377CF3] bg-[#377CF3]/[0.06] p-6 sm:p-8">
                    <h3 className="font-display text-lg font-bold text-[#081A3D]">
                      {premium.reponseTitle ?? 'La solution déployée'}
                    </h3>
                    {premium.skillDefinition ? (
                      <p className="mt-4 text-base leading-relaxed text-[#42526B]">{premium.skillDefinition}</p>
                    ) : null}
                    <ul className="mt-5 space-y-3">
                      {premium.reponse.map((item) => (
                        <li key={item} className="flex gap-3 text-base leading-relaxed text-[#42526B]">
                          <svg className="mt-1 h-5 w-5 shrink-0 text-[#377CF3]" viewBox="0 0 24 24" fill="none" aria-hidden>
                            <path d="m5 12.5 4.2 4.2L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CasClientReveal>
              ) : null}
            </div>
          </div>
        </section>
      )}

      {premium.animation ? (
        <section className={`relative overflow-hidden bg-white ${SECTION_PAD}`} aria-labelledby="cas-animation-titre">
          <div className={`${OFC_SECTION_INNER_WIDE} relative max-w-[1280px]`}>
            <CasClientReveal>
              <h2 id="cas-animation-titre" className={H2_CLASS}>
                {premium.animation.title}
              </h2>
            </CasClientReveal>
            <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
              <div className="relative">
                <div className="pointer-events-none absolute -inset-6">
                  <CasClientPlanGrid idPrefix="cas-moex-anim" />
                </div>
                <div className="relative">
                  <CasClientAnimation
                    src={premium.animation.src}
                    poster={premium.animation.poster}
                    alt={premium.animation.alt}
                    width={premium.animation.width}
                    height={premium.animation.height}
                    ariaLabel={premium.animation.ariaLabel}
                  />
                </div>
              </div>
              <div>
                <ul className="space-y-3">
                  {premium.animation.items.map((item) => (
                    <li key={item} className="flex gap-3 text-base leading-relaxed text-[#42526B]">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-sm bg-[#377CF3]" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 rounded-[12px] border border-[#DAE3F0] bg-[#F8FAFC] px-4 py-3 text-sm leading-relaxed text-[#081A3D] md:text-base">
                  {premium.animation.note}
                </p>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {premium.programme && premium.programme.modules.length > 0 ? (
        <section
          id="programme-sur-mesure"
          className={`scroll-mt-[calc(var(--site-header-height)+1rem)] bg-[#F4F7FB] ${SECTION_PAD}`}
          aria-labelledby="cas-programme-titre"
        >
          <div className={`${OFC_SECTION_INNER_WIDE} max-w-[1280px]`}>
            <CasClientReveal>
              <div className="max-w-3xl">
                <h2 id="cas-programme-titre" className={H2_CLASS}>
                  {premium.programme.title ?? 'Programme de formation sur mesure'}
                </h2>
                <p className="mt-2 text-sm text-[#42526B] md:text-base">{premium.programme.meta}</p>
                {premium.programme.distinctionCatalogue ? (
                  <p className="mt-4 text-base leading-relaxed text-[#42526B]">
                    {premium.programme.distinctionCatalogue}
                  </p>
                ) : null}
              </div>
            </CasClientReveal>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2">
              {premium.programme.modules.map((module, index) => (
                <li key={module.title} className="h-full">
                  <CasClientReveal delayMs={index * 70} className="h-full">
                    <EditorialModuleCard
                      module={module}
                      index={index}
                      ressource={moduleRessources[index]}
                    />
                  </CasClientReveal>
                </li>
              ))}
            </ul>
            {premium.formationCatalogue ? (
              <div className="mt-10 flex justify-center">
                <Link href={premium.formationCatalogue.href} className={PILL_SECONDARY}>
                  Voir la formation catalogue
                </Link>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {hasResultats ? (
        <section className={`bg-white ${SECTION_PAD}`} aria-labelledby="cas-resultats-titre">
          <div className={`${OFC_SECTION_INNER_WIDE} max-w-[1280px]`}>
            <CasClientReveal>
              <h2 id="cas-resultats-titre" className={H2_CLASS}>
                {premium.resultatsTitle ?? 'Résultats observés'}
              </h2>
            </CasClientReveal>
            {resultatsCartes.length > 0 ? (
              <ul className="mt-8 grid gap-5 md:grid-cols-3">
                {resultatsCartes.map((carte, index) => (
                  <li key={carte.value} className="h-full">
                    <CasClientReveal delayMs={index * 70} className="h-full">
                      <div className="flex h-full flex-col rounded-[12px] border border-[#DAE3F0] bg-white p-6">
                        <p className="font-display text-3xl font-bold text-[#377CF3]">{carte.value}</p>
                        <p className="mt-3 text-base leading-relaxed text-[#42526B]">{carte.text}</p>
                      </div>
                    </CasClientReveal>
                  </li>
                ))}
              </ul>
            ) : null}
            {showGainsDisclaimer ? (
              <p className="mt-6 text-sm leading-relaxed text-[#334155]">{QUALIOPI_DISCLAIMER_GAINS}</p>
            ) : null}
          </div>
        </section>
      ) : null}

      {premium.livrableCards && premium.livrableCards.length > 0 ? (
        <section className={`bg-[#F4F7FB] ${SECTION_PAD}`} aria-labelledby="cas-livrables-titre">
          <div className={`${OFC_SECTION_INNER_WIDE} max-w-[1280px]`}>
            <CasClientReveal>
              <h2 id="cas-livrables-titre" className={H2_CLASS}>
                Livrable obtenu
              </h2>
            </CasClientReveal>
            <ul className="mt-8 grid gap-5 md:grid-cols-3">
              {premium.livrableCards.map((card, index) => (
                <li key={card.title} className="h-full">
                  <CasClientReveal delayMs={index * 70} className="h-full">
                    <div className="h-full rounded-[12px] border border-[#DAE3F0] bg-white p-6">
                      <div className="flex h-11 w-11 items-center justify-center rounded-[8px] bg-[#EFF6FF]">
                        <LivrableIcon icon={card.icon} />
                      </div>
                      <h3 className="mt-4 font-display text-lg font-bold text-[#081A3D]">{card.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#42526B] md:text-base">{card.description}</p>
                    </div>
                  </CasClientReveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className={`bg-white ${SECTION_PAD}`} aria-labelledby="cas-faq-titre">
        <div className={`${OFC_SECTION_INNER_WIDE} max-w-[1280px]`}>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
            <CasClientReveal>
              <h2 id="cas-faq-titre" className={H2_CLASS}>
                FAQ
              </h2>
              <div className="mt-6">
                <HomeFaqDetailsList items={faqItems} />
              </div>
            </CasClientReveal>
            <aside className="space-y-10">
              <div>
                <h2 className={H2_CLASS}>Formations associées</h2>
                <ul className="mt-5 space-y-3">
                  {(premium.formationCatalogue ? formationsAside : fiche.formationsLiees).map((lien) => (
                    <li key={lien.href}>
                      <Link href={lien.href} className={`${OFC_LINK} text-base font-semibold`}>
                        {lien.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="mt-5">
                  <Link href={LINKS.casClients} className={OFC_LINK}>
                    Tous les cas clients
                  </Link>
                </p>
              </div>
              {related.length > 0 ? (
                <div>
                  <h3 className="font-display text-lg font-bold text-[#081A3D]">Cas clients associés</h3>
                  <ul className="mt-4 space-y-3">
                    {related.map((autre) => (
                      <li key={autre.slug}>
                        <Link
                          href={casClientPath(autre.slug)}
                          className={`${OFC_LINK} inline-flex min-h-11 items-center text-sm font-medium transition-transform duration-200 hover:-translate-y-[3px] md:text-base`}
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

      <section className={`bg-white ${SECTION_PAD}`} aria-labelledby="cas-fiche-cta-titre">
        <div className={`${OFC_SECTION_INNER_WIDE} max-w-[1280px]`}>
          <div
            className="flex flex-col items-start justify-between gap-6 rounded-[12px] px-6 py-10 text-center sm:px-10 md:flex-row md:items-center md:text-left"
            style={{ backgroundColor: NAVY }}
          >
            <div className="mx-auto max-w-xl md:mx-0">
              <h2 id="cas-fiche-cta-titre" className="font-display text-xl font-bold text-white md:text-2xl">
                {premium.ctaTitle ?? 'Construisons votre formation IA sur mesure'}
              </h2>
              {premium.ctaDescription ? (
                <p className="mt-3 text-sm leading-relaxed text-white/85 md:text-base">{premium.ctaDescription}</p>
              ) : null}
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <CtaVisio src={fiche.ctaSrc} variant="header" className="w-full sm:w-auto" />
              <Link href={LINKS.formations} className={`${PILL_ON_NAVY} w-full sm:w-auto`}>
                Découvrir les formations
              </Link>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
