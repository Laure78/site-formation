import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import Link from 'next/link';
import { CtaRdv } from '@/components/CtaRdv';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { FormationMetierJsonLd } from '@/components/seo/FormationMetierJsonLd';
import { ProfilePhoto } from '@/components/landing/ProfilePhoto';
import { SITE_CONFIG } from '@/lib/seo';
import { LINKS } from '@/lib/internal-links';
import type { FormationIaMetierDynamicConfig } from '@/lib/formation-ia-metier-dynamic-types';
import { MetierIdfPresentielLine } from '@/components/formation-ia-metier/MetierIdfPresentielLine';
import { LiensConnexes } from '@/components/LiensConnexes';
import { PreuveSociale } from '@/components/PreuveSociale';
import { TARIF_FORFAIT_DEBUTANT_HT } from '@/lib/tarifs-sessions';
import { FormationCharteIaBtpRessourceAside } from '@/components/formations/FormationCharteIaBtpRessourceAside';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import { PUBLIC_HERO_H1, PUBLIC_HERO_INNER, PUBLIC_HERO_LEAD } from '@/lib/public-hero-frame';

function SectionCtaVisio({ className = '' }: { className?: string }) {
  return (
    <div className={className}>
      <CtaRdv
        origin="formation-ia-metier-dynamic"
        variant="primary"
        className="inline-flex items-center justify-center rounded-xl bg-[#377CF3] px-8 py-4 text-center text-base font-semibold text-white shadow-sm transition hover:bg-blue-700"
      />
    </div>
  );
}

export function FormationIaMetierDynamicTemplate({
  config,
}: {
  config: FormationIaMetierDynamicConfig;
}) {
  const faqItems = config.faq.map((item) => ({
    question: item.q,
    answer: item.a.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(),
  }));

  const breadcrumbFinal =
    config.breadcrumbMetierShort ?? config.breadcrumbMetierLabel;

  return (
    <div className="ofc-editorial bg-white text-slate-900">
      <FormationMetierJsonLd
        metierLabel={config.breadcrumbMetierLabel}
        path={config.path}
        courseName={config.courseName}
        courseDescription={config.courseDescription}
        duration="PT4H"
        price={TARIF_FORFAIT_DEBUTANT_HT}
        level="Professionnel"
        teaches={config.courseTeaches}
        faqItems={faqItems}
        scriptId={`schema-formation-metier-dyn-${config.slug}`}
        catalogueProgrammeRef="NIV-01"
      />
      <BreadcrumbJsonLd
        id={`schema-breadcrumb-metier-dyn-${config.slug}`}
        items={[
          { name: 'Accueil', url: '/' },
          { name: 'Formation IA BTP', url: LINKS.formationIaBtp },
          { name: breadcrumbFinal, url: config.path },
        ]}
      />

      {/* Hero */}
      <PublicHeroFrame>
        <div className={`${PUBLIC_HERO_INNER} max-w-4xl`}>
          <MetierIdfPresentielLine className="mb-4" />
          <h1 className={PUBLIC_HERO_H1}>
              <PublicHeroTitleText title={config.h1Override ??
              `Formation IA pour ${config.h1MetierPluriel}. Des usages concrets sur devis, admin et chantier.`} />
            </h1>
          <PreuveSociale className="mt-6" />
          <p className={PUBLIC_HERO_LEAD}>
            Sessions en présentiel en Île-de-France — {config.heroIntro}{' '}
            <strong className="font-semibold text-slate-800">
              </strong>{' '}
            · organisme certifié Qualiopi ({SITE_CONFIG.legalName}).
          </p>
          <SectionCtaVisio className="mt-10" />
        </div>
      </PublicHeroFrame>

      {/* Problème */}
      <section className="border-b border-slate-200 bg-[#F2F2F2] px-4 py-10 md:py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-2xl font-bold text-slate-900 md:text-2xl">
            {config.probleme.titreH2}
          </h2>
          <div className="mt-8 space-y-5 text-slate-700 leading-relaxed">
            {config.probleme.paragraphes.map((p, i) => (
              <p key={`probleme-${i}`}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="border-b border-slate-200 bg-white px-4 py-10 md:py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-2xl font-bold text-slate-900 md:text-2xl">
            {config.solution.titreH2}
          </h2>
          <p className="mt-8 text-slate-700 leading-relaxed">{config.solution.intro}</p>
          <ul className="mt-8 space-y-6">
            {config.solution.casUsage.map((c) => (
              <li
                key={c.slice(0, 48)}
                className="rounded-xl border border-slate-200 bg-[#F2F2F2] p-5 text-slate-700 leading-relaxed"
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA milieu */}
      <section className="border-b border-slate-200 bg-[#377CF3] px-4 py-12 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-lg font-medium text-blue-100">
            15 minutes pour cadrer votre besoin — formation IA pour les pros du BTP, financement, calendrier.
          </p>
          <div className="mt-6 flex justify-center">
            <SectionCtaVisio />
          </div>
        </div>
      </section>

      {/* Méthode */}
      <section className="border-b border-slate-200 bg-[#F2F2F2] px-4 py-10 md:py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-2xl font-bold text-slate-900 md:text-2xl">
            {config.methode.titreH2}
          </h2>
          {config.methode.intro ? (
            <p className="mt-8 text-slate-700 leading-relaxed">{config.methode.intro}</p>
          ) : null}
          <ol className="mt-10 space-y-10">
            {config.methode.etapes.map((etape, index) => (
              <li
                key={etape.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <p className="text-sm font-semibold text-[#377CF3]">
                  Étape {index + 1} sur {config.methode.etapes.length}
                </p>
                <h3 className="font-display mt-2 text-xl font-bold text-slate-900">{etape.title}</h3>
                <p className="mt-1 text-sm font-medium text-slate-600">Prompt type</p>
                <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-800">
                  {etape.prompt}
                </pre>
                <p className="mt-4 text-sm font-medium text-slate-700">
                  Résultat attendu : {etape.resultat}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {config.maillageInterne ? (
        <section className="border-b border-slate-200 bg-white px-4 py-10 md:py-12">
          <div className="mx-auto max-w-4xl">
            <h2 className="font-display text-xl font-bold text-slate-900 md:text-2xl">
              Aller plus loin sur le site
            </h2>
            <ul className="mt-6 space-y-3 text-slate-700">
              {config.maillageInterne.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="font-medium text-[#377CF3] underline hover:no-underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* Résultats */}
      <section className="border-b border-slate-200 bg-white px-4 py-10 md:py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-2xl font-bold text-slate-900 md:text-2xl">
            {config.resultats.titreH2}
          </h2>
          <p className="mt-8 text-slate-700 leading-relaxed">{config.resultats.intro}</p>
          <div className="mt-10 overflow-x-auto rounded-xl border border-slate-200">
            <table className="min-w-full text-left text-sm text-slate-700">
              <thead className="bg-[#F2F2F2] text-slate-900">
                <tr>
                  <th className="px-4 py-3 font-semibold">Critère</th>
                  <th className="px-4 py-3 font-semibold">Avant</th>
                  <th className="px-4 py-3 font-semibold">Après méthode OFC</th>
                </tr>
              </thead>
              <tbody>
                {config.resultats.tableau.map((row) => (
                  <tr key={row.critere} className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium">{row.critere}</td>
                    <td className="px-4 py-3">{row.avant}</td>
                    <td className="px-4 py-3">{row.apres}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-12 space-y-8">
            {config.resultats.temoignages.map((t) => (
              <blockquote
                key={t.citation.slice(0, 40)}
                className="rounded-2xl border-l-4 border-[#377CF3] bg-[#F2F2F2] p-6"
              >
                <p className="text-slate-800 leading-relaxed italic">{t.citation}</p>
                <footer className="mt-3 text-sm text-slate-600">{t.attribution}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 pt-10">
        <FormationCharteIaBtpRessourceAside />
      </div>

      {/* FAQ */}
      <section className="border-b border-slate-200 bg-[#F2F2F2] px-4 py-10 md:py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-2xl font-bold text-slate-900 md:text-2xl">
            FAQ — Questions des {config.metierPlurielLower} sur l&apos;IA
          </h2>
          <div className="mt-10 space-y-6">
            {config.faq.map((item) => (
              <div
                key={item.q}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="font-display text-lg font-semibold text-slate-900">{item.q}</h3>
                <p className="mt-3 text-slate-700 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bio */}
      <section className="border-b border-slate-200 bg-white px-4 py-10 md:py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-2xl font-bold text-slate-900 md:text-2xl">
            {config.bio.titreH2}
          </h2>
          <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-start">
            <div className="mx-auto w-full max-w-sm shrink-0 lg:mx-0">
              <ProfilePhoto alt={config.bioPhotoAlt} priority={false} />
            </div>
            <div className="min-w-0 flex-1 space-y-5 text-slate-700 leading-relaxed">
              {config.bio.paragraphes.map((p, i) => (
                <p key={`bio-${i}`}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="bg-[#377CF3] px-4 py-16 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-display text-2xl font-bold md:text-2xl">
            Prochaine étape : rendez-vous découverte gratuit
          </h2>
          <p className="mt-4 text-lg text-blue-100">
            Choisissez un créneau sur la page rendez-vous : nous détaillons le programme, les formats intra /
            le format et le montage Constructys selon votre structure.
          </p>
          <div className="mt-8 flex justify-center">
            <SectionCtaVisio />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 pb-14">
        <LiensConnexes currentPath={config.path} />
      </div>
    </div>
  );
}
