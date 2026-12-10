import Link from 'next/link';
import { EnBref } from '@/app/components/EnBref';
import { AoEncartIa } from '@/components/appels-offres/AoEncartIa';
import { AoListe } from '@/components/appels-offres/AoListe';
import { AoSearchForm } from '@/components/appels-offres/AoSearchForm';
import { AoSourcesMention } from '@/components/appels-offres/AoSourcesMention';
import { CtaVisio } from '@/components/CtaVisio';
import { listAvis } from '@/lib/ao/queries';
import {
  AO_CTA_SRC,
  AO_REVALIDATE_SECONDS,
  aoPathArchives,
  aoPathHub,
  type AoFamille,
  type AoStatut,
} from '@/lib/ao';
import { buildMetadata } from '@/lib/seo';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { OFC_SEC } from '@/lib/ofc-section-classes';

export const revalidate = AO_REVALIDATE_SECONDS;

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
    <main>
      <section className={OFC_SEC.white}>
        <div className="mx-auto max-w-3xl px-4 py-10 md:py-14">
          <p className="text-sm text-slate-500">
            <Link href={aoPathHub()} className={OFC_LINK}>
              Appels d&apos;offres
            </Link>
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Archives des appels d&apos;offres BTP
          </h1>
          <EnBref text="AO clôturés et marchés attribués (CPV 45 et 71), d’après le BOAMP, TED et les DECP. Page non indexée. Informations indicatives : seul l’avis officiel fait foi." />
          <div className="mt-6">
            <AoSearchForm
              initialQ={q}
              initialFamille={famille || ''}
              initialDepartement={departement || ''}
              initialStatut={statut}
            />
          </div>
          <div className="mt-8">
            <AoListe avis={avis} emptyLabel="Aucune archive pour ces filtres." />
          </div>
          <div className="mt-10">
            <AoEncartIa />
          </div>
          <div className="mt-8">
            <CtaVisio src={AO_CTA_SRC} />
          </div>
          <div className="mt-8">
            <AoSourcesMention />
          </div>
        </div>
      </section>
    </main>
  );
}
