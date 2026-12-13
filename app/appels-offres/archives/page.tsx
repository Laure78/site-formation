import Link from 'next/link';
import { AoClosingSection } from '@/components/appels-offres/AoClosingSection';
import { AoListe } from '@/components/appels-offres/AoListe';
import { AoSearchForm } from '@/components/appels-offres/AoSearchForm';
import { listAvis } from '@/lib/ao/queries';
import {
  AO_CTA_SRC,
  aoPathArchives,
  aoPathHub,
  type AoFamille,
  type AoStatut,
} from '@/lib/ao';
import { buildMetadata } from '@/lib/seo';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';

export const revalidate = 43200; // 12 h ISR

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
  const familleRaw = first(sp.famille) as AoFamille | '';
  const famille =
    familleRaw === 'travaux' || familleRaw === 'archi_inge' ? familleRaw : null;
  const departement = first(sp.departement) || null;
  const statutRaw = first(sp.statut) as AoStatut | '';
  const statut: AoStatut =
    statutRaw === 'cloture' || statutRaw === 'attribue' ? statutRaw : 'attribue';

  const avis = await listAvis({
    q: q || undefined,
    famille,
    departement,
    statut,
    limit: 40,
  });

  return (
    <main className="bg-ofc-canvas">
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
            Archives · non indexé
          </p>
          <h1 className="font-display mt-3 text-3xl font-bold tracking-tight text-ofc-ink md:text-[2.25rem] md:leading-tight">
            Archives des appels d&apos;offres BTP
          </h1>
          <p className="mt-3 max-w-2xl text-base text-ofc-ink-muted">
            Avis clôturés ou attribués. Informations indicatives : seul l’avis officiel fait foi.
          </p>
        </div>
      </section>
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
