import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { AoClosingSection } from '@/components/appels-offres/AoClosingSection';
import { AoDepartementsGrid } from '@/components/appels-offres/AoDepartementsGrid';
import { AoResultsTable } from '@/components/appels-offres/AoResultsTable';
import { AoSourceBadges } from '@/components/appels-offres/AoSourceBadges';
import { faqVeilleAo } from '@/lib/ao/faq';
import { formatDateFr, getLastMajLe, listAvis } from '@/lib/ao/queries';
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

export async function AoFamillePage({ famille }: { famille: AoFamille }) {
  const avis = await listAvis({
    famille,
    statut: 'en_cours',
    orderByLimite: true,
    limit: 50,
  });
  const maj = await getLastMajLe();
  const label = AO_FAMILLE_LABEL[famille];
  const path = aoPathFamille(famille);
  const cpv = famille === 'travaux' ? '45' : '71';
  const description = `${avis.length} appels d'offres ${label} en cours (CPV ${cpv}), sources BOAMP / TED / DECP. Mis à jour le ${formatDateFr(maj)}. ${SITE.marque}.`;
  const faq = faqVeilleAo({});
  const jsonLd = buildAoCollectionJsonLd({
    name: AO_FAMILLE_H1[famille],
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

      <section className="relative overflow-hidden border-b border-ofc-border bg-white">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(55,124,243,0.08),transparent_55%)]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-6xl px-4 py-10 md:py-12">
          <p className="text-sm text-ofc-ink-subtle">
            <Link href={aoPathHub()} className={OFC_LINK}>
              Appels d&apos;offres
            </Link>
          </p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-ofc-accent">
            CPV {cpv} · avis en cours
          </p>
          <h1 className="font-display mt-3 max-w-3xl text-3xl font-bold tracking-tight text-ofc-ink md:text-[2.25rem] md:leading-tight">
            {AO_FAMILLE_H1[famille]}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-ofc-ink-muted">
            {avis.length} avis en cours · mise à jour {formatDateFr(maj)}.
          </p>
          <AoSourceBadges />
        </div>
      </section>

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
