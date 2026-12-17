import Image from 'next/image';
import Link from 'next/link';
import { CtaVisio } from '@/components/CtaVisio';
import { HomeFaqDetailsList } from '@/components/landing/HomeFaqDetailsList';
import {
  casClientByline,
  casClientPath,
  getCasClientBySlug,
  type CasClientFiche,
  type CasClientLivrableCard,
} from '@/lib/cas-clients';
import { LINKS } from '@/lib/internal-links';
import {
  OFC_EYEBROW,
  OFC_LINK,
  OFC_TYPE_H2,
  OFC_TYPE_H3,
  OFC_TYPE_HERO,
} from '@/lib/ofc-interaction-classes';
import { OFC_SEC, OFC_SECTION_INNER, OFC_SECTION_INNER_WIDE } from '@/lib/ofc-section-classes';
import { PHOTOS } from '@/lib/photos';

type Props = {
  fiche: CasClientFiche;
};

const NAVY = '#081A3D';

function LivrableIcon({ icon }: { icon: CasClientLivrableCard['icon'] }) {
  const common = 'h-7 w-7 text-[#377CF3]';
  if (icon === 'charte') {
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
  if (icon === 'competences') {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 8.5h16v10a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5v-10Z"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <path
          d="M9 8.5V7a3 3 0 0 1 6 0v1.5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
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
  const premium = fiche.premium;
  const slugs =
    premium?.relatedCasSlugs?.filter((s) => s !== fiche.slug) ??
    [];
  const fromSlugs = slugs
    .map((slug) => getCasClientBySlug(slug))
    .filter((f): f is CasClientFiche => f != null)
    .slice(0, 3);
  return fromSlugs;
}

/**
 * Présentation premium d’une fiche cas client — sections facultatives.
 * Header / footer / fil d’Ariane global inchangés.
 */
export function CasClientFichePremium({ fiche }: Props) {
  const premium = fiche.premium;
  if (!premium) return null;

  const photoKey = premium.heroPhotoKey ?? 'casClientAdminChantier2026';
  const photo = PHOTOS[photoKey];
  const related = relatedFiches(fiche);
  const faqItems = fiche.faq.map((item) => ({ q: item.question, a: item.answer }));

  return (
    <article>
      {/* —— 1. Hero —— */}
      <section
        className={`${OFC_SEC.heroWhite} scroll-mt-[var(--site-header-height)]`}
        aria-labelledby={`cas-client-${fiche.slug}-h1`}
      >
        <div className={`${OFC_SECTION_INNER_WIDE} max-w-[1280px]`}>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <p className={`${OFC_EYEBROW} text-[#377CF3]`}>{premium.eyebrow}</p>
              <h1
                id={`cas-client-${fiche.slug}-h1`}
                className={`${OFC_TYPE_HERO} mt-4 max-w-xl text-[#081A3D]`}
              >
                {fiche.h1}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ofc-ink-muted md:text-lg">
                {premium.lead}
              </p>
              <p className="mt-3 text-sm text-ofc-ink-subtle">{casClientByline(fiche.dateModified)}</p>
              <div className="mt-8">
                <CtaVisio src={fiche.ctaSrc} variant="primary" />
              </div>
            </div>
            <figure className="relative">
              <div className="overflow-hidden rounded-[12px] border border-[#DAE3F0] bg-[#F2F2F2] shadow-[0_12px_40px_-24px_rgba(8,26,61,0.35)]">
                <Image
                  src={photo.src}
                  alt={
                    photoKey === 'casClientAdminChantier2026'
                      ? 'Fonctions support BTP au bureau avec dossiers — IA dans l’étanchéité (illustration)'
                      : photo.alt
                  }
                  width={photo.width ?? 1152}
                  height={photo.height ?? 864}
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="aspect-[4/3] h-auto w-full object-cover"
                />
              </div>
              {premium.heroCaption ? (
                <figcaption className="mt-2 text-center text-sm italic text-ofc-ink-subtle">
                  {premium.heroCaption}
                </figcaption>
              ) : null}
            </figure>
          </div>
        </div>
      </section>

      {/* —— 2. Chiffres —— */}
      {premium.chiffresCles && premium.chiffresCles.length > 0 ? (
        <section className="border-y border-[#DAE3F0] bg-[#F2F2F2]" aria-label="L’entreprise en chiffres">
          <div className={`${OFC_SECTION_INNER_WIDE} max-w-[1280px] py-8 md:py-10`}>
            <ul className="grid gap-8 sm:grid-cols-3 sm:gap-0">
              {premium.chiffresCles.map((item, index) => (
                <li
                  key={item.label}
                  className={`text-center sm:px-6 ${
                    index > 0 ? 'sm:border-l sm:border-[#DAE3F0]' : ''
                  }`}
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

      {/* —— 3. Enjeux / réponse —— */}
      {(premium.enjeux.length > 0 || premium.reponse.length > 0) && (
        <section className={OFC_SEC.white} aria-labelledby="cas-enjeux-reponse">
          <div className={`${OFC_SECTION_INNER_WIDE} max-w-[1280px]`}>
            <h2 id="cas-enjeux-reponse" className="sr-only">
              Enjeux et réponse apportée
            </h2>
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
              {premium.enjeux.length > 0 ? (
                <div className="rounded-[12px] border border-[#DAE3F0] bg-white p-6 sm:p-8">
                  <h3 className={`${OFC_TYPE_H3} text-[#081A3D]`}>
                    {premium.enjeuxTitle ?? 'Les enjeux de l’entreprise'}
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {premium.enjeux.map((item) => (
                      <li key={item} className="flex gap-3 text-base leading-relaxed text-ofc-ink-muted">
                        <span
                          className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#377CF3]"
                          aria-hidden
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {premium.reponse.length > 0 ? (
                <div
                  className="rounded-[12px] p-6 text-white sm:p-8"
                  style={{ backgroundColor: NAVY }}
                >
                  <h3 className="font-display text-xl font-bold tracking-tight text-white md:text-2xl">
                    {premium.reponseTitle ?? 'La réponse apportée'}
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {premium.reponse.map((item) => (
                      <li key={item} className="flex gap-3 text-base leading-relaxed text-white/95">
                        <span
                          className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#377CF3]"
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

      {/* —— 4. Livrables —— */}
      {premium.livrableCards && premium.livrableCards.length > 0 ? (
        <section className={OFC_SEC.muted} aria-labelledby="cas-livrables-titre">
          <div className={`${OFC_SECTION_INNER_WIDE} max-w-[1280px]`}>
            <h2 id="cas-livrables-titre" className={OFC_TYPE_H2}>
              Livrables et outils métiers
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

      {/* —— 5. Usages métier —— */}
      {premium.usagesMetier && premium.usagesMetier.length > 0 ? (
        <section className={OFC_SEC.white} aria-labelledby="cas-usages-titre">
          <div className={`${OFC_SECTION_INNER_WIDE} max-w-[1280px]`}>
            <h2 id="cas-usages-titre" className={OFC_TYPE_H2}>
              Applications et résultats opérationnels
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-ofc-ink-muted">
              Pour chaque usage : la tâche métier, l’utilisation concrète de l’IA et le bénéfice
              recherché — distinct d’un résultat mesuré.
            </p>
            <div className="mt-8 overflow-x-auto rounded-[12px] border border-[#DAE3F0]">
              <table className="min-w-full border-collapse text-left text-sm md:text-base">
                <thead className="bg-[#F2F2F2]">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold text-[#081A3D] sm:px-5">
                      Tâche métier
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold text-[#081A3D] sm:px-5">
                      Utilisation de l’IA
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold text-[#081A3D] sm:px-5">
                      Bénéfice recherché
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DAE3F0] bg-white">
                  {premium.usagesMetier.map((row) => (
                    <tr key={row.tache}>
                      <td className="px-4 py-3.5 align-top font-medium text-[#081A3D] sm:px-5">
                        {row.tache}
                      </td>
                      <td className="px-4 py-3.5 align-top text-ofc-ink-muted sm:px-5">
                        {row.utilisationIa}
                      </td>
                      <td className="px-4 py-3.5 align-top text-ofc-ink-muted sm:px-5">
                        {row.benefice}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {premium.resultatsVerifies && premium.resultatsVerifies.length > 0 ? (
              <div className="mt-8 rounded-[12px] border border-[#DAE3F0] bg-[#F8FAFC] p-6">
                <h3 className="font-display text-lg font-bold text-[#081A3D]">Résultats observés</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-base text-ofc-ink-muted">
                  {premium.resultatsVerifies.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="mt-6 text-sm leading-relaxed text-ofc-ink-subtle">
                Aucun résultat chiffré propre à cette entreprise n’est publié ici : les indicateurs
                parfois cités ailleurs (temps gagné, délais de paiement) ne sont pas repris faute de
                mesure documentée pour ce client.
              </p>
            )}
          </div>
        </section>
      ) : null}

      {/* —— 6. Usage responsable —— */}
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
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#377CF3]" aria-hidden />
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

      {/* —— 7. FAQ + formations + cas liés —— */}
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
                  {fiche.formationsLiees.map((lien) => (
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
                  <h3 className="font-display text-lg font-bold text-[#081A3D]">
                    Cas clients complémentaires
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

      {/* —— 8. Conversion —— */}
      <section className={OFC_SEC.whiteCompact} aria-labelledby="cas-fiche-cta-titre">
        <div className={`${OFC_SECTION_INNER_WIDE} max-w-[1280px]`}>
          <div
            className="flex flex-col items-start justify-between gap-6 rounded-[12px] px-6 py-8 sm:px-8 md:flex-row md:items-center"
            style={{ backgroundColor: NAVY }}
          >
            <div className="max-w-xl">
              <h2
                id="cas-fiche-cta-titre"
                className="font-display text-xl font-bold text-white md:text-2xl"
              >
                {premium.ctaTitle ?? 'Votre entreprise rencontre les mêmes problématiques ?'}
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
