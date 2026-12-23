import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import Link from 'next/link';
import { AoClosingSection } from '@/components/appels-offres/AoClosingSection';
import { AoListe } from '@/components/appels-offres/AoListe';
import { AoSearchForm } from '@/components/appels-offres/AoSearchForm';
import { listAvis, parseAoFamille, parseAoStatut } from '@/lib/ao/queries';
import {
  AO_CTA_SRC,
  aoPathArchives,
  aoPathHub,
} from '@/lib/ao';
import { buildMetadata } from '@/lib/seo';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import {
  PUBLIC_HERO_EYEBROW,
  PUBLIC_HERO_H1,
  PUBLIC_HERO_INNER,
  PUBLIC_HERO_LEAD,
} from '@/lib/public-hero-frame';

export const dynamic = 'force-dynamic';

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function first(v: string | string[] | undefined): string {
  if (Array.isArray(v)) return v[0] || '';
  return v || '';
}

export const metadata = buildMetadata({
  title: "Archives appels d'offres BTP",
  description:
    "Archives des appels d'offres travaux et maîtrise d'œuvre clôturés ou attribués (CPV 45 et 71). Informations indicatives.",
  descriptionFinal: true,
  path: aoPathArchives(),
  openGraphType: 'website',
  robots: { index: false, follow: true },
});

export default async function ArchivesPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const q = first(sp.q);
  const famille = parseAoFamille(first(sp.famille), null);
  const departement = first(sp.departement) || null;
  const statutRaw = first(sp.statut);
  const statut =
    statutRaw === 'cloture' || statutRaw === 'attribue'
      ? parseAoStatut(statutRaw, 'attribue')
      : 'attribue';

  const avis = await listAvis({
    q: q || undefined,
    famille,
    departement,
    statut,
    limit: 40,
    collapseListingDuplicates: true,
  });

  return (
    <main className="bg-ofc-canvas">
      <PublicHeroFrame>
        <div className={PUBLIC_HERO_INNER}>
          <p className="text-sm text-ofc-ink-subtle">
            <Link href={aoPathHub()} className={OFC_LINK}>
              Appels d&apos;offres
            </Link>
          </p>
          <p className={`mt-4 ${PUBLIC_HERO_EYEBROW}`}>
            Archives · non indexé
          </p>
          <h1 className={PUBLIC_HERO_H1}>
              <PublicHeroTitleText title="Des archives d’appels d’offres BTP. Une consultation des avis clôturés." />
            </h1>
          <p className={PUBLIC_HERO_LEAD}>
            Avis clôturés ou attribués. Informations indicatives : seul l’avis officiel fait foi.
          </p>
        </div>
      </PublicHeroFrame>
      <section className="mx-auto max-w-3xl px-4 py-8 md:py-10">
        <AoSearchForm
          initialQ={q}
          initialFamille={famille || ''}
          initialDepartement={departement || ''}
          initialStatut={statut}
        />
        <div className="mt-8">
          <AoListe avis={avis} emptyLabel="Aucune archive pour ces filtres." />
        </div>
        <AoClosingSection src={AO_CTA_SRC} />
      </section>
    </main>
  );
}
