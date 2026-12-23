import { notFound } from 'next/navigation';
import { AoDepartementPage } from '@/components/appels-offres/AoDepartementPage';
import { countAvis, listAvis } from '@/lib/ao/queries';
import {
  aoPathDepartement,
  idfDepartementStaticParams,
  resolveDepartementParam,
} from '@/lib/ao';
import { buildAoListeMetaDescription } from '@/lib/ao/avis-metadata';
import { buildMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';
export const dynamicParams = true;

export function generateStaticParams() {
  return idfDepartementStaticParams();
}

type Props = { params: Promise<{ departement: string }> };

export async function generateMetadata({ params }: Props) {
  const { departement } = await params;
  const resolved = resolveDepartementParam(departement);
  if (!resolved) return {};
  const filters = {
    famille: 'travaux' as const,
    departement: resolved.code,
    statut: 'en_cours' as const,
    collapseListingDuplicates: true,
  };
  const [count, avis] = await Promise.all([
    countAvis(filters),
    listAvis({ ...filters, limit: 1 }),
  ]);
  const maj = avis[0]?.maj_le || avis[0]?.date_publication;
  const titleBase = `AO travaux BTP ${resolved.label} en cours`;
  const description = buildAoListeMetaDescription({
    count,
    famille: 'travaux',
    scopeLabel: resolved.label,
    maj,
  });
  return buildMetadata({
    title: titleBase.length > 42 ? `AO travaux ${resolved.label} | Laure Olivié`.replace(' | Laure Olivié', '') : titleBase,
    description,
    descriptionFinal: true,
    path: aoPathDepartement('travaux', resolved.slug),
    openGraphType: 'website',
    robots: resolved.isIdf ? undefined : { index: false, follow: true },
  });
}

export default async function Page({ params }: Props) {
  const { departement } = await params;
  const resolved = resolveDepartementParam(departement);
  if (!resolved) notFound();
  return (
    <AoDepartementPage
      famille="travaux"
      code={resolved.code}
      slug={resolved.slug}
      label={resolved.label}
      isIdf={resolved.isIdf}
    />
  );
}
