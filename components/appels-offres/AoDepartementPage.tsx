import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { AoClosingSection } from '@/components/appels-offres/AoClosingSection';
import { AoResultsTable } from '@/components/appels-offres/AoResultsTable';
import { AoSourceBadges } from '@/components/appels-offres/AoSourceBadges';
import { faqVeilleAo } from '@/lib/ao/faq';
import {
  formatDateFr,
  getLastMajLe,
  listAvis,
  statsDepartement,
} from '@/lib/ao/queries';
import {
  AO_CTA_SRC,
  AO_FAMILLE_LABEL,
  aoPathBarometre,
  aoPathDepartement,
  aoPathFamille,
  aoPathHub,
  type AoFamille,
} from '@/lib/ao';
import { buildAoCollectionJsonLd } from '@/lib/ao/schema';
import { getFAQSchema } from '@/lib/seo';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { SITE } from '@/lib/site-config';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import {
  PUBLIC_HERO_EYEBROW,
  PUBLIC_HERO_H1,
  PUBLIC_HERO_INNER,
  PUBLIC_HERO_LEAD,
} from '@/lib/public-hero-frame';

export async function AoDepartementPage({
  famille,
  code,
  slug,
  label,
  isIdf,
}: {
  famille: AoFamille;
  code: string;
  slug: string;
  label: string;
  isIdf: boolean;
}) {
  const avis = await listAvis({
    famille,
    departement: code,
    statut: 'en_cours',
    orderByLimite: true,
    limit: 50,
    collapseListingDuplicates: true,
  });
  const stats = await statsDepartement(code);
  const maj = await getLastMajLe();
  const path = aoPathDepartement(famille, slug);
  const familleLabel = AO_FAMILLE_LABEL[famille];
  const h1 =
    famille === 'travaux'
      ? `Des appels d’offres travaux en ${label}. Les avis en cours, à partir des sources officielles.`
      : `Des appels d’offres maîtrise d’œuvre en ${label}. Les avis en cours, à partir des sources officielles.`;
  const description = `Au ${formatDateFr(maj)}, ${stats.enCours} appels d'offres en cours et ${stats.attribues12m} marchés attribués sur 12 mois dans le ${label} (toutes familles CPV 45/71). Cette page filtre les ${familleLabel}. Sources : BOAMP, TED, DECP. ${SITE.marque}.`;
  const faq = faqVeilleAo({ departementLabel: label });
  const jsonLd = buildAoCollectionJsonLd({
    name: `AO ${familleLabel} ${label}`,
    description,
    path,
    items: avis,
    breadcrumbs: [
      { name: 'Accueil', path: '/' },
      { name: 'Ressources', path: '/ressources' },
      { name: "Appels d'offres BTP", path: aoPathHub() },
      { name: familleLabel, path: aoPathFamille(famille) },
      { name: label, path },
    ],
  });

  return (
    <main className="bg-ofc-canvas">
      <JsonLd data={jsonLd} />
      <JsonLd data={getFAQSchema(faq)} />

      <PublicHeroFrame>
        <div className={PUBLIC_HERO_INNER}>
          <p className="text-sm text-ofc-ink-subtle">
            <Link href={aoPathHub()} className={OFC_LINK}>
              Appels d&apos;offres
            </Link>
            {' · '}
            <Link href={aoPathFamille(famille)} className={OFC_LINK}>
              {familleLabel}
            </Link>
          </p>
          <p className={`mt-4 ${PUBLIC_HERO_EYEBROW}`}>
            Département {code} · {familleLabel}
          </p>
          <h1 className={`${PUBLIC_HERO_H1} max-w-3xl`}>
              <PublicHeroTitleText title={h1} />
            </h1>
          <p className={PUBLIC_HERO_LEAD}>
            Au {formatDateFr(maj)} : {stats.enCours} AO en cours toutes familles ·{' '}
            {stats.attribues12m} attributions sur 12 mois
            {stats.montantTotalHt != null
              ? ` · ${Math.round(stats.montantTotalHt).toLocaleString('fr-FR')} € HT cumulés publiés`
              : ''}
            .
          </p>
          <AoSourceBadges />
        </div>

        <div className="relative border-t border-ofc-border bg-white/80">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-px sm:grid-cols-4">
            {[
              { label: 'Avis famille (liste)', value: String(avis.length) },
              { label: 'AO en cours (dép.)', value: String(stats.enCours) },
              { label: 'Attributions 12 mois', value: String(stats.attribues12m) },
              { label: 'Mise à jour', value: formatDateFr(maj) },
            ].map((item) => (
              <div key={item.label} className="px-4 py-4 sm:px-5 sm:py-5">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ofc-ink-subtle">
                  {item.label}
                </dt>
                <dd className="mt-1 font-display text-lg font-bold tabular-nums text-ofc-ink sm:text-xl">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </PublicHeroFrame>

      <section className="mx-auto max-w-6xl px-4 py-8 md:py-12">
        {stats.acheteurs.length > 0 ? (
          <div className="mb-8 rounded-2xl border border-ofc-border bg-white p-5 shadow-ofc-sm md:p-6">
            <h2 className="font-display text-lg font-bold text-ofc-ink">
              Principaux acheteurs (12 mois)
            </h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {stats.acheteurs.map((a) => (
                <li
                  key={a.nom}
                  className="flex items-baseline justify-between gap-3 border-b border-ofc-border/70 py-2 text-sm last:border-0"
                >
                  <span className="text-ofc-ink">{a.nom}</span>
                  <span className="shrink-0 tabular-nums text-ofc-ink-muted">
                    {a.count} marché{a.count > 1 ? 's' : ''}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-ofc-ink md:text-2xl">
              AO {familleLabel} en cours
            </h2>
            <p className="mt-1 text-sm text-ofc-ink-muted">
              {avis.length} résultat{avis.length > 1 ? 's' : ''} · dép. {code}
            </p>
          </div>
          {isIdf ? (
            <Link href={aoPathBarometre()} className={`text-sm ${OFC_LINK}`}>
              Baromètre IDF
            </Link>
          ) : null}
        </div>

        <div className="overflow-hidden rounded-2xl border border-ofc-border bg-white shadow-ofc-sm">
          <AoResultsTable avis={avis} resetHref={aoPathFamille(famille)} />
        </div>

        <AoClosingSection src={AO_CTA_SRC} faq={faq} />
      </section>
    </main>
  );
}
