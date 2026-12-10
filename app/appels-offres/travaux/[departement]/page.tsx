import { notFound } from 'next/navigation';
import { AoDepartementPage } from '@/components/appels-offres/AoDepartementPage';
import { formatDateFr, listAvis } from '@/lib/ao/queries';
import {
  AO_REVALIDATE_SECONDS,
  aoPathDepartement,
  idfDepartementStaticParams,
  resolveDepartementParam,
} from '@/lib/ao';
import { buildMetadata } from '@/lib/seo';

export const revalidate = AO_REVALIDATE_SECONDS;
export const dynamicParams = true;

export function generateStaticParams() {
  return idfDepartementStaticParams();
}

type Props = { params: Promise<{ departement: string }> };

export async function generateMetadata({ params }: Props) {
  const { departement } = await params;
  const resolved = resolveDepartementParam(departement);
  if (!resolved) return {};
  const avis = await listAvis({
    famille: 'travaux',
    departement: resolved.code,
    statut: 'en_cours',
    limit: 500,
  });
  const maj = avis[0]?.maj_le || avis[0]?.date_publication;
  const titleBase = `AO travaux BTP ${resolved.label} en cours`;
  const description = `${avis.length} AO travaux en ${resolved.label} en cours. Mise à jour ${formatDateFr(maj)}. Visio découverte gratuite.`;
  return buildMetadata({
    title: titleBase.length > 42 ? `AO travaux ${resolved.label} | Laure Olivié`.replace(' | Laure Olivié', '') : titleBase,
    description: description.slice(0, 160),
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
