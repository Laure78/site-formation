import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { AoClosingSection } from '@/components/appels-offres/AoClosingSection';
import { AoDepartementsGrid } from '@/components/appels-offres/AoDepartementsGrid';
import { AoResultsTable } from '@/components/appels-offres/AoResultsTable';
import { AoSourceBadges } from '@/components/appels-offres/AoSourceBadges';
import { faqVeilleAo } from '@/lib/ao/faq';
import { countAvis, formatDateFr, getLastMajLe, listAvis } from '@/lib/ao/queries';
import {
  AO_CTA_SRC,
  AO_FAMILLE_H1,
  AO_FAMILLE_LABEL,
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

export async function AoFamillePage({ famille }: { famille: AoFamille }) {
  const [avis, total, maj] = await Promise.all([
    listAvis({
      famille,
      statut: 'en_cours',
      orderByLimite: true,
      limit: 50,
      collapseListingDuplicates: true,
    }),
    countAvis({ famille, statut: 'en_cours', collapseListingDuplicates: true }),
    getLastMajLe(),
  ]);
  const label = AO_FAMILLE_LABEL[famille];
  const path = aoPathFamille(famille);
  const cpv = famille === 'travaux' ? '45' : '71';
  const description = `${total} appels d'offres ${label} en cours (CPV ${cpv}), sources BOAMP / TED / DECP. Mis à jour le ${formatDateFr(maj)}. ${SITE.marque}.`;
  const faq = faqVeilleAo({});
  const jsonLd = buildAoCollectionJsonLd({
    name:
      famille === 'travaux'
        ? "Appels d'offres travaux BTP"
        : "Appels d'offres architecture et ingénierie",
    description,
    path,
    items: avis,
    breadcrumbs: [
      { name: 'Accueil', path: '/' },
      { name: 'Ressources', path: '/ressources' },
      { name: "Appels d'offres BTP", path: aoPathHub() },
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
          </p>
          <p className={`mt-4 ${PUBLIC_HERO_EYEBROW}`}>
            CPV {cpv} · avis en cours
          </p>
          <h1 className={`${PUBLIC_HERO_H1} max-w-3xl`}>
              <PublicHeroTitleText title={AO_FAMILLE_H1[famille]} />
            </h1>
          <p className={PUBLIC_HERO_LEAD}>
            {total} avis en cours · mise à jour {formatDateFr(maj)}.
          </p>
          <AoSourceBadges />
        </div>
      </PublicHeroFrame>

      <section className="mx-auto max-w-6xl px-4 py-8 md:py-12">
        <div className="overflow-hidden rounded-2xl border border-ofc-border bg-white shadow-ofc-sm">
          <AoResultsTable avis={avis} resetHref={aoPathHub()} />
        </div>

        <AoDepartementsGrid famille={famille} />

        <AoClosingSection src={AO_CTA_SRC} faq={faq} />
      </section>
    </main>
  );
}
