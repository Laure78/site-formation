import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { AoClosingSection } from '@/components/appels-offres/AoClosingSection';
import { getLastMajLe, formatDateFr } from '@/lib/ao/queries';
import { AO_CTA_SRC, aoPathHub, aoPathSources } from '@/lib/ao';
import { buildAoSourcesDatasetJsonLd } from '@/lib/ao/schema';
import { buildMetadata } from '@/lib/seo';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';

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
      <section className="relative overflow-hidden border-b border-ofc-border bg-white">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(55,124,243,0.08),transparent_55%)]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-3xl px-4 py-10 md:py-12">
          <p className="text-sm text-ofc-ink-subtle">
            <Link href={aoPathHub()} className={OFC_LINK}>
              Appels d&apos;offres
            </Link>
          </p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-ofc-accent">
            BOAMP · TED · DECP
          </p>
          <h1 className="font-display mt-3 text-3xl font-bold tracking-tight text-ofc-ink md:text-[2.25rem] md:leading-tight">
            Sources et licences de la veille
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ofc-ink-muted">
            Dernière mise à jour des données importées : {formatDateFr(maj)}. Informations
            indicatives : seul l’avis officiel fait foi. Aucun scraping de plateforme acheteur.
          </p>
        </div>
      </section>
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
