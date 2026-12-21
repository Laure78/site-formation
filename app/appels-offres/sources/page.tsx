import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { AoClosingSection } from '@/components/appels-offres/AoClosingSection';
import { getLastMajLe, formatDateFr } from '@/lib/ao/queries';
import { AO_CTA_SRC, aoPathHub, aoPathSources } from '@/lib/ao';
import { buildAoSourcesDatasetJsonLd } from '@/lib/ao/schema';
import { buildMetadata } from '@/lib/seo';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import {
  PUBLIC_HERO_EYEBROW,
  PUBLIC_HERO_H1,
  PUBLIC_HERO_INNER,
  PUBLIC_HERO_LEAD,
} from '@/lib/public-hero-frame';

export const revalidate = 43200; // 12 h ISR

export const metadata = buildMetadata({
  title: "Sources veille appels d'offres",
  description:
    "Sources et licences de la veille AO : BOAMP (DILA), TED (UE), DECP (data.gouv.fr). Informations indicatives, seul l'avis officiel fait foi.",
  descriptionFinal: true,
  path: aoPathSources(),
  openGraphType: 'website',
});

export default async function SourcesPage() {
  const maj = await getLastMajLe();
  return (
    <main className="bg-ofc-canvas">
      <JsonLd data={buildAoSourcesDatasetJsonLd({ dateModified: maj })} />
      <PublicHeroFrame>
        <div className={PUBLIC_HERO_INNER}>
          <p className="text-sm text-ofc-ink-subtle">
            <Link href={aoPathHub()} className={OFC_LINK}>
              Appels d&apos;offres
            </Link>
          </p>
          <p className={`mt-4 ${PUBLIC_HERO_EYEBROW}`}>
            BOAMP · TED · DECP
          </p>
          <h1 className={PUBLIC_HERO_H1}>
              <PublicHeroTitleText title="Des sources officielles. Des licences claires pour la veille." />
            </h1>
          <p className={PUBLIC_HERO_LEAD}>
            Dernière mise à jour des données importées : {formatDateFr(maj)}. Informations
            indicatives : seul l’avis officiel fait foi. Aucun scraping de plateforme acheteur.
          </p>
        </div>
      </PublicHeroFrame>
      <section className="mx-auto max-w-3xl px-4 py-8 md:py-10">
          <h2 className="font-display text-xl font-semibold text-ofc-ink">BOAMP (DILA)</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            API ouverte OpenDataSoft —{' '}
            <a
              href="https://boamp-datadila.opendatasoft.com/explore/dataset/boamp/information/"
              className={OFC_LINK}
              rel="noopener noreferrer"
              target="_blank"
            >
              jeu boamp
            </a>
            . Licence ouverte des données publiques (réutilisation avec mention de la source).
            Fréquence d&apos;import : 2 fois par jour.
          </p>

          <h2 className="mt-8 text-xl font-semibold">TED (Office des publications de l’UE)</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            API Search v3 —{' '}
            <a
              href="https://docs.ted.europa.eu/api/latest/search.html"
              className={OFC_LINK}
              rel="noopener noreferrer"
              target="_blank"
            >
              documentation
            </a>
            . Avis publiés, sans clé pour la consultation. Fréquence : 2 fois par jour. Mode
            ITERATION.
          </p>

          <h2 className="mt-8 text-xl font-semibold">DECP (data.gouv.fr)</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            Données essentielles de la commande publique consolidées (format tabulaire, producteur
            Colmo) — licence{' '}
            <a
              href="https://www.data.gouv.fr/fr/licences/lov2/"
              className={OFC_LINK}
              rel="noopener noreferrer"
              target="_blank"
            >
              Licence Ouverte 2.0 (lov2)
            </a>
            . Secours : fichiers consolidés des Ministères économiques et financiers — licence{' '}
            <a
              href="https://www.data.gouv.fr/datasets/5cd57bf68b4c4179299eb0e9"
              className={OFC_LINK}
              rel="noopener noreferrer"
              target="_blank"
            >
              Licence Ouverte (fr-lo)
            </a>
            . Fréquence : 1 fois par jour. Marchés attribués CPV 45 et 71.
          </p>

          <p className="mt-8 rounded-[8px] border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
            Avertissement : cette veille est indicative. Les résumés ne recopient pas les avis
            entiers. Vérifiez toujours l&apos;avis officiel avant toute décision commerciale.
          </p>

          <AoClosingSection src={AO_CTA_SRC} />
      </section>
    </main>
  );
}
